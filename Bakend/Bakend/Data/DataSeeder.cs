using Backend.Entities;
using Microsoft.AspNetCore.Identity;

namespace Backend.Data
{
    public static class DataSeeder
    {
        public static async Task SeedAsync(
            IServiceProvider serviceProvider)
        {
            var roleManager =
                serviceProvider
                .GetRequiredService<RoleManager<IdentityRole>>();

            var userManager =
                serviceProvider
                .GetRequiredService<UserManager<ApplicationUser>>();

            string[] roles = { "Admin", "User" };

            foreach (var role in roles)
            {
                if (!await roleManager.RoleExistsAsync(role))
                {
                    await roleManager.CreateAsync(
                        new IdentityRole(role));
                }
            }

            var adminUser =
                await userManager.FindByNameAsync("admin");

            if (adminUser == null)
            {
                var admin = new ApplicationUser
                {
                    UserName = "admin",
                    Email = "admin@gmail.com",
                    FullName = "System Admin",
                    Role = "Admin",
                    EmailConfirmed = true
                };

                var result =
                    await userManager.CreateAsync(
                        admin,
                        "admin@123");

                if (result.Succeeded)
                {
                    await userManager.AddToRoleAsync(
                        admin,
                        "Admin");
                }
            }
        }
    }
}