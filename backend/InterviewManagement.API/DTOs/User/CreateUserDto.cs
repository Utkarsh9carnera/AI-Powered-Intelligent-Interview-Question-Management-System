using System.ComponentModel.DataAnnotations;

namespace InterviewManagement.API.DTOs.User
{
    public class CreateUserDto
    {
        [Required(ErrorMessage = "Name is required.")]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;

        [Required(ErrorMessage = "Email is required.")]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "Role is required.")]
        public Guid RoleId { get; set; }

        public bool IsActive { get; set; } = true;
    }
}