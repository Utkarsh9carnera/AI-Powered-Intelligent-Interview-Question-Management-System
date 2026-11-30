using InterviewManagement.API.Data;
using InterviewManagement.API.DTOs.Spreadsheet;
using InterviewManagement.API.Models;
using InterviewManagement.API.Services.Interfaces;
using Microsoft.EntityFrameworkCore;
using ClosedXML.Excel;
using InterviewManagement.API.DTOs.Common;

namespace InterviewManagement.API.Services.Implementations;

public class SpreadsheetService : ISpreadsheetService
{
    private readonly ApplicationDbContext _context;
    private readonly IGroqService _groqService;

    public SpreadsheetService(
        ApplicationDbContext context,
        IGroqService groqService)
    {
        _context = context;
        _groqService = groqService;
    }

    public async Task UploadSpreadsheetAsync(
        UploadSpreadsheetDto dto,
        Guid uploadedBy)
    {
        // Validate User (no role restriction)
        var user = await _context.Users
            .FirstOrDefaultAsync(u => u.Id == uploadedBy);

        if (user == null)
            throw new Exception("User not found.");

        // Validate File
        if (dto.File == null || dto.File.Length == 0)
        {
            throw new Exception(
                "Please upload a non-empty Excel (.xlsx) file.");
        }

        // Save Upload History
        var spreadsheetUpload = new SpreadsheetUpload
        {
            FileName = dto.File.FileName,
            UploadedBy = uploadedBy,
            UploadedAt = DateTime.UtcNow,
            Status = "Uploaded",
            IsProcessed = false
        };

        _context.SpreadsheetUploads.Add(spreadsheetUpload);
        await _context.SaveChangesAsync();

        try
        {
            // Validation completed
            spreadsheetUpload.ValidatedAt = DateTime.UtcNow;
            spreadsheetUpload.Status = "Processing";
            await _context.SaveChangesAsync();

            using var stream = new MemoryStream();

            await dto.File.CopyToAsync(stream);

            stream.Position = 0;

            using var workbook = new XLWorkbook(stream);

            var worksheet = workbook.Worksheet(1);

            var headerRow = worksheet.Row(1);

            var columnMap = new Dictionary<string, int>(
                StringComparer.OrdinalIgnoreCase);

            foreach (var cell in headerRow.CellsUsed())
            {
                var header = cell.GetString().Trim();

                if (!string.IsNullOrWhiteSpace(header))
                {
                    columnMap[header] = cell.Address.ColumnNumber;
                }
            }

            var questionColumn =
                columnMap.ContainsKey("Question")
                    ? "Question"
                    : columnMap.ContainsKey("Question Title")
                        ? "Question Title"
                        : columnMap.ContainsKey("Title")
                            ? "Title"
                            : null;

            if (questionColumn == null)
            {
                throw new Exception(
                    "Spreadsheet must contain a 'Question', 'Question Title', or 'Title' column.");
            }

            var lastRow = worksheet.LastRowUsed()?.RowNumber() ?? 1;

            if (lastRow <= 1)
            {
                throw new Exception(
                    "The spreadsheet does not contain any questions.");
            }

            var uploadedQuestions = new HashSet<string>(
                StringComparer.OrdinalIgnoreCase);

            for (int row = 2; row <= lastRow; row++)
            {
                var rowData = new Dictionary<string, string>();

                foreach (var column in columnMap)
                {
                    rowData[column.Key] = worksheet
                        .Cell(row, column.Value)
                        .GetString()
                        .Trim();
                }

                var question = rowData[questionColumn];

                if (!uploadedQuestions.Add(question.Trim()))
                {
                    throw new Exception(
                        $"Row {row}: Duplicate question found in the uploaded spreadsheet.");
                }

                if (string.IsNullOrWhiteSpace(question))
                {
                    continue;
                }

                bool exists = await QuestionExistsAsync(question);

                if (exists)
                {
                    continue;
                }

                // AI Generation with fallback if Groq fails
                AiQuestionContent aiContent;

                try
                {
                    aiContent = await _groqService
                        .GenerateQuestionContentAsync(question);
                }
                catch (Exception ex)
                {
                    Console.WriteLine(
                        $"AI generation failed for question: {question}. Error: {ex.Message}");

                    aiContent = new AiQuestionContent
                    {
                        Answer = string.Empty,
                        Description = string.Empty,
                        CodeExample = string.Empty
                    };
                }

                var newQuestion = new Question
                {
                    Id = Guid.NewGuid(),
                    Title = question,

                    Answer = aiContent.Answer,
                    Description = aiContent.Description,
                    CodeExample = aiContent.CodeExample,

                    CreatedBy = uploadedBy,
                    CreatedAt = DateTime.UtcNow,
                    IsDeleted = false,

                    SpreadsheetUploadId =
                        spreadsheetUpload.SpreadsheetUploadId
                };

                _context.Questions.Add(newQuestion);
                await _context.SaveChangesAsync();

                // Save metadata
                foreach (var item in rowData)
                {
                    if (item.Key.Equals(
                        questionColumn,
                        StringComparison.OrdinalIgnoreCase))
                        continue;

                    if (string.IsNullOrWhiteSpace(item.Value))
                        continue;

                    var metadata = await GetOrCreateMetadataAsync(
                        item.Key,
                        item.Value);

                    var questionMetadata = new QuestionMetadata
                    {
                        Id = Guid.NewGuid(),
                        QuestionId = newQuestion.Id,
                        MetadataId = metadata.Id
                    };

                    _context.QuestionMetadata.Add(questionMetadata);
                }

                await _context.SaveChangesAsync();
            }

            spreadsheetUpload.Status = "Completed";
            spreadsheetUpload.IsProcessed = true;
            spreadsheetUpload.ProcessingCompletedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
        }
        catch (Exception)
        {
            spreadsheetUpload.Status = "Failed";
            spreadsheetUpload.IsProcessed = false;
            spreadsheetUpload.ProcessingCompletedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            throw;
        }
    }

