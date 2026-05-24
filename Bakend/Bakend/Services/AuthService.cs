using Backend.DTOs.Auth;
using Backend.Entities;
using Backend.Helpers;
using Backend.Interfaces.Repositories;
using Backend.Interfaces.Services;

namespace Backend.Services
{
    public class AuthService : IAuthService
    {
        private readonly IAuthRepository _authRepository;

        private readonly JwtTokenHelper _jwtTokenHelper;

        public AuthService(
            IAuthRepository authRepository,
            JwtTokenHelper jwtTokenHelper)
        {
            _authRepository = authRepository;
            _jwtTokenHelper = jwtTokenHelper;
        }

        public async Task<AuthResponseDto>
            RegisterAsync(RegisterDto registerDto)
        {
            var existingUser =
                await _authRepository
                .FindByUsernameAsync(registerDto.Username);

            if (existingUser != null)
            {
                return new AuthResponseDto
                {
                    IsSuccess = false,
                    Message = "Username already exists"
                };
            }

            var user = new ApplicationUser
            {
                UserName = registerDto.Username,
                Email = registerDto.Email,
                FullName = registerDto.FullName,
                Role = "User"
            };

            var result =
                await _authRepository
                .CreateUserAsync(user, registerDto.Password);

            if (!result.Succeeded)
            {
                return new AuthResponseDto
                {
                    IsSuccess = false,
                    Message = "Registration failed"
                };
            }

            await _authRepository
                .AddToRoleAsync(user, "User");

            var roles =
                await _authRepository
                .GetRolesAsync(user);

            var token =
                _jwtTokenHelper.GenerateToken(user, roles);

            return new AuthResponseDto
            {
                IsSuccess = true,
                Message = "Registration successful",
                Token = token,
                Username = user.UserName,
                Role = roles.FirstOrDefault()
            };
        }

        public async Task<AuthResponseDto>
            LoginAsync(LoginDto loginDto)
        {
            var user =
                await _authRepository
                .FindByUsernameAsync(loginDto.Username);

            if (user == null)
            {
                return new AuthResponseDto
                {
                    IsSuccess = false,
                    Message = "Invalid credentials"
                };
            }

            var isPasswordValid =
                await _authRepository
                .CheckPasswordAsync(
                    user,
                    loginDto.Password);

            if (!isPasswordValid)
            {
                return new AuthResponseDto
                {
                    IsSuccess = false,
                    Message = "Invalid credentials"
                };
            }

            var roles =
                await _authRepository
                .GetRolesAsync(user);

            var token =
                _jwtTokenHelper.GenerateToken(user, roles);

            return new AuthResponseDto
            {
                IsSuccess = true,
                Message = "Login successful",
                Token = token,
                Username = user.UserName,
                Role = roles.FirstOrDefault()
            };
        }
    }
}