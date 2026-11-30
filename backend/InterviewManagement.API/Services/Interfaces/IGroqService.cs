using InterviewManagement.API.Models;

namespace InterviewManagement.API.Services.Interfaces
{
    public interface IGroqService
    {
        Task<AiSearchFilter> ExtractFiltersAsync(
            string userQuery,
            string conversationContext);

        Task<string> GenerateAnswerAsync(string question);

        Task<AiQuestionContent> GenerateQuestionContentAsync(string question);

        Task<JobDescriptionAnalysis> AnalyzeJobDescriptionAsync(
            string jobDescription);
    }
}