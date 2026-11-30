using InterviewManagement.API.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace InterviewManagement.API.Controllers
{
    [ApiController]
    [Route("api/v1/ai")]
    public class AiController : ControllerBase
    {
        private readonly IGroqService _groqService;

        public AiController(IGroqService groqService)
        {
            _groqService = groqService;
        }

        // ==========================================
        // Test AI filter extraction
        // ==========================================

        [HttpGet("test")]
        public async Task<IActionResult> Test(string query)
        {
            var result = await _groqService.ExtractFiltersAsync(
    query,
    "");

            return Ok(result);
        }

        // ==========================================
        // Generate interview question answer
        // ==========================================

        [HttpPost("answer")]
        public async Task<IActionResult> GenerateAnswer(
            [FromBody] string question)
        {
            if (string.IsNullOrWhiteSpace(question))
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Question cannot be empty."
                });
            }

            var answer =
                await _groqService.GenerateAnswerAsync(question);

            return Ok(new
            {
                success = true,
                message = "Answer generated successfully.",
                data = answer
            });
        }
    }
}