using InterviewManagement.API.Models;

namespace InterviewManagement.API.Services.Interfaces
{
    public interface IGeminiService
    {
        Task<AiSearchFilter> ExtractFiltersAsync(string userQuery);
    }
}