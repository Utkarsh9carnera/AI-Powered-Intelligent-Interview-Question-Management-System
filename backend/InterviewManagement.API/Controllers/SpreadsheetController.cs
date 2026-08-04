using InterviewManagement.API.DTOs.Spreadsheet;
using InterviewManagement.API.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using InterviewManagement.API.DTOs.Spreadsheet;
namespace InterviewManagement.API.Controllers;

[ApiController]
[Route("api/v1/[controller]")]
public class SpreadsheetController : ControllerBase
{
    private readonly ISpreadsheetService _spreadsheetService;

    public SpreadsheetController(ISpreadsheetService spreadsheetService)
    {
        _spreadsheetService = spreadsheetService;
    }

    [HttpPost("upload")]
    public async Task<IActionResult> UploadSpreadsheet([FromForm] UploadSpreadsheetDto dto)
    {
        // TODO: Replace with logged-in user's ID once JWT authentication is implemented.
        Guid uploadedBy = Guid.Parse("5B68435D-FB4C-4142-8362-D280DEA22AB0");

        await _spreadsheetService.UploadSpreadsheetAsync(dto, uploadedBy);

        return Ok(new
        {
            message = "Spreadsheet uploaded successfully."
        });
    }
    [HttpDelete("{id:guid}")]
public async Task<IActionResult> DeleteSpreadsheet(
    Guid id,
    [FromBody] DeleteSpreadsheetDto dto)
{
    await _spreadsheetService.DeleteSpreadsheetAsync(
        id,
        dto.DeleteImportedQuestions);

    return Ok(new
    {
        message = "Spreadsheet deleted successfully."
    });
}
    [HttpGet]
public async Task<IActionResult> GetAllSpreadsheets()
{
    var spreadsheets = await _spreadsheetService.GetAllSpreadsheetsAsync();

    return Ok(spreadsheets);
}
[HttpGet("imported-questions/{id:guid}")]
public async Task<IActionResult> GetImportedQuestion(Guid id)
{
    var question = await _spreadsheetService.GetImportedQuestionByIdAsync(id);

    if (question == null)
        return NotFound();

    return Ok(question);
}
[HttpPut("imported-questions/{id:guid}")]
public async Task<IActionResult> UpdateImportedQuestion(
    Guid id,
    [FromBody] UpdateImportedQuestionDto dto)
{
    await _spreadsheetService.UpdateImportedQuestionAsync(id, dto);

    return Ok(new
    {
        message = "Question updated successfully."
    });
}
[HttpDelete("imported-questions/{id:guid}")]
public async Task<IActionResult> DeleteImportedQuestion(Guid id)
{
    await _spreadsheetService.DeleteImportedQuestionAsync(id);

    return Ok(new
    {
        message = "Question deleted successfully."
    });
}
[HttpGet("imported-questions")]
public async Task<IActionResult> GetImportedQuestions(
    [FromQuery] int page = 1,
    [FromQuery] int pageSize = 10)
{
    var questions = await _spreadsheetService
        .GetImportedQuestionsAsync(page, pageSize);

    return Ok(questions);
}
}