using Backend.Entities;
using Microsoft.AspNetCore.Identity;

namespace Backend.Interfaces.Repositories
{
    public interface IAuthRepository
    {
        Task<ApplicationUser?> FindByUsernameAsync(string username);

        Task<ApplicationUser?> FindByEmailAsync(string email);

        Task<IdentityResult> CreateUserAsync(
            ApplicationUser user,
            string password);

        Task<bool> CheckPasswordAsync(
            ApplicationUser user,
            string password);

        Task<IdentityResult> AddToRoleAsync(
            ApplicationUser user,
            string role);

        Task<IList<string>> GetRolesAsync(
            ApplicationUser user);
    }
}