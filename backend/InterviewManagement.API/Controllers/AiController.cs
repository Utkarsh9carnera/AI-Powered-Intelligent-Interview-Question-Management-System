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

        [HttpGet("test")]
        public async Task<IActionResult> Test(string query)
        {
            var result = await _groqService.ExtractFiltersAsync(query);

            return Ok(result);
        }
    }
}