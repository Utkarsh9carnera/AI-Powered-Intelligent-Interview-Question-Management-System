using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using InterviewManagement.API.Configuration;
using InterviewManagement.API.Models;
using InterviewManagement.API.Services.Interfaces;
using Microsoft.Extensions.Options;

namespace InterviewManagement.API.Services.Implementations
{
    public class GeminiService : IGeminiService
    {
        private readonly HttpClient _httpClient;
        private readonly GeminiSettings _settings;

        public GeminiService(
    HttpClient httpClient,
    IOptions<GeminiSettings> settings)
{
    _httpClient = httpClient;
    _settings = settings.Value;

    Console.WriteLine("========== GEMINI SETTINGS ==========");
    Console.WriteLine($"Model : {_settings.Model}");
    Console.WriteLine($"ApiKey: {_settings.ApiKey[..10]}...");
    Console.WriteLine("=====================================");
}

        public async Task<AiSearchFilter> ExtractFiltersAsync(string userQuery)
        {
            var prompt = $@"
You are an AI assistant for an Interview Question Management System.

Your job is to extract metadata filters from the user's search query.

Return ONLY valid JSON.

Available fields:

- organization
- Manager
- programmingLanguage
- framework
- concept
- difficulty
- library

If a field is not mentioned, return an empty string.

Example:

{{
  ""organization"": """",
  ""Manager"": """",
  ""programmingLanguage"": """",
  ""framework"": """",
  ""concept"": """",
  ""difficulty"": """",
  ""library"": """"
}}

User Query:
{userQuery}
";

            var body = new
            {
                contents = new[]
                {
                    new
                    {
                        parts = new[]
                        {
                            new
                            {
                                text = prompt
                            }
                        }
                    }
                }
            };

            var json = JsonSerializer.Serialize(body);

            var request = new HttpRequestMessage(
                HttpMethod.Post,
                $"https://generativelanguage.googleapis.com/v1beta/models/{_settings.Model}:generateContent");

            request.Headers.Add("X-goog-api-key", _settings.ApiKey);

            request.Content = new StringContent(
                json,
                Encoding.UTF8,
                "application/json");

            var response = await _httpClient.SendAsync(request);

Console.WriteLine("================================");
Console.WriteLine($"Status Code: {response.StatusCode}");

var responseText = await response.Content.ReadAsStringAsync();

Console.WriteLine("Gemini Response:");
Console.WriteLine(responseText);
Console.WriteLine("================================");

if (!response.IsSuccessStatusCode)
{
    throw new Exception(
        $"Gemini Error {(int)response.StatusCode}: {responseText}"
    );
}

            var root = JsonNode.Parse(responseText);

            var text = root?["candidates"]?[0]?["content"]?["parts"]?[0]?["text"]?.ToString();

            if (string.IsNullOrWhiteSpace(text))
            {
                return new AiSearchFilter();
            }

            text = text.Replace("```json", "")
                       .Replace("```", "")
                       .Trim();

            var filters = JsonSerializer.Deserialize<AiSearchFilter>(
                text,
                new JsonSerializerOptions
                {
                    PropertyNameCaseInsensitive = true
                });

            return filters ?? new AiSearchFilter();
        }
    }
}