using System.ComponentModel.DataAnnotations;

namespace InterviewManagement.API.DTOs.Search
{
    public class AiSearchRequestDto
    {
        [Required]
        public string Prompt { get; set; } = string.Empty;

        [Required]
        public Guid UserId { get; set; }

        public List<Guid> MetadataIds { get; set; } = new();
    }
}