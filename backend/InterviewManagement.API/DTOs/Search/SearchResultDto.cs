using InterviewManagement.API.DTOs.Metadata;

namespace InterviewManagement.API.DTOs.Search
{
    public class SearchResultDto
    {
        public int TotalRecords { get; set; }

        public int PageNumber { get; set; }

        public int PageSize { get; set; }

        public List<SearchResponseDto> Questions { get; set; } = new();

        // Filters available for the current search results
        public Dictionary<string, List<MetadataResponseDto>> AvailableFilters { get; set; }
            = new();
    }
}