using InterviewManagement.API.Common;
using InterviewManagement.API.Data;
using InterviewManagement.API.DTOs.User;
using InterviewManagement.API.Models;
using InterviewManagement.API.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace InterviewManagement.API.Services.Implementations
{
    public class UserService : IUserService
    {
        private readonly ApplicationDbContext _context;

        public UserService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<PagedResponse<UserResponseDto>> GetUsersAsync(UserQueryDto query)
{
    var usersQuery = _context.Users
        .Include(u => u.RoleType)
        .AsQueryable();

    // Search
    // Search by Name only
if (!string.IsNullOrWhiteSpace(query.Search))
{
    var search = query.Search.Trim().ToLower();

    usersQuery = usersQuery.Where(u =>
        u.Name.ToLower().Contains(search));
}

    // Role Filter
    if (query.RoleId.HasValue)
    {
        usersQuery = usersQuery.Where(u => u.RoleId == query.RoleId.Value);
    }

    // Status Filter
    if (query.IsActive.HasValue)
    {
        usersQuery = usersQuery.Where(u => u.IsActive == query.IsActive.Value);
    }

    // Sorting
    usersQuery = (query.SortBy.ToLower(), query.SortDirection.ToLower()) switch
    {
        ("name", "asc") => usersQuery.OrderBy(u => u.Name),
        ("name", "desc") => usersQuery.OrderByDescending(u => u.Name),

        ("email", "asc") => usersQuery.OrderBy(u => u.Email),
        ("email", "desc") => usersQuery.OrderByDescending(u => u.Email),

        ("createdat", "asc") => usersQuery.OrderBy(u => u.CreatedAt),
        ("createdat", "desc") => usersQuery.OrderByDescending(u => u.CreatedAt),

        _ => usersQuery.OrderByDescending(u => u.CreatedAt)
    };

    var totalCount = await usersQuery.CountAsync();

    var users = await usersQuery
        .Skip((query.Page - 1) * query.PageSize)
        .Take(query.PageSize)
        .Select(user => new UserResponseDto
        {
            Id = user.Id,
            Name = user.Name,
            Email = user.Email,
            IsActive = user.IsActive,
            RoleId = user.RoleId,
            RoleName = user.RoleType != null ? user.RoleType.RoleName : string.Empty,
            CreatedAt = user.CreatedAt,
            LastLoginAt = user.LastLoginAt,
            IsRootUser = user.IsRootUser
        })
        .ToListAsync();

    return new PagedResponse<UserResponseDto>
    {
        Items = users,
        Page = query.Page,
        PageSize = query.PageSize,
        TotalCount = totalCount,
        TotalPages = (int)Math.Ceiling(totalCount / (double)query.PageSize)
    };
}
        

        public async Task<UserResponseDto?> GetUserByIdAsync(Guid id)
{
    var user = await _context.Users
        .Include(u => u.RoleType)
        .FirstOrDefaultAsync(u => u.Id == id);

    if (user == null)
        return null;

    return new UserResponseDto
    {
        Id = user.Id,
        Name = user.Name,
        Email = user.Email,
        IsActive = user.IsActive,
        RoleId = user.RoleId,
        RoleName = user.RoleType?.RoleName ?? string.Empty,
        CreatedAt = user.CreatedAt,
        LastLoginAt = user.LastLoginAt,
        IsRootUser = user.IsRootUser
    };
}

        public async Task<UserResponseDto> CreateUserAsync(CreateUserDto dto)
        {
            // Validate email domain
            // if (!dto.Email.EndsWith("@getcarnera.com", StringComparison.OrdinalIgnoreCase))
            //     throw new UnauthorizedAccessException("Only @getcarnera.com email addresses are allowed.");

            // Check duplicate email
            var existingUser = await _context.Users
                .FirstOrDefaultAsync(u => u.Email == dto.Email);

            if (existingUser != null)
                throw new InvalidOperationException("Email already exists.");

            // Validate role
            var role = await _context.RoleTypes
                .FirstOrDefaultAsync(r => r.RoleId == dto.RoleId);

            if (role == null)
                throw new KeyNotFoundException("Role not found.");

            var user = new User
{
    Id = Guid.NewGuid(),
    Name = dto.Name,
    Email = dto.Email,
    RoleId = dto.RoleId,
    IsActive = dto.IsActive,
    CreatedAt = DateTime.UtcNow,
    LastLoginAt = null,
    IsRootUser = false
};

_context.Users.Add(user);
await _context.SaveChangesAsync();

            return new UserResponseDto
{
    Id = user.Id,
    Name = user.Name,
    Email = user.Email,
    IsActive = user.IsActive,
    RoleId = user.RoleId,
    RoleName = role.RoleName,
    CreatedAt = user.CreatedAt,
    LastLoginAt = user.LastLoginAt,
    IsRootUser = user.IsRootUser
};
        }

       public async Task<UserResponseDto?> UpdateUserAsync(Guid id, UpdateUserDto dto)
{
    var user = await _context.Users
        .Include(u => u.RoleType)
        .FirstOrDefaultAsync(u => u.Id == id);

    if (user == null)
        return null;

    // Validate email domain
    // if (!dto.Email.EndsWith("@getcarnera.com", StringComparison.OrdinalIgnoreCase))
    //     throw new UnauthorizedAccessException("Only @getcarnera.com email addresses are allowed.");

    // Check duplicate email
    var existingUser = await _context.Users
        .FirstOrDefaultAsync(u => u.Email == dto.Email && u.Id != id);

    if (existingUser != null)
        throw new InvalidOperationException("Email already exists.");

    // Validate role
    var role = await _context.RoleTypes
        .FirstOrDefaultAsync(r => r.RoleId == dto.RoleId);

    if (role == null)
        throw new KeyNotFoundException("Role not found.");

    user.Name = dto.Name;
    user.Email = dto.Email;
    user.RoleId = dto.RoleId;
    user.IsActive = dto.IsActive;

    await _context.SaveChangesAsync();

    return new UserResponseDto
    {
        Id = user.Id,
        Name = user.Name,
        Email = user.Email,
        IsActive = user.IsActive,
        RoleId = user.RoleId,
        RoleName = role.RoleName,
        CreatedAt = user.CreatedAt,
        LastLoginAt = user.LastLoginAt,
        IsRootUser = user.IsRootUser
    };
}

        public async Task<bool> DeleteUserAsync(Guid id)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Id == id);

            if (user == null)
                return false;

            user.IsActive = false;

            await _context.SaveChangesAsync();

            return true;
        }
    }
}