    public async Task<ImportedQuestionResponseDto?>
        GetImportedQuestionByIdAsync(Guid id)
    {
        var question = await _context.Questions
            .Include(q => q.SpreadsheetUpload)
            .Include(q => q.QuestionMetadata)
                .ThenInclude(qm => qm.Metadata)
            .FirstOrDefaultAsync(q => q.Id == id);

        if (question == null)
            return null;

        return new ImportedQuestionResponseDto
        {
            Id = question.Id,

            Question = question.Title,

            Description = question.Description ?? string.Empty,

            Answer = question.Answer ?? string.Empty,

            CodeExample = question.CodeExample ?? string.Empty,

            Organization = question.QuestionMetadata
                .Where(qm => qm.Metadata.Type == "Organization")
                .Select(qm => qm.Metadata.Value)
                .FirstOrDefault() ?? string.Empty,

            Manager = question.QuestionMetadata
                .Where(qm => qm.Metadata.Type == "Manager")
                .Select(qm => qm.Metadata.Value)
                .FirstOrDefault() ?? string.Empty,

            ProgrammingLanguage = question.QuestionMetadata
                .Where(qm => qm.Metadata.Type == "Programming Language")
                .Select(qm => qm.Metadata.Value)
                .FirstOrDefault() ?? string.Empty,

            Framework = question.QuestionMetadata
                .Where(qm => qm.Metadata.Type == "Framework")
                .Select(qm => qm.Metadata.Value)
                .FirstOrDefault() ?? string.Empty,

            Concept = question.QuestionMetadata
                .Where(qm => qm.Metadata.Type == "Concept")
                .Select(qm => qm.Metadata.Value)
                .FirstOrDefault() ?? string.Empty,

            Difficulty = question.QuestionMetadata
                .Where(qm => qm.Metadata.Type == "Difficulty")
                .Select(qm => qm.Metadata.Value)
                .FirstOrDefault() ?? string.Empty,

            Library = question.QuestionMetadata
                .Where(qm => qm.Metadata.Type == "Library")
                .Select(qm => qm.Metadata.Value)
                .FirstOrDefault() ?? string.Empty,

            SourceSpreadsheet =
                question.SpreadsheetUpload?.FileName ?? string.Empty,

            Status =
                question.SpreadsheetUpload?.Status ?? string.Empty,

            ImportedAt = question.CreatedAt
        };
    }

    public async Task UpdateImportedQuestionAsync(
        Guid questionId,
        UpdateImportedQuestionDto dto)
    {
        var question = await _context.Questions
            .Include(q => q.QuestionMetadata)
                .ThenInclude(qm => qm.Metadata)
            .FirstOrDefaultAsync(q => q.Id == questionId);

        if (question == null)
            throw new Exception("Question not found.");

        // Update Question
        question.Title = dto.Question;
        question.Answer = dto.Answer;
        question.Description = dto.Description;
        question.CodeExample = dto.CodeExample;

        // Update Metadata
        foreach (var item in dto.Metadata)
        {
            var metadata = await GetOrCreateMetadataAsync(
                item.Key,
                item.Value);

            var mapping = await _context.QuestionMetadata
                .FirstOrDefaultAsync(qm =>
                    qm.QuestionId == question.Id &&
                    qm.MetadataId == _context.Metadata
                        .Where(m =>
                            m.Type == item.Key &&
                            m.Value == item.Value)
                        .Select(m => m.Id)
                        .FirstOrDefault());

            if (mapping == null)
            {
                // Remove old mapping of same type
                var oldMappings = await _context.QuestionMetadata
                    .Include(qm => qm.Metadata)
                    .Where(qm =>
                        qm.QuestionId == question.Id &&
                        qm.Metadata.Type == item.Key)
                    .ToListAsync();

                _context.QuestionMetadata.RemoveRange(oldMappings);

                // Add new mapping
                _context.QuestionMetadata.Add(new QuestionMetadata
                {
                    Id = Guid.NewGuid(),
                    QuestionId = question.Id,
                    MetadataId = metadata.Id
                });
            }
        }

        await _context.SaveChangesAsync();
    }

