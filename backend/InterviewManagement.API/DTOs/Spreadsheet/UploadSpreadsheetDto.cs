using Microsoft.AspNetCore.Http;
using System.ComponentModel.DataAnnotations;

namespace InterviewManagement.API.DTOs.Spreadsheet;

public class UploadSpreadsheetDto
{
    [Required]
    public IFormFile File { get; set; } = null!;
}