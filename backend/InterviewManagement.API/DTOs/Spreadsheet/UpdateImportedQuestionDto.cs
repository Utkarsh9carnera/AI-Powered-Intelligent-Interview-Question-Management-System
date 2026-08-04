namespace InterviewManagement.API.DTOs.Spreadsheet;

public class UpdateImportedQuestionDto
{
    public string Question { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public string Answer { get; set; } = string.Empty;

    public string CodeExample { get; set; } = string.Empty;

    public Dictionary<string, string> Metadata { get; set; } = new();
}