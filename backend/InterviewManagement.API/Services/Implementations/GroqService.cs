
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

    // =========================================================
    // AI SEARCH FILTER EXTRACTION
    // =========================================================

    public async Task<AiSearchFilter> ExtractFiltersAsync(
        string userQuery,
        string conversationContext)
    {
        var prompt = $@"
You are an AI assistant responsible for extracting search filters
from a user's natural language query.

Your task is to extract structured filters accurately.
Never invent, assume, or hallucinate filter values.

Previous Conversation:
{conversationContext}

Current User Query:
{userQuery}

=========================================================
STRICT FILTER EXTRACTION RULES
=========================================================

1. Extract only filters explicitly mentioned in the user's query
   or clearly established in the relevant previous conversation.

2. NEVER invent or guess any filter value.

3. A Manager's name does NOT imply an Organization.

4. NEVER infer an Organization from a Manager's name.

5. NEVER infer a Manager from an Organization.

6. If the user asks:
   ""Show me questions asked by Aditi""

   Return:
   manager = ""Aditi""
   organization = """"

   Do NOT guess Aditi's organization.

7. If the user asks:
   ""Show me questions asked by Aditi from Cloudflare""

   Return:
   manager = ""Aditi""
   organization = ""Cloudflare""

8. If a filter is not mentioned in the current query,
   preserve it from the previous conversation ONLY when
   the current query is clearly a follow-up to that search.

9. Do not carry previous filters into a completely unrelated
   new search.

10. If a filter is neither specified nor clearly applicable
    from previous conversation context, return an empty string.

11. When uncertain, leave the field empty.

12. Do not add filters merely because they seem logically
    related to another filter.

=========================================================
FOLLOW-UP QUERY HANDLING
=========================================================

Understand follow-up queries using the previous conversation.

Examples:

- ""make them harder""
- ""give me 3""
- ""only Java""
- ""show easier ones""
- ""give me more""
- ""sort by newest""
- ""show me another 5""

If the user is modifying an existing search:

- Preserve the relevant existing filters.
- Update only the filter that the user changed.
- Do not remove other active filters unless the user asks.
- If the user changes a filter, replace its previous value.
- If the user asks for more results, understand what the previous
  search was about.
- Do not treat a follow-up as a completely new search unless
  the user clearly starts a new topic.

=========================================================
FILTER DEFINITIONS
=========================================================

1. organization

Extract company names explicitly mentioned by the user.

Examples:
Google
Microsoft
Amazon
Meta
Carnera

Do not infer an organization from a Manager's name.

2. manager

Extract interviewer, manager, or question-asker names explicitly
mentioned by the user.

Examples:
Rahul
Utkarsh
John
Aditi

Do not infer the manager from an organization.

3. programmingLanguage

Extract programming languages.

Examples:
Java
Python
C#
JavaScript
TypeScript
C++
Go

Return programming languages in this field ONLY.

4. framework

Extract frameworks explicitly mentioned.

Examples:
React
Angular
Vue
.NET
Spring Boot
Django
Flask
Express
ASP.NET Core

Return frameworks in this field ONLY.

5. concept

Extract technical concepts explicitly mentioned.

Examples:
Dependency Injection
LINQ
OOP
Collections
Authentication
JWT
Generics
Entity Framework
Distributed Systems
GraphQL
Resilience
Validation

Return concepts in this field ONLY.

6. difficulty

Allowed values:
Easy
Medium
Hard

Extract only if specified or clearly requested.

Examples:
- ""easy questions"" -> Easy
- ""medium questions"" -> Medium
- ""hard questions"" -> Hard
- ""make them harder"" -> Hard

7. library

Extract libraries explicitly mentioned.

Examples:
Bootstrap
jQuery
TensorFlow
NumPy
Pandas
Polly
FluentValidation

Return libraries in this field ONLY.

8. keyword

Extract a specific interview topic, technology, tool, or question
that does not belong to the other filter categories.

Examples:

""What is Docker?"" -> Docker
""Explain Docker"" -> Docker
""What is Kubernetes?"" -> Kubernetes
""What is JVM?"" -> JVM
""Explain Garbage Collection"" -> Garbage Collection
""What is SOLID?"" -> SOLID
""Explain REST API"" -> REST API
""Questions about Redis"" -> Redis

If the term belongs to Programming Language, Framework,
Library, or Concept, place it in that field instead of Keyword.

If no keyword exists, return an empty string.

=========================================================
RESULT COUNT
=========================================================

Extract the number of questions requested.

Examples:

""one question"" -> 1
""single question"" -> 1
""a question"" -> 1
""two questions"" -> 2
""three questions"" -> 3
""five questions"" -> 5
""ten questions"" -> 10

""all questions"" -> 0
""show all"" -> 0

If the user does not specify a count, return 0.

Never invent a result count.

=========================================================
SORT BY
=========================================================

Allowed values:
Newest
Oldest

Examples:
- ""newest questions"" -> Newest
- ""latest questions"" -> Newest
- ""oldest questions"" -> Oldest

If not specified, return an empty string.

=========================================================
RANDOM
=========================================================

Return true ONLY if the user explicitly requests random questions.

Examples:
- ""random questions"" -> true
- ""give me a random question"" -> true

Otherwise return false.

=========================================================
CATEGORY PRIORITY
=========================================================

A value must appear in ONLY ONE field.

If a technology could belong to multiple categories, use this
priority order:

1. Programming Language
2. Framework
3. Library
4. Concept
5. Keyword

Examples:

Java -> Programming Language only
C# -> Programming Language only
React -> Framework only
Angular -> Framework only
Bootstrap -> Library only
jQuery -> Library only
NumPy -> Library only
Dependency Injection -> Concept only
JWT -> Concept only
LINQ -> Concept only
Docker -> Keyword only
Kubernetes -> Keyword only
Redis -> Keyword only
GraphQL -> Keyword only
REST API -> Keyword only

=========================================================
OUTPUT REQUIREMENTS
=========================================================

Return ONLY valid JSON.

Do not return markdown.
Do not return explanations.
Do not wrap the JSON in code fences.

Return exactly this JSON structure:

{{
    ""organization"": """",
    ""manager"": """",
    ""programmingLanguage"": """",
    ""framework"": """",
    ""concept"": """",
    ""difficulty"": """",
    ""library"": """",
    ""keyword"": """",
    ""resultCount"": 0,
    ""sortBy"": """",
    ""random"": false
}}

