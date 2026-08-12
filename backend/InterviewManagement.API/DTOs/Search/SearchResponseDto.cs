namespace InterviewManagement.API.DTOs.Search;
using InterviewManagement.API.DTOs.Metadata;

public class SearchResponseDto
{
    public Guid QuestionId { get; set; }

    public string Title { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public string Answer { get; set; } = string.Empty;

    public string CodeExample { get; set; } = string.Empty;

    public Guid CreatedBy { get; set; }

    public string CreatedByName { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; }

    public List<MetadataResponseDto> Metadata { get; set; } = new();
}