namespace InterviewManagement.API.DTOs.Question;

public class QuestionStatisticsDto
{
    public int TotalQuestions { get; set; }
    public int ActiveQuestions { get; set; }
    public int InactiveQuestions { get; set; }
    public int Organizations { get; set; }
    public int NewThisMonth { get; set; }
}