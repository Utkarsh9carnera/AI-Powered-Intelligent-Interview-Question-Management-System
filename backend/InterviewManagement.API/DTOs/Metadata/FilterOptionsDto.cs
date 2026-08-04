namespace InterviewManagement.API.DTOs.Metadata
{
    public class FilterOptionsDto
    {
        public List<string> Organizations { get; set; } = new();

        public List<string> Managers { get; set; } = new();

        public List<string> Statuses { get; set; } = new()
        {
            "Active",
            "Inactive"
        };
    }
}