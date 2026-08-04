using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace InterviewManagement.API.Models;

public class SpreadsheetUpload
{
    [Key]
    public Guid SpreadsheetUploadId { get; set; } = Guid.NewGuid();

    [Required]
    [MaxLength(255)]
    public string FileName { get; set; } = string.Empty;

    [Required]
    public Guid UploadedBy { get; set; }

    [ForeignKey(nameof(UploadedBy))]
    public User UploadedByUser { get; set; } = null!;

    [Required]
    public DateTime UploadedAt { get; set; } = DateTime.UtcNow;
public ICollection<Question> Questions { get; set; }
    = new List<Question>();
    [Required]
    [MaxLength(50)]
    public string Status { get; set; } = "Uploaded";

    public bool IsProcessed { get; set; } = false;

    public DateTime? ProcessingCompletedAt { get; set; }

    public DateTime? ValidatedAt { get; set; }
}