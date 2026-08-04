using InterviewManagement.API.DTOs.Spreadsheet;
using InterviewManagement.API.DTOs.ImportedQuestion;
namespace InterviewManagement.API.Services.Interfaces;
using InterviewManagement.API.DTOs.Common;
public interface ISpreadsheetService
{
    Task UploadSpreadsheetAsync(
        UploadSpreadsheetDto dto,
        Guid uploadedBy);

    Task<List<SpreadsheetResponseDto>> GetAllSpreadsheetsAsync();
    Task<ImportedQuestionResponseDto?> GetImportedQuestionByIdAsync(Guid id);
    Task<PagedResultDto<ImportedQuestionResponseDto>>
    GetImportedQuestionsAsync(
        int page,
        int pageSize);
    Task UpdateImportedQuestionAsync(
    Guid questionId,
    UpdateImportedQuestionDto dto);
    Task DeleteImportedQuestionAsync(Guid questionId);
    Task DeleteSpreadsheetAsync(
    Guid spreadsheetId,
    bool deleteImportedQuestions);
}