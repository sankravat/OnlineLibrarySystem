using Backend.Entities;
using Backend.Interfaces.Repositories;
using Microsoft.AspNetCore.Identity;

namespace Backend.Repositories
{
    public class AuthRepository : IAuthRepository
    {
        private readonly UserManager<ApplicationUser> _userManager;

        public AuthRepository(
            UserManager<ApplicationUser> userManager)
        {
            _userManager = userManager;
        }

        public async Task<ApplicationUser?>
            FindByUsernameAsync(string username)
        {
            return await _userManager.FindByNameAsync(username);
        }

        public async Task<ApplicationUser?>
            FindByEmailAsync(string email)
        {
            return await _userManager.FindByEmailAsync(email);
        }

        public async Task<IdentityResult>
            CreateUserAsync(
                ApplicationUser user,
                string password)
        {
            return await _userManager
                .CreateAsync(user, password);
        }

        public async Task<bool>
            CheckPasswordAsync(
                ApplicationUser user,
                string password)
        {
            return await _userManager
                .CheckPasswordAsync(user, password);
        }

        public async Task<IdentityResult>
            AddToRoleAsync(
                ApplicationUser user,
                string role)
        {
            return await _userManager
                .AddToRoleAsync(user, role);
        }

        public async Task<IList<string>>
            GetRolesAsync(ApplicationUser user)
        {
            return await _userManager
                .GetRolesAsync(user);
        }
    }
}