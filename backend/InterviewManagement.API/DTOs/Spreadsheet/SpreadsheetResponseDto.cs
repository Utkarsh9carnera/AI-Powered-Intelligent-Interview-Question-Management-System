namespace InterviewManagement.API.DTOs.Spreadsheet;

public class SpreadsheetResponseDto
{
    public Guid Id { get; set; }

    public string FileName { get; set; } = string.Empty;

    public string UploadedBy { get; set; } = string.Empty;

    public DateTime UploadedAt { get; set; }

    public string Status { get; set; } = string.Empty;
}