    public async Task DeleteImportedQuestionAsync(Guid questionId)
    {
        var question = await _context.Questions
            .FirstOrDefaultAsync(q => q.Id == questionId);

        if (question == null)
            throw new Exception("Question not found.");

        var mappings = await _context.QuestionMetadata
            .Where(qm => qm.QuestionId == questionId)
            .ToListAsync();

        _context.QuestionMetadata.RemoveRange(mappings);

        _context.Questions.Remove(question);

        await _context.SaveChangesAsync();
    }

    public async Task<PagedResultDto<ImportedQuestionResponseDto>>
        GetImportedQuestionsAsync(
            int page,
            int pageSize)
    {
        var query = _context.Questions
            .Include(q => q.SpreadsheetUpload)
            .Include(q => q.QuestionMetadata)
                .ThenInclude(qm => qm.Metadata)
            .Where(q => q.SpreadsheetUploadId != null);

        var totalItems = await query.CountAsync();

        var questions = await query
            .OrderByDescending(q => q.CreatedAt)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return new PagedResultDto<ImportedQuestionResponseDto>
        {
            Items = questions.Select(q => new ImportedQuestionResponseDto
            {
                Id = q.Id,

                Question = q.Title,

                Organization = q.QuestionMetadata
                    .Where(qm => qm.Metadata.Type == "Organization")
                    .Select(qm => qm.Metadata.Value)
                    .FirstOrDefault() ?? string.Empty,

                Manager = q.QuestionMetadata
                    .Where(qm => qm.Metadata.Type == "Manager")
                    .Select(qm => qm.Metadata.Value)
                    .FirstOrDefault() ?? string.Empty,

                SourceSpreadsheet =
                    q.SpreadsheetUpload?.FileName ?? string.Empty,

                Status =
                    q.SpreadsheetUpload?.Status ?? string.Empty,

                ImportedAt = q.CreatedAt
            }).ToList(),

            Page = page,
            PageSize = pageSize,
            TotalItems = totalItems,
            TotalPages = (int)Math.Ceiling(
                totalItems / (double)pageSize)
        };
    }

    public async Task<List<SpreadsheetResponseDto>>
        GetAllSpreadsheetsAsync()
    {
        return await _context.SpreadsheetUploads
            .OrderByDescending(s => s.UploadedAt)
            .Select(s => new SpreadsheetResponseDto
            {
                Id = s.SpreadsheetUploadId,
                FileName = s.FileName,
                UploadedBy = s.UploadedByUser.Name,
                UploadedAt = s.UploadedAt,
                Status = s.Status
            })
            .ToListAsync();
    }

    private async Task<bool> QuestionExistsAsync(string question)
    {
        return await _context.Questions.AnyAsync(q =>
            !q.IsDeleted &&
            q.Title.Trim().ToLower() ==
            question.Trim().ToLower());
    }

    private async Task<Metadata> GetOrCreateMetadataAsync(
        string type,
        string value)
    {
        var metadata = await _context.Metadata
            .FirstOrDefaultAsync(m =>
                m.Type.ToLower() == type.ToLower() &&
                m.Value.ToLower() == value.ToLower());

        if (metadata != null)
            return metadata;

        metadata = new Metadata
        {
            Id = Guid.NewGuid(),
            Type = type,
            Value = value,
            Description = string.Empty
        };

        _context.Metadata.Add(metadata);
        await _context.SaveChangesAsync();

        return metadata;
    }

    public async Task DeleteSpreadsheetAsync(
        Guid spreadsheetId,
        bool deleteImportedQuestions)
    {
        var spreadsheet = await _context.SpreadsheetUploads
            .FirstOrDefaultAsync(s =>
                s.SpreadsheetUploadId == spreadsheetId);

        if (spreadsheet == null)
            throw new Exception("Spreadsheet not found.");

        if (deleteImportedQuestions)
        {
            var questions = await _context.Questions
                .Where(q => q.SpreadsheetUploadId == spreadsheetId)
                .ToListAsync();

            foreach (var question in questions)
            {
                var mappings = await _context.QuestionMetadata
                    .Where(qm => qm.QuestionId == question.Id)
                    .ToListAsync();

                _context.QuestionMetadata.RemoveRange(mappings);
            }

            _context.Questions.RemoveRange(questions);
        }

        _context.SpreadsheetUploads.Remove(spreadsheet);

        await _context.SaveChangesAsync();
    }
}