using InterviewManagement.API.DTOs.Search;

namespace InterviewManagement.API.Services.Interfaces
{
    public interface ISearchService
    {
        Task<SearchResultDto> SearchQuestionsAsync(SearchRequestDto request);
        Task<SearchResultDto> SearchByAiAsync(
    string prompt,
    Guid userId,
    List<Guid> metadataIds);
    }
}