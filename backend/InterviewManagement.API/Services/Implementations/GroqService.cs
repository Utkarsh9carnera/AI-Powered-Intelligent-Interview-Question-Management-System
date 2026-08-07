using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using InterviewManagement.API.Configuration;
using InterviewManagement.API.Models;
using InterviewManagement.API.Services.Interfaces;
using Microsoft.Extensions.Options;

namespace InterviewManagement.API.Services.Implementations;

public class GroqService : IGroqService
{
    private readonly HttpClient _httpClient;
    private readonly GroqSettings _settings;

    public GroqService(HttpClient httpClient, IOptions<GroqSettings> options)
    {
        _httpClient = httpClient;
        _settings = options.Value;
    }

    public async Task<AiSearchFilter> ExtractFiltersAsync(string userQuery)
    {
        var prompt = $@"
You are an AI assistant that extracts search filters from a user's natural language query.

User Query:
{userQuery}

Analyze the query and return ONLY valid JSON.

Do NOT return markdown.
Do NOT return explanation.
Do NOT wrap the JSON in ```json.

Return exactly this schema:

{{
  ""organization"": """",
  ""manager"": """",
  ""Programming Language"": """",
  ""framework"": """",
  ""concept"": """",
  ""difficulty"": """",
  ""library"": """",
  ""keyword"": """",
  ""resultCount"": 0,
  ""sortBy"": """",
  ""random"": false
}}

Rules:

1. organization
Extract company names like:
Google
Microsoft
Amazon
Meta
Carnera

2. manager
Extract interviewer/manager names like:
Rahul
Utkarsh
John

3. Programming Language
Examples:
Java
Python
C#
JavaScript
TypeScript
C++
Go

4. framework
Examples:
React
Angular
Vue
.NET
Spring Boot
Django
Flask
Express

5. concept
Examples:
Dependency Injection
LINQ
OOPS
Collections
Authentication
JWT
Generics
Entity Framework

6. difficulty
Possible values:
Easy
Medium
Hard

7. library
Examples:
Bootstrap
jQuery
TensorFlow
NumPy
Pandas

8. keyword

If the user's query contains a specific interview topic,
technology,
tool,
or question that does not belong to the filters above,
extract it as keyword.

Examples:

'What is Docker?' -> Docker

'Explain Docker' -> Docker

'What is Kubernetes?' -> Kubernetes

'What is JVM?' -> JVM

'Explain Garbage Collection' -> Garbage Collection

'What is SOLID?' -> SOLID

'Explain REST API' -> REST API

If no keyword exists, return an empty string.

9. resultCount

'one'
'single'
'a question'
→ 1

'two'
→ 2

'three'
→ 3

'five'
→ 5

'ten'
→ 10

'all'
→ 0

10. sortBy

Possible values:
Newest
Oldest

Otherwise return an empty string.

11. random

Return true only if the user explicitly asks for a random question.

12. IMPORTANT

A value must appear in ONLY ONE field.

Never duplicate the same technology across multiple fields.

Priority order:

1. Programming Language
2. Framework
3. Library
4. Concept
5. Keyword

Examples:

- Java -> Programming Language only
- C# -> Programming Language only
- React -> Framework only
- Angular -> Framework only
- Bootstrap -> Library only
- jQuery -> Library only
- NumPy -> Library only
- Dependency Injection -> Concept only
- JWT -> Concept only
- LINQ -> Concept only
- Docker -> Keyword only
- Kubernetes -> Keyword only
- Redis -> Keyword only
- GraphQL -> Keyword only
- REST API -> Keyword only

Return ONLY valid JSON.
";

        var request = new
        {
            model = _settings.Model,
            messages = new[]
            {
                new
                {
                    role = "user",
                    content = prompt
                }
            },
            temperature = 0
        };

        _httpClient.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", _settings.ApiKey);

        HttpResponseMessage response;

try
{
    response = await _httpClient.PostAsync(
        "https://api.groq.com/openai/v1/chat/completions",
        new StringContent(
            JsonSerializer.Serialize(request),
            Encoding.UTF8,
            "application/json"));
}
catch (Exception)
{
    throw new Exception("Unable to connect to the AI service.");
}

// Retry once if Groq returns 429
if (response.StatusCode == System.Net.HttpStatusCode.TooManyRequests)
{
    await Task.Delay(2000);

    response = await _httpClient.PostAsync(
        "https://api.groq.com/openai/v1/chat/completions",
        new StringContent(
            JsonSerializer.Serialize(request),
            Encoding.UTF8,
            "application/json"));
}

if (response.StatusCode == System.Net.HttpStatusCode.TooManyRequests)
{
    throw new Exception(
        "AI service is temporarily busy. Please try again in a moment.");
}

response.EnsureSuccessStatusCode();

        var json = await response.Content.ReadAsStringAsync();

        using var document = JsonDocument.Parse(json);

        var content = document.RootElement
            .GetProperty("choices")[0]
            .GetProperty("message")
            .GetProperty("content")
            .GetString();









        content = content?
            .Replace("```json", "")
            .Replace("```", "")
            .Trim();

        try
        {
            var filters = JsonSerializer.Deserialize<AiSearchFilter>(
                content!,
                new JsonSerializerOptions
                {
                    PropertyNameCaseInsensitive = true
                });

            return filters ?? new AiSearchFilter();
        }
        catch (Exception ex)
        {





            return new AiSearchFilter();
        }
    }

   public async Task<AiQuestionContent> GenerateQuestionContentAsync(string question)
{
    var prompt = $@"
You are an experienced technical interviewer.

For the following interview question generate:

ANSWER:
A concise interview-ready answer.

DESCRIPTION:
A detailed explanation with important concepts, use cases and real-world examples.

CODE:
If code is applicable, provide a complete code example.

If code is NOT applicable, write exactly:

No code example available.

Rules:

- Do NOT return JSON.
- Do NOT return markdown.
- Do NOT use ``` or ```csharp.
- Return ONLY this format:

ANSWER:
...

DESCRIPTION:
...

CODE:
...

Question:

{question}
";

    var request = new
    {
        model = _settings.Model,
        messages = new[]
        {
            new
            {
                role = "user",
                content = prompt
            }
        },
        temperature = 0.2
    };

    _httpClient.DefaultRequestHeaders.Authorization =
        new AuthenticationHeaderValue("Bearer", _settings.ApiKey);

    HttpResponseMessage response;

try
{
    response = await _httpClient.PostAsync(
        "https://api.groq.com/openai/v1/chat/completions",
        new StringContent(
            JsonSerializer.Serialize(request),
            Encoding.UTF8,
            "application/json"));
}
catch (Exception)
{
    throw new Exception("Unable to connect to the AI service.");
}

// Retry once if Groq returns 429
if (response.StatusCode == System.Net.HttpStatusCode.TooManyRequests)
{
    await Task.Delay(2000);

    response = await _httpClient.PostAsync(
        "https://api.groq.com/openai/v1/chat/completions",
        new StringContent(
            JsonSerializer.Serialize(request),
            Encoding.UTF8,
            "application/json"));
}

if (response.StatusCode == System.Net.HttpStatusCode.TooManyRequests)
{
    throw new Exception(
        "AI service is temporarily busy. Please try again in a moment.");
}

response.EnsureSuccessStatusCode();

    response.EnsureSuccessStatusCode();

    var json = await response.Content.ReadAsStringAsync();

    using var document = JsonDocument.Parse(json);

    var content = document.RootElement
    .GetProperty("choices")[0]
    .GetProperty("message")
    .GetProperty("content")
    .GetString();







content = content?
    .Replace("```json", "")
    .Replace("```", "")
    .Trim();

    var answer = "";
var description = "";
var codeExample = "";

if (content != null)
{
    var descriptionIndex = content.IndexOf("DESCRIPTION:");
    var codeIndex = content.IndexOf("CODE:");

    if (descriptionIndex > -1)
    {
        answer = content
            .Substring(0, descriptionIndex)
            .Replace("ANSWER:", "")
            .Trim();
    }

    if (descriptionIndex > -1 && codeIndex > -1)
    {
        description = content
            .Substring(
                descriptionIndex + "DESCRIPTION:".Length,
                codeIndex - (descriptionIndex + "DESCRIPTION:".Length))
            .Trim();
    }

    if (codeIndex > -1)
    {
        codeExample = content
            .Substring(codeIndex + "CODE:".Length)
            .Trim();
    }
}

return new AiQuestionContent
{
    Answer = answer,
    Description = description,
    CodeExample = codeExample
};
}
public async Task<string> GenerateAnswerAsync(string question)
{
    var content = await GenerateQuestionContentAsync(question);
    return content.Answer;
}
}