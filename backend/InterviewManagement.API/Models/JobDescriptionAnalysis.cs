namespace InterviewManagement.API.Models
{
    public class JobDescriptionAnalysis
    {
        public string JobTitle { get; set; } = string.Empty;

        public string ExperienceLevel { get; set; } = string.Empty;

        public string Summary { get; set; } = string.Empty;

        public List<JobDescriptionSkill> Skills { get; set; } = new();
    }

    public class JobDescriptionSkill
    {
        public string Name { get; set; } = string.Empty;

        public string Category { get; set; } = string.Empty;

        public string Importance { get; set; } = string.Empty;
    }
}