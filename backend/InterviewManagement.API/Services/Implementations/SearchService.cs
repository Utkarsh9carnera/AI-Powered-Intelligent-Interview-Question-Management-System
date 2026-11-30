using System.Text.Json;
using System.Text.RegularExpressions;
using System.Collections.Concurrent;
using InterviewManagement.API.Data;
using InterviewManagement.API.DTOs.Search;
using InterviewManagement.API.Services.Interfaces;
using Microsoft.EntityFrameworkCore;
using InterviewManagement.API.DTOs.Metadata;
using InterviewManagement.API.Models;
namespace InterviewManagement.API.Services.Implementations
{
    public class SearchService : ISearchService
    {
        private readonly ApplicationDbContext _context;
        private readonly ISearchHistoryService _searchHistoryService;
        private readonly IAuditLogService _auditLogService;
        private readonly IGroqService _groqService;

        // Runtime conversational state. Shared across service instances.
        private static readonly ConcurrentDictionary<Guid, AiSearchFilter>
            ActiveFilters = new();

        public SearchService(
            ApplicationDbContext context,
            ISearchHistoryService searchHistoryService,
            IAuditLogService auditLogService,
            IGroqService groqService)
        {
            _context = context;
            _searchHistoryService = searchHistoryService;
            _auditLogService = auditLogService;
            _groqService = groqService;
        }

        // =========================================================
        // NORMAL DATABASE SEARCH
        // =========================================================

        public async Task<SearchResultDto> SearchQuestionsAsync(
            SearchRequestDto request)
        {
            var query = _context.Questions
                .Include(q => q.CreatedByUser)
                .Include(q => q.QuestionMetadata)
                    .ThenInclude(qm => qm.Metadata)
                .Where(q => !q.IsDeleted)
                .AsQueryable();

            if (!string.IsNullOrWhiteSpace(request.Keyword))
            {
                query = query.Where(q =>
                    q.Title.Contains(request.Keyword) ||
                    q.Description.Contains(request.Keyword) ||
                    (q.Answer != null && q.Answer.Contains(request.Keyword)));
            }

            if (request.MetadataIds.Any())
            {
                query = query.Where(q =>
                    request.MetadataIds.All(metadataId =>
                        q.QuestionMetadata.Any(qm =>
                            qm.MetadataId == metadataId)));
            }

            query = request.SortBy switch
            {
                "Newest" => query.OrderByDescending(q => q.CreatedAt),
                "Oldest" => query.OrderBy(q => q.CreatedAt),
                _ => query.OrderByDescending(q => q.CreatedAt)
            };

            var totalRecords = await query.CountAsync();

            var questions = await query
                .Skip((request.PageNumber - 1) * request.PageSize)
                .Take(request.PageSize)
                .ToListAsync();

            var result = new List<SearchResponseDto>();

            foreach (var q in questions)
            {
                result.Add(new SearchResponseDto
                {
                    QuestionId = q.Id,
                    Title = q.Title,
                    Answer = q.Answer,
                    Description = q.Description,
                    CodeExample = q.CodeExample,
                    CreatedBy = q.CreatedBy,
                    CreatedByName = q.CreatedByUser.Name,
                    CreatedAt = q.CreatedAt,
                    Metadata = q.QuestionMetadata
                        .Select(qm => new MetadataResponseDto
                        {
                            Id = qm.Metadata.Id,
                            Type = qm.Metadata.Type,
                            Value = qm.Metadata.Value,
                            Description = qm.Metadata.Description
                        })
                        .ToList()
                });
            }

            try
            {
                await _searchHistoryService.SaveSearchHistoryAsync(
                    request.UserId,
                    request.Keyword ?? string.Empty,
                    request.MetadataIds.Any()
                        ? string.Join(",", request.MetadataIds)
                        : "No Filters",
                    "Database Search");
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Search history save failed: {ex.Message}");
            }

            await _auditLogService.SaveAuditLogAsync(
                request.UserId,
                "Search",
                "Question Search",
                "Question",
                null,
                $"User searched for '{request.Keyword ?? "All Questions"}'",
                null,
                "Information",
                "SearchService");

            return new SearchResultDto
            {
                TotalRecords = totalRecords,
                PageNumber = request.PageNumber,
                PageSize = request.PageSize,
                Questions = result
            };
        }

        // =========================================================
        // AI SEARCH
        // =========================================================

        public async Task<SearchResultDto> SearchByAiAsync(
            string prompt,
            Guid userId,
            List<Guid> metadataIds)
        {
            metadataIds ??= new List<Guid>();

            var normalizedPrompt = prompt.Trim();

            // Detect an explicit new search.
            bool isNewSearch = Regex.IsMatch(
                normalizedPrompt,
                @"\b(new\s+search|start\s+(a\s+)?new\s+search|reset\s+search|clear\s+(the\s+)?filters)\b",
                RegexOptions.IgnoreCase);

            if (isNewSearch)
            {
                ActiveFilters.TryRemove(userId, out _);
            }

            // -----------------------------------------------------
            // LOAD EXISTING ACTIVE FILTERS
            // -----------------------------------------------------

            var currentState = ActiveFilters.TryGetValue(userId, out var existing)
                ? CloneFilters(existing)
                : new AiSearchFilter();

            // -----------------------------------------------------
            // EXTRACT CURRENT PROMPT
            // -----------------------------------------------------

            var recentSearches =
                await _searchHistoryService.GetRecentSearchHistoryAsync(userId, 5);

            var conversationContext = string.Join(
                "\n",
                recentSearches.Select((search, index) =>
                    $"Previous search {index + 1}: {search.Query}"));

            var extracted = await _groqService.ExtractFiltersAsync(
                normalizedPrompt,
                conversationContext);

            // -----------------------------------------------------
            // MERGE NEW FILTERS INTO ACTIVE STATE
            // -----------------------------------------------------

            var merged = MergeFilters(currentState, extracted, normalizedPrompt);

            // -----------------------------------------------------
            // DETERMINISTIC MANAGER EXTRACTION
            // -----------------------------------------------------

            var managerMatch = Regex.Match(
                normalizedPrompt,
                @"(?:asked\s+by|questions?\s+by|interviewed\s+by)\s+([A-Za-z][A-Za-z\s.'-]*?)(?=\s+(?:from|at|in|about|on|for|with)\b|[?.!,]|$)",
                RegexOptions.IgnoreCase);

            if (managerMatch.Success)
            {
                merged.Manager = managerMatch.Groups[1].Value.Trim();
            }

            // -----------------------------------------------------
            // ALL = REMOVE RESULT LIMIT
            // -----------------------------------------------------

            if (Regex.IsMatch(
                normalizedPrompt,
                @"\b(all|everything|every)\b",
                RegexOptions.IgnoreCase))
            {
                merged.ResultCount = 0;
            }

            // -----------------------------------------------------
            // EXPLICIT COUNT HANDLING
            // -----------------------------------------------------

            var countMatch = Regex.Match(
                normalizedPrompt,
                @"\b(?:show|give|fetch|get|find|return)\s+(?:me\s+)?(\d+)\b",
                RegexOptions.IgnoreCase);

            if (countMatch.Success &&
                int.TryParse(countMatch.Groups[1].Value, out var count))
            {
                merged.ResultCount = count;
            }

            // -----------------------------------------------------
            // DIFFICULTY HANDLING
            // -----------------------------------------------------

            if (Regex.IsMatch(normalizedPrompt, @"\b(easier|easy)\b", RegexOptions.IgnoreCase))
            {
                merged.Difficulty = "Easy";
            }
            else if (Regex.IsMatch(normalizedPrompt, @"\b(harder|hard)\b", RegexOptions.IgnoreCase))
            {
                merged.Difficulty = "Hard";
            }
            else if (Regex.IsMatch(normalizedPrompt, @"\bmedium\b", RegexOptions.IgnoreCase))
            {
                merged.Difficulty = "Medium";
            }

            // -----------------------------------------------------
            // SAVE ACTIVE STATE
            // -----------------------------------------------------

            ActiveFilters[userId] = CloneFilters(merged);

            // -----------------------------------------------------
            // DEBUG
            // -----------------------------------------------------

            Console.WriteLine("========================================");
            Console.WriteLine(" AI SEARCH ACTIVE FILTER STATE");
            Console.WriteLine("========================================");
            Console.WriteLine($"Prompt: {normalizedPrompt}");
            Console.WriteLine(JsonSerializer.Serialize(
                merged,
                new JsonSerializerOptions { WriteIndented = true }));
            Console.WriteLine("========================================");

            // -----------------------------------------------------
            // BUILD DATABASE QUERY
            // -----------------------------------------------------

            var query = _context.Questions
                .Include(q => q.CreatedByUser)
                .Include(q => q.QuestionMetadata)
                    .ThenInclude(qm => qm.Metadata)
                .Where(q => !q.IsDeleted)
                .AsQueryable();

            if (!string.IsNullOrWhiteSpace(merged.Organization))
            {
                query = query.Where(q =>
                    q.QuestionMetadata.Any(qm =>
                        qm.Metadata.Type == "Organization" &&
                        qm.Metadata.Value.Contains(merged.Organization)));
            }

            if (!string.IsNullOrWhiteSpace(merged.ProgrammingLanguage))
            {
                query = query.Where(q =>
                    q.QuestionMetadata.Any(qm =>
                        qm.Metadata.Type == "Programming Language" &&
                        qm.Metadata.Value.Contains(merged.ProgrammingLanguage)));
            }

            if (!string.IsNullOrWhiteSpace(merged.Framework))
            {
                query = query.Where(q =>
                    q.QuestionMetadata.Any(qm =>
                        qm.Metadata.Type == "Framework" &&
                        qm.Metadata.Value.Contains(merged.Framework)));
            }

            if (!string.IsNullOrWhiteSpace(merged.Concept))
            {
                query = query.Where(q =>
                    q.QuestionMetadata.Any(qm =>
                        qm.Metadata.Type == "Concept" &&
                        qm.Metadata.Value.Contains(merged.Concept)) ||
                    q.Title.Contains(merged.Concept) ||
                    q.Description.Contains(merged.Concept) ||
                    (q.Answer != null && q.Answer.Contains(merged.Concept)));
            }

            if (!string.IsNullOrWhiteSpace(merged.Difficulty))
            {
                query = query.Where(q =>
                    q.QuestionMetadata.Any(qm =>
                        qm.Metadata.Type == "Difficulty" &&
                        qm.Metadata.Value.Contains(merged.Difficulty)));
            }

            if (!string.IsNullOrWhiteSpace(merged.Library))
            {
                query = query.Where(q =>
                    q.QuestionMetadata.Any(qm =>
                        qm.Metadata.Type == "Library" &&
                        qm.Metadata.Value.Contains(merged.Library)));
            }

            if (!string.IsNullOrWhiteSpace(merged.Keyword))
            {
                query = query.Where(q =>
                    q.Title.Contains(merged.Keyword) ||
                    q.Description.Contains(merged.Keyword) ||
                    (q.Answer != null && q.Answer.Contains(merged.Keyword)));
            }

            if (!string.IsNullOrWhiteSpace(merged.Manager))
            {
                query = query.Where(q =>
                    q.QuestionMetadata.Any(qm =>
                        qm.Metadata.Type == "Manager" &&
                        qm.Metadata.Value.Contains(merged.Manager)));
            }

            // -----------------------------------------------------
            // AVAILABLE FILTERS
            // -----------------------------------------------------

            var filterQuestions = await query.ToListAsync();

            var availableFilters = filterQuestions
                .SelectMany(q => q.QuestionMetadata)
                .GroupBy(qm => qm.Metadata.Type)
                .ToDictionary(
                    g => g.Key,
                    g => g.Select(qm => new MetadataResponseDto
                    {
                        Id = qm.Metadata.Id,
                        Type = qm.Metadata.Type,
                        Value = qm.Metadata.Value,
                        Description = qm.Metadata.Description
                    })
                    .DistinctBy(x => x.Id)
                    .OrderBy(x => x.Value)
                    .ToList());

            // -----------------------------------------------------
            // SIDEBAR METADATA FILTERS
            // -----------------------------------------------------

            if (metadataIds.Any())
            {
                query = query.Where(q =>
                    metadataIds.All(id =>
                        q.QuestionMetadata.Any(qm =>
                            qm.MetadataId == id)));
            }

            // -----------------------------------------------------
            // SORTING
            // -----------------------------------------------------

            if (merged.Random)
            {
                query = query.OrderBy(q => Guid.NewGuid());
            }
            else
            {
                query = merged.SortBy switch
                {
                    "Newest" => query.OrderByDescending(q => q.CreatedAt),
                    "Oldest" => query.OrderBy(q => q.CreatedAt),
                    _ => query.OrderByDescending(q => q.CreatedAt)
                };
            }

            // -----------------------------------------------------
            // RESULT LIMIT
            // -----------------------------------------------------

            if (merged.ResultCount > 0)
            {
                query = query.Take(merged.ResultCount);
            }

            // -----------------------------------------------------
            // FETCH RESULTS
            // -----------------------------------------------------

            var questions = await query.ToListAsync();

            var result = questions.Select(q => new SearchResponseDto
            {
                QuestionId = q.Id,
                Title = q.Title,
                Answer = q.Answer,
                Description = q.Description,
                CodeExample = q.CodeExample,
                CreatedBy = q.CreatedBy,
                CreatedByName = q.CreatedByUser.Name,
                CreatedAt = q.CreatedAt,
                Metadata = q.QuestionMetadata
                    .Select(qm => new MetadataResponseDto
                    {
                        Id = qm.Metadata.Id,
                        Type = qm.Metadata.Type,
                        Value = qm.Metadata.Value,
                        Description = qm.Metadata.Description
                    })
                    .ToList()
            }).ToList();

            // -----------------------------------------------------
            // SAVE SEARCH HISTORY
            // -----------------------------------------------------

            await _searchHistoryService.SaveSearchHistoryAsync(
                userId,
                normalizedPrompt,
                metadataIds.Any()
                    ? string.Join(",", metadataIds)
                    : "No Filters",
                "AI Search");

            // -----------------------------------------------------
            // AUDIT LOG
            // -----------------------------------------------------

            await _auditLogService.SaveAuditLogAsync(
                userId,
                "Search",
                "AI Question Search",
                "Question",
                null,
                $"User searched for '{normalizedPrompt}'",
                null,
                "Information",
                "SearchService");

            // -----------------------------------------------------
            // RESPONSE
            // -----------------------------------------------------

            return new SearchResultDto
            {
                TotalRecords = result.Count,
                PageNumber = 1,
                PageSize = result.Count,
                Questions = result,
                AvailableFilters = availableFilters
            };
        }

        // =========================================================
        // FILTER MERGING HELPERS
        // =========================================================

        private static AiSearchFilter MergeFilters(
            AiSearchFilter current,
            AiSearchFilter extracted,
            string prompt)
        {
            var merged = CloneFilters(current);

            // Merge only non-empty extracted values.
            merged.Organization = MergeValue(current.Organization, extracted.Organization);
            merged.Manager = MergeValue(current.Manager, extracted.Manager);
            merged.ProgrammingLanguage = MergeValue(current.ProgrammingLanguage, extracted.ProgrammingLanguage);
            merged.Framework = MergeValue(current.Framework, extracted.Framework);
            merged.Concept = MergeValue(current.Concept, extracted.Concept);
            merged.Difficulty = MergeValue(current.Difficulty, extracted.Difficulty);
            merged.Library = MergeValue(current.Library, extracted.Library);
            merged.Keyword = MergeValue(current.Keyword, extracted.Keyword);

            // Only update count when the current query explicitly requests a count.
            var explicitCount = Regex.Match(
                prompt,
                @"\b(?:show|give|get|find|return)\s+(?:me\s+)?(\d+)\b",
                RegexOptions.IgnoreCase);

            if (explicitCount.Success &&
                int.TryParse(explicitCount.Groups[1].Value, out var requestedCount))
            {
                merged.ResultCount = requestedCount;
            }

            if (Regex.IsMatch(prompt, @"\b(all|everything|every)\b", RegexOptions.IgnoreCase))
            {
                merged.ResultCount = 0;
            }

            if (!string.IsNullOrWhiteSpace(extracted.SortBy))
                merged.SortBy = extracted.SortBy;

            if (extracted.Random)
                merged.Random = true;

            if (Regex.IsMatch(prompt, @"\b(random)\b", RegexOptions.IgnoreCase))
                merged.Random = true;

            return merged;
        }

        private static string MergeValue(string existing, string incoming)
        {
            return string.IsNullOrWhiteSpace(incoming)
                ? existing
                : incoming.Trim();
        }

        private static AiSearchFilter CloneFilters(AiSearchFilter source)
        {
            return new AiSearchFilter
            {
                Organization = source.Organization,
                Manager = source.Manager,
                ProgrammingLanguage = source.ProgrammingLanguage,
                Framework = source.Framework,
                Concept = source.Concept,
                Difficulty = source.Difficulty,
                Library = source.Library,
                Keyword = source.Keyword,
                ResultCount = source.ResultCount,
                SortBy = source.SortBy,
                Random = source.Random
            };
        }
    }
}