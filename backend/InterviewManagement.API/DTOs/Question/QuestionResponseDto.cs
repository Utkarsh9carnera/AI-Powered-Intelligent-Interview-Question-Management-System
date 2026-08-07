using InterviewManagement.API.DTOs.Metadata;

namespace InterviewManagement.API.DTOs.Question
{
    public class QuestionResponseDto
    {
        public Guid Id { get; set; }

        public string Title { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public string Answer { get; set; } = string.Empty;

        public string? CodeExample { get; set; }

        public bool IsActive { get; set; }

        public List<MetadataResponseDto> Metadata { get; set; } = new();

        public Guid CreatedBy { get; set; }

        public string CreatedByName { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; }

        public DateTime? UpdatedAt { get; set; }
    }
}