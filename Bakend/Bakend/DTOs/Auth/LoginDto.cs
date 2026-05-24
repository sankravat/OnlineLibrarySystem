using System.ComponentModel.DataAnnotations;

namespace Backend.DTOs.Auth
{
    /// 
    /// DTO for user login
    /// 
    public class LoginDto
    {
        /// 
        /// Username for login
        /// 
        [Required(ErrorMessage = "Username is required")]
        public string Username { get; set; } = string.Empty;

        /// 
        /// Password for login
        /// 
        [Required(ErrorMessage = "Password is required")]
        public string Password { get; set; } = string.Empty;
    }
}