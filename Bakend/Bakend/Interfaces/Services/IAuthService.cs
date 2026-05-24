using Backend.DTOs.Auth;

namespace Backend.Interfaces.Services
{
    public interface IAuthService
    {
        Task<AuthResponseDto> RegisterAsync(
            RegisterDto registerDto);

        Task<AuthResponseDto> LoginAsync(
            LoginDto loginDto);
    }
}