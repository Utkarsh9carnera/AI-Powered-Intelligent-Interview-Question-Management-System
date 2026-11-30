using InterviewManagement.API.Services.Interfaces;
using InterviewManagement.API.Services.Implementations;
using Microsoft.AspNetCore.Mvc;

namespace InterviewManagement.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class InterviewGeneratorController : ControllerBase
    {
        private readonly JDTextExtractor _textExtractor;
        private readonly IGroqService _groqService;
        private readonly IInterviewGeneratorService _interviewGeneratorService;

        public InterviewGeneratorController(
            JDTextExtractor textExtractor,
            IGroqService groqService,
            IInterviewGeneratorService interviewGeneratorService)
        {
            _textExtractor = textExtractor;
            _groqService = groqService;
            _interviewGeneratorService = interviewGeneratorService;
        }

        [HttpPost("analyze")]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> AnalyzeJobDescription(IFormFile file)
        {
            try
            {
                if (file == null || file.Length == 0)
                    return BadRequest("Please upload a file.");

                var extractedText = _textExtractor.ExtractText(file);
                Console.WriteLine($"JD extracted text length: {extractedText?.Length}");
                Console.WriteLine(extractedText);

                if (string.IsNullOrWhiteSpace(extractedText))
                    return BadRequest("Could not extract text from the file.");

                var analysis = await _groqService.AnalyzeJobDescriptionAsync(extractedText);

                var matchedSkills = await _interviewGeneratorService
                    .MatchSkillsAsync(analysis);

                var skillQuestions = await _interviewGeneratorService
                    .GetQuestionsForSkillsAsync(matchedSkills);

                return Ok(new
                {
                    extractedText,
                    analysis,
                    matchedSkills,
                    skillQuestions
                });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Failed to analyze Job Description.",
                    error = ex.Message
                });
            }
        }
    }
}