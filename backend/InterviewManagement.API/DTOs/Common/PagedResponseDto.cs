namespace InterviewManagement.API.DTOs.Common
{
    public class PagedResponseDto<T>
    {
        public List<T> Items { get; set; } = new();

        public int TotalRecords { get; set; }

        public int PageNumber { get; set; }

        public int PageSize { get; set; }

        public int TotalPages =>
            (int)Math.Ceiling((double)TotalRecords / PageSize);
    }
}