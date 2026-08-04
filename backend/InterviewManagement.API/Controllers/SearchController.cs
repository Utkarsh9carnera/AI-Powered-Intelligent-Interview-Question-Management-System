using InterviewManagement.API.Attributes;
using InterviewManagement.API.Common;
using InterviewManagement.API.DTOs.Search;
using InterviewManagement.API.Enums;
using InterviewManagement.API.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace InterviewManagement.API.Controllers
{
    [ApiController]
    [Route("api/v1/search")]
    public class SearchController : ControllerBase
    {
        private readonly ISearchService _searchService;

        public SearchController(ISearchService searchService)
        {
            _searchService = searchService;
        }

        // ===========================================
        // Existing Search
        // ===========================================

        [PermissionAuthorize("Question", PermissionAction.View)]
        [HttpPost("questions")]
        public async Task<ActionResult<ApiResponse<SearchResultDto>>> SearchQuestions(
            [FromBody] SearchRequestDto request)
        {
            var result = await _searchService.SearchQuestionsAsync(request);

            return Ok(new ApiResponse<SearchResultDto>
            {
                Success = true,
                Message = "Questions retrieved successfully.",
                Data = result
            });
        }

        // ===========================================
        // AI Search
        // ===========================================

        [PermissionAuthorize("Question", PermissionAction.View)]
        [HttpPost("ai")]
        public async Task<ActionResult<ApiResponse<SearchResultDto>>> AiSearch(
            [FromBody] AiSearchRequestDto request)
        {
            var userId = Guid.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            var result = await _searchService.SearchByAiAsync(
    request.Prompt,
    userId,
    request.MetadataIds);

            return Ok(new ApiResponse<SearchResultDto>
            {
                Success = true,
                Message = "AI search completed successfully.",
                Data = result
            });
        }
    }
}