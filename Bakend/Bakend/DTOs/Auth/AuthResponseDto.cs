namespace Backend.DTOs.Auth
{
    /// 
    /// DTO for authentication response
    /// 
    public class AuthResponseDto
    {
        /// 
        /// Whether authentication was successful
        /// 
        public bool IsSuccess { get; set; }

        /// 
        /// Response message
        /// 
        public string Message { get; set; } = string.Empty;

        /// 
        /// JWT token
        /// 
        public string? Token { get; set; }

        /// 
        /// Token expiration date
        /// 
        public DateTime? Expiration { get; set; }

        /// 
        /// Username
        /// 
        public string? Username { get; set; }

        /// 
        /// User's full name
        /// 
        public string? FullName { get; set; }

        /// 
        /// User's role
        /// 
        public string? Role { get; set; }
    }
}