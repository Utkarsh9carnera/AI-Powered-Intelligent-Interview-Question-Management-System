using InterviewManagement.API.Data;
using InterviewManagement.API.DTOs.Search;
using InterviewManagement.API.Services.Interfaces;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;
using InterviewManagement.API.DTOs.Metadata;
namespace InterviewManagement.API.Services.Implementations
{
    public class SearchService : ISearchService
    {
        private readonly ApplicationDbContext _context;
        private readonly ISearchHistoryService _searchHistoryService;
        private readonly IAuditLogService _auditLogService;
private readonly IGroqService _groqService;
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

        public async Task<SearchResultDto> SearchQuestionsAsync(SearchRequestDto request)
        {
            var query = _context.Questions
                .Include(q => q.CreatedByUser)
                .Include(q => q.QuestionMetadata)
                    .ThenInclude(qm => qm.Metadata)
                .Where(q => !q.IsDeleted)
                .AsQueryable();

            // Keyword Search
            if (!string.IsNullOrWhiteSpace(request.Keyword))
            {
                query = query.Where(q =>
    q.Title.Contains(request.Keyword) ||
    q.Description.Contains(request.Keyword) ||
    (q.Answer != null && q.Answer.Contains(request.Keyword)));
            }

            // Metadata Filter
            if (request.MetadataIds.Any())
            {
                query = query.Where(q =>
                    request.MetadataIds.All(metadataId =>
                        q.QuestionMetadata.Any(qm => qm.MetadataId == metadataId)));
            }

            // Sorting
            query = request.SortBy switch
            {
                "Newest" => query.OrderByDescending(q => q.CreatedAt),

                "Oldest" => query.OrderBy(q => q.CreatedAt),

                _ => query.OrderByDescending(q => q.CreatedAt) // Relevance (temporary)
            };

            // Total Records BEFORE pagination
            var totalRecords = await query.CountAsync();

            // Pagination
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

            // Save Search History
            try
            {





                await _searchHistoryService.SaveSearchHistoryAsync(
                    request.UserId,
                    request.Keyword ?? string.Empty,
                    request.MetadataIds.Any()
                        ? string.Join(",", request.MetadataIds)
                        : "No Filters",
                    "Database Search"
                );



            }
            catch (Exception ex)
            {


            }

            // Save Audit Log
            await _auditLogService.SaveAuditLogAsync(
                request.UserId,
                "Search",
                "Question Search",
                "Question",
                null,
                $"User searched for '{request.Keyword ?? "All Questions"}'",
                null,
                "Information",
                "SearchService"
            );

            return new SearchResultDto
            {
                TotalRecords = totalRecords,
                PageNumber = request.PageNumber,
                PageSize = request.PageSize,
                Questions = result
            };
            
        }
        public async Task<SearchResultDto> SearchByAiAsync(
    string prompt,
    Guid userId,
    List<Guid> metadataIds)
{
    var filters = await _groqService.ExtractFiltersAsync(prompt);



    var query = _context.Questions
        .Include(q => q.CreatedByUser)
        .Include(q => q.QuestionMetadata)
            .ThenInclude(qm => qm.Metadata)
        .Where(q => !q.IsDeleted)
        .AsQueryable();

    // Organization



// Programming Language
if (!string.IsNullOrWhiteSpace(filters.ProgrammingLanguage))
{
    query = query.Where(q =>
        q.QuestionMetadata.Any(qm =>
            qm.Metadata.Type == "Programming Language" &&
            qm.Metadata.Value.Contains(filters.ProgrammingLanguage)));
}

// Framework
if (!string.IsNullOrWhiteSpace(filters.Framework))
{
    query = query.Where(q =>
        q.QuestionMetadata.Any(qm =>
            qm.Metadata.Type == "Framework" &&
            qm.Metadata.Value.Contains(filters.Framework)));
}

// Concept
if (!string.IsNullOrWhiteSpace(filters.Concept))
{
    query = query.Where(q =>
        q.QuestionMetadata.Any(qm =>
            qm.Metadata.Type == "Concept" &&
            qm.Metadata.Value.Contains(filters.Concept)));
}

// Difficulty
if (!string.IsNullOrWhiteSpace(filters.Difficulty))
{
    query = query.Where(q =>
        q.QuestionMetadata.Any(qm =>
            qm.Metadata.Type == "Difficulty" &&
            qm.Metadata.Value.Contains(filters.Difficulty)));
}

// Library
if (!string.IsNullOrWhiteSpace(filters.Library))
{
    query = query.Where(q =>
        q.QuestionMetadata.Any(qm =>
            qm.Metadata.Type == "Library" &&
            qm.Metadata.Value.Contains(filters.Library)));
}

    if (!string.IsNullOrWhiteSpace(filters.Organization))
    {
        query = query.Where(q =>
            q.QuestionMetadata.Any(qm =>
                qm.Metadata.Type == "Organization" &&
                qm.Metadata.Value.Contains(filters.Organization)));
    }
    if (!string.IsNullOrWhiteSpace(filters.Keyword))
{
    query = query.Where(q =>
        q.Title.Contains(filters.Keyword) ||
        q.Description.Contains(filters.Keyword) ||
        (q.Answer != null && q.Answer.Contains(filters.Keyword)));
}
    // Manager
if (!string.IsNullOrWhiteSpace(filters.Manager))
{
    query = query.Where(q =>
        q.QuestionMetadata.Any(qm =>
            qm.Metadata.Type == "Manager" &&
            qm.Metadata.Value.Contains(filters.Manager)));
}

    // Save query before applying sidebar filters
var filterQuery = query;
    // Apply UI Filters also
if (metadataIds.Any())
{
    query = query.Where(q =>
        metadataIds.All(id =>
            q.QuestionMetadata.Any(qm => qm.MetadataId == id)));
}
if (!string.IsNullOrWhiteSpace(filters.Concept))
{
    query = query.Where(q =>
    q.Title.Contains(filters.Concept) ||
    q.Description.Contains(filters.Concept) ||
    (q.Answer != null &&
     q.Answer.Contains(filters.Concept)));
}

// Random question
if (filters.Random)
{
    query = query.OrderBy(q => Guid.NewGuid());
}

// Sorting
if (filters.SortBy == "Newest")
{
    query = query.OrderByDescending(q => q.CreatedAt);
}
else if (filters.SortBy == "Oldest")
{
    query = query.OrderBy(q => q.CreatedAt);
}

// Limit number of results
if (filters.ResultCount > 0)
{
    query = query.Take(filters.ResultCount);
}



// Build sidebar filters BEFORE checkbox filters are applied
var filterQuestions = await filterQuery.ToListAsync();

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
        .ToList()
    );
    // Final filtered questions
var questions = await query.ToListAsync();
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
// Save Search History
await _searchHistoryService.SaveSearchHistoryAsync(
    userId,
    prompt,
    metadataIds.Any()
        ? string.Join(",", metadataIds)
        : "No Filters",
    "AI Search"
);

// Save Audit Log
await _auditLogService.SaveAuditLogAsync(
    userId,
    "Search",
    "AI Question Search",
    "Question",
    null,
    $"User searched for '{prompt}'",
    null,
    "Information",
    "SearchService"
);
Console.WriteLine(
    JsonSerializer.Serialize(availableFilters)
);
    return new SearchResultDto
{
    TotalRecords = result.Count,
    PageNumber = 1,
    PageSize = result.Count,
    Questions = result,
    AvailableFilters = availableFilters
};
}
    }
}