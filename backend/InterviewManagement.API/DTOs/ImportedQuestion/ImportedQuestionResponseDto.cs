namespace InterviewManagement.API.DTOs.ImportedQuestion
{
    public class ImportedQuestionResponseDto
    {
        public Guid Id { get; set; }

        public string Question { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public string Answer { get; set; } = string.Empty;

        public string CodeExample { get; set; } = string.Empty;

        public string Organization { get; set; } = string.Empty;

        public string Manager { get; set; } = string.Empty;

        public string ProgrammingLanguage { get; set; } = string.Empty;

        public string Framework { get; set; } = string.Empty;

        public string Concept { get; set; } = string.Empty;

        public string Difficulty { get; set; } = string.Empty;

        public string Library { get; set; } = string.Empty;

        public string SourceSpreadsheet { get; set; } = string.Empty;

        public string Status { get; set; } = string.Empty;

        public DateTime ImportedAt { get; set; }
    }
}