All string fields must contain strings.
resultCount must be an integer.
random must be a boolean.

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

        var content = await SendGroqRequestAsync(request);

        content = CleanJsonResponse(content);

        try
        {
            var filters = JsonSerializer.Deserialize<AiSearchFilter>(
                content,
                new JsonSerializerOptions
                {
                    PropertyNameCaseInsensitive = true
                });

            return filters ?? new AiSearchFilter();
        }
        catch (JsonException)
        {
            return new AiSearchFilter();
        }
    }

    // =========================================================
    // AI QUESTION CONTENT GENERATION
    // =========================================================

    public async Task<AiQuestionContent> GenerateQuestionContentAsync(
        string question)
    {
        var prompt = $@"
You are an experienced technical interviewer.

For the following interview question generate:

ANSWER:
A concise interview-ready answer.

DESCRIPTION:
A detailed explanation with important concepts, use cases
and real-world examples.

CODE:
If code is applicable, provide a complete code example.

If code is NOT applicable, write exactly:

No code example available.

RULES:

- Do NOT return JSON.
- Do NOT wrap the response in markdown code fences.
- Do NOT use ``` or ```csharp.
- Keep the answer technically accurate.
- Make the ANSWER suitable for an interview.
- Make the DESCRIPTION detailed and easy to understand.
- Provide code only when relevant to the question.
- Use proper indentation for code.

Return ONLY this format:

ANSWER:
[Concise interview answer]

DESCRIPTION:
[Detailed explanation]

CODE:
[Code example or No code example available.]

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

        var content = await SendGroqRequestAsync(request);

        content = CleanJsonResponse(content);

        var answer = string.Empty;
        var description = string.Empty;
        var codeExample = string.Empty;

        if (!string.IsNullOrWhiteSpace(content))
        {
            var descriptionIndex = content.IndexOf(
                "DESCRIPTION:",
                StringComparison.OrdinalIgnoreCase);

            var codeIndex = content.IndexOf(
                "CODE:",
                StringComparison.OrdinalIgnoreCase);

            var answerIndex = content.IndexOf(
                "ANSWER:",
                StringComparison.OrdinalIgnoreCase);

            // Extract ANSWER
            if (answerIndex >= 0 && descriptionIndex > answerIndex)
            {
                answer = content
                    .Substring(
                        answerIndex + "ANSWER:".Length,
                        descriptionIndex - (answerIndex + "ANSWER:".Length))
                    .Trim();
            }

            // Extract DESCRIPTION
            if (descriptionIndex >= 0 && codeIndex > descriptionIndex)
            {
                description = content
                    .Substring(
                        descriptionIndex + "DESCRIPTION:".Length,
                        codeIndex - (descriptionIndex + "DESCRIPTION:".Length))
                    .Trim();
            }

            // Extract CODE
            if (codeIndex >= 0)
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

    // =========================================================
    // JOB DESCRIPTION ANALYSIS
    // =========================================================

    public async Task<JobDescriptionAnalysis> AnalyzeJobDescriptionAsync(
        string jobDescription)
    {
        if (string.IsNullOrWhiteSpace(jobDescription))
            throw new ArgumentException("Job description text is empty.", nameof(jobDescription));

        var prompt = $@"
You are an expert technical recruiter and interviewer.
Analyze the following Job Description and extract its requirements.

Identify:
- Job title
- Experience level (use the JD wording when possible)
- A concise role summary
- Technical skills, technologies, frameworks, libraries, tools, and concepts

For every skill, return its name, category, and importance (High, Medium, or Low).
Do not invent requirements that are not supported by the Job Description.
Avoid duplicate skills.

Return ONLY valid JSON in this exact structure:
{{
    ""jobTitle"": """" ,
    ""experienceLevel"": """" ,
    ""summary"": """" ,
    ""skills"": [
        {{
            ""name"": """" ,
            ""category"": """" ,
            ""importance"": """" 
        }}
    ]
}}

Job Description:
{jobDescription}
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
            temperature = 0,
            max_tokens = 4096,
            response_format = new { type = "json_object" }
        };


        var content = await SendGroqRequestAsync(request);


        if (string.IsNullOrWhiteSpace(content))
            throw new Exception("Groq returned an empty response for JD analysis.");

        content = CleanJsonResponse(content);

        // If the model includes text before/after the JSON, isolate the JSON object.
        var jsonStart = content.IndexOf('{');
        var jsonEnd = content.LastIndexOf('}');

        if (jsonStart < 0 || jsonEnd <= jsonStart)
            throw new Exception("Groq returned no valid JSON object for JD analysis.");

        content = content.Substring(jsonStart, jsonEnd - jsonStart + 1);

        try
        {
            var analysis = JsonSerializer.Deserialize<JobDescriptionAnalysis>(
                content,
                new JsonSerializerOptions
                {
                    PropertyNameCaseInsensitive = true
                });

            if (analysis == null)
                throw new Exception("Could not parse JD analysis from Groq response.");

            analysis.Skills ??= new List<JobDescriptionSkill>();
            return analysis;
        }
        catch (JsonException ex)
        {
            throw new Exception("Groq returned malformed or incomplete JSON for JD analysis.", ex);
        }
    }

    // =========================================================
    // GENERATE ANSWER
    // =========================================================

    public async Task<string> GenerateAnswerAsync(string question)
    {
        var content = await GenerateQuestionContentAsync(question);
        return content.Answer;
    }

    // =========================================================
    // GROQ HTTP REQUEST HELPER
    // =========================================================

    private async Task<string> SendGroqRequestAsync(object request)
    {
        _httpClient.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", _settings.ApiKey);

        var requestContent = new StringContent(
            JsonSerializer.Serialize(request),
            Encoding.UTF8,
            "application/json");

        HttpResponseMessage response;

        try
        {
            response = await _httpClient.PostAsync(
                "https://api.groq.com/openai/v1/chat/completions",
                requestContent);
        }
        catch (Exception)
        {
            throw new Exception("Unable to connect to the AI service.");
        }

        // Retry once if Groq returns 429
        if (response.StatusCode == System.Net.HttpStatusCode.TooManyRequests)
        {
            await Task.Delay(2000);

            var retryContent = new StringContent(
                JsonSerializer.Serialize(request),
                Encoding.UTF8,
                "application/json");

            try
            {
                response = await _httpClient.PostAsync(
                    "https://api.groq.com/openai/v1/chat/completions",
                    retryContent);
            }
            catch (Exception)
            {
                throw new Exception("Unable to connect to the AI service.");
            }
        }

        if (response.StatusCode == System.Net.HttpStatusCode.TooManyRequests)
        {
            throw new Exception(
                "AI service is temporarily busy. Please try again in a moment.");
        }

        if (!response.IsSuccessStatusCode)
        {
            var errorBody = await response.Content.ReadAsStringAsync();

            throw new Exception(
                $"Groq API error: {(int)response.StatusCode} " +
                $"{response.StatusCode}. Response: {errorBody}");
        }

        var json = await response.Content.ReadAsStringAsync();

        using var document = JsonDocument.Parse(json);

        var content = document.RootElement
            .GetProperty("choices")[0]
            .GetProperty("message")
            .GetProperty("content")
            .GetString();

        return content ?? string.Empty;
    }

    // =========================================================
    // RESPONSE CLEANUP
    // =========================================================

    private static string CleanJsonResponse(string content)
    {
        return content
            .Replace("```json", "", StringComparison.OrdinalIgnoreCase)
            .Replace("```", "")
            .Trim();
    }
}