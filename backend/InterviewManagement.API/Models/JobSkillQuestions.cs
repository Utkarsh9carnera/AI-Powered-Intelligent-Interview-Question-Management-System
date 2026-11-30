namespace InterviewManagement.API.Models
{
    public class JobSkillQuestions
    {
        public string SkillName { get; set; } = string.Empty;
        public string Importance { get; set; } = string.Empty;
        public List<MatchedQuestion> Questions { get; set; } = new();
    }

    public class MatchedQuestion
    {
        public Guid Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string? Answer { get; set; }
        public string? CodeExample { get; set; }
    }
}