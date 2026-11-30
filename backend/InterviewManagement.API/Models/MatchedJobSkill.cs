namespace InterviewManagement.API.Models
{
    public class MatchedJobSkill
    {
        public string SkillName { get; set; } = string.Empty;
        public string Importance { get; set; } = string.Empty;
        public Guid? MetadataId { get; set; }
        public string? MetadataValue { get; set; }
        public int QuestionCount { get; set; }
        public bool IsMatched { get; set; }
    }
}