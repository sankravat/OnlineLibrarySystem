using Microsoft.AspNetCore.Identity;

namespace Backend.Entities
{
    /// <summary>
    /// Custom application user extending IdentityUser
    /// </summary>
    public class ApplicationUser : IdentityUser
    {
        /// <summary>
        /// Full name of the user
        /// </summary>
        public string FullName { get; set; } = string.Empty;

        /// <summary>
        /// Role assigned to the user (Admin/User)
        /// </summary>
        public string Role { get; set; } = string.Empty;

        /// <summary>
        /// Date when the user was created
        /// </summary>
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}