using InterviewManagement.API.Models;

namespace InterviewManagement.API.Services.Interfaces
{
    public interface IInterviewGeneratorService
    {
        Task<List<MatchedJobSkill>> MatchSkillsAsync(
            JobDescriptionAnalysis analysis);

        Task<List<JobSkillQuestions>> GetQuestionsForSkillsAsync(
            List<MatchedJobSkill> matchedSkills);
    }
}