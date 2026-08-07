using InterviewManagement.API.Data;
using InterviewManagement.API.DTOs.Auth;
using InterviewManagement.API.Services.Interfaces;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

namespace InterviewManagement.API.Services.Implementations
{
    public class AuthService : IAuthService
    {
        private readonly ApplicationDbContext _context;
        private readonly IJwtService _jwtService;
        private readonly IGoogleAuthService _googleAuthService;

        public AuthService(
            ApplicationDbContext context,
            IJwtService jwtService,
            IGoogleAuthService googleAuthService)
        {
            _context = context;
            _jwtService = jwtService;
            _googleAuthService = googleAuthService;
        }

        public async Task<LoginResponseDto> GoogleLoginAsync(GoogleLoginRequestDto request)
        {
            var googleUser = await _googleAuthService
                .VerifyGoogleTokenAsync(request.IdToken);

            var user = await _context.Users
                .Include(u => u.RoleType)
                .FirstOrDefaultAsync(u => u.Email == googleUser.Email);

            if (user == null)
            {
                throw new Exception("User is not authorized.");
            }

            if (!user.IsActive)
            {
                throw new Exception("User is inactive.");
            }

            user.LastLoginAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();








            var token = _jwtService.GenerateToken(user);

            var response = new LoginResponseDto
            {
                Token = token,
                ExpiresAt = DateTime.UtcNow.AddMinutes(120),
                UserId = user.Id,
                FullName = user.Name,
                Email = user.Email,
                Role = user.RoleType?.RoleName ?? string.Empty,
                ProfilePicture = googleUser.Picture,
                CreatedAt = user.CreatedAt,
                IsActive = user.IsActive
            };


            Console.WriteLine(JsonSerializer.Serialize(response, new JsonSerializerOptions
            {
                WriteIndented = true
            }));


            return response;
        }
    }
}