public class AiSearchFilter
{
    public string Organization { get; set; } = string.Empty;
    public string Manager { get; set; } = string.Empty;
    public string ProgrammingLanguage { get; set; } = string.Empty;
    public string Framework { get; set; } = string.Empty;
    public string Concept { get; set; } = string.Empty;
    public string Difficulty { get; set; } = string.Empty;
    public string Library { get; set; } = string.Empty;

    // NEW
    public string Keyword { get; set; } = string.Empty;

    public int ResultCount { get; set; } = 0;
    public string SortBy { get; set; } = string.Empty;
    public bool Random { get; set; } = false;
}