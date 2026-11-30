using InterviewManagement.API.Data;
using InterviewManagement.API.Models;
using InterviewManagement.API.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace InterviewManagement.API.Services.Implementations
{
    public class InterviewGeneratorService : IInterviewGeneratorService
    {
        private readonly ApplicationDbContext _context;

        public InterviewGeneratorService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<List<MatchedJobSkill>> MatchSkillsAsync(
            JobDescriptionAnalysis analysis)
        {
            var metadataList = await _context.Metadata
                .AsNoTracking()
                .ToListAsync();

            var results = new List<MatchedJobSkill>();

            foreach (var skill in analysis.Skills)
            {
                var normalizedSkill = Normalize(skill.Name);

                var matchedMetadata = metadataList.FirstOrDefault(m =>
                    Normalize(m.Value) == normalizedSkill);

                int questionCount = 0;

                if (matchedMetadata != null)
                {
                    questionCount = await _context.QuestionMetadata
                        .Where(qm => qm.MetadataId == matchedMetadata.Id)
                        .Where(qm => !qm.Question.IsDeleted)
                        .Select(qm => qm.QuestionId)
                        .Distinct()
                        .CountAsync();
                }

                results.Add(new MatchedJobSkill
                {
                    SkillName = skill.Name,
                    Importance = skill.Importance,
                    MetadataId = matchedMetadata?.Id,
                    MetadataValue = matchedMetadata?.Value,
                    QuestionCount = questionCount,
                    IsMatched = matchedMetadata != null
                });
            }

            return results;
        }

        public async Task<List<JobSkillQuestions>> GetQuestionsForSkillsAsync(
            List<MatchedJobSkill> matchedSkills)
        {
            var results = new List<JobSkillQuestions>();

            var matchedSkillsOnly = matchedSkills
                .Where(s => s.IsMatched && s.MetadataId.HasValue)
                .ToList();

            foreach (var skill in matchedSkillsOnly)
            {
                var questions = await _context.QuestionMetadata
                    .AsNoTracking()
                    .Where(qm => qm.MetadataId == skill.MetadataId)
                    .Where(qm => !qm.Question.IsDeleted)
                    .Select(qm => qm.Question)
                    .Distinct()
                    .Select(q => new MatchedQuestion
                    {
                        Id = q.Id,
                        Title = q.Title,
                        Description = q.Description,
                        Answer = q.Answer,
                        CodeExample = q.CodeExample
                    })
                    .ToListAsync();

                results.Add(new JobSkillQuestions
                {
                    SkillName = skill.SkillName,
                    Importance = skill.Importance,
                    Questions = questions
                });
            }

            return results;
        }

        private static string Normalize(string value)
        {
            return new string(
                value.Trim()
                    .ToLowerInvariant()
                    .Where(char.IsLetterOrDigit)
                    .ToArray());
        }
    }
}