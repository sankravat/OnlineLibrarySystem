using System.ComponentModel.DataAnnotations;

namespace Backend.DTOs.Auth
{
    /// 
    /// DTO for user registration
    /// 
    public class RegisterDto
    {
        /// 
        /// Username for registration
        /// 
        [Required(ErrorMessage = "Username is required")]
        [MinLength(3, ErrorMessage = "Username must be at least 3 characters")]
        [MaxLength(50)]
        public string Username { get; set; } = string.Empty;

        /// 
        /// Email address
        /// 
        [Required(ErrorMessage = "Email is required")]
        [EmailAddress(ErrorMessage = "Invalid email format")]
        public string Email { get; set; } = string.Empty;

        /// 
        /// Full name of the user
        /// 
        [Required(ErrorMessage = "Full name is required")]
        [MaxLength(100)]
        public string FullName { get; set; } = string.Empty;

        /// 
        /// Password for registration
        /// 
        [Required(ErrorMessage = "Password is required")]
        [MinLength(6, ErrorMessage = "Password must be at least 6 characters")]
        public string Password { get; set; } = string.Empty;

        /// 
        /// Confirm password
        /// 
        [Required(ErrorMessage = "Confirm password is required")]
        [Compare("Password", ErrorMessage = "Passwords do not match")]
        public string ConfirmPassword { get; set; } = string.Empty;
    }
}