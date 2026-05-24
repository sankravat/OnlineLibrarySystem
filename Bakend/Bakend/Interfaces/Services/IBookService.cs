using Backend.DTOs.Book;
using Backend.Helpers;

namespace Backend.Interfaces.Services
{
    public interface IBookService
    {
        Task<ApiResponse<IEnumerable<BookResponseDto>>>
            GetAllBooksAsync();

        Task<ApiResponse<BookResponseDto>>
            GetBookByIdAsync(int id);

        Task<ApiResponse<BookResponseDto>>
            CreateBookAsync(CreateBookDto createBookDto);

        Task<ApiResponse<BookResponseDto>>
            UpdateBookAsync(
                int id,
                UpdateBookDto updateBookDto);

        Task<ApiResponse<bool>>
            DeleteBookAsync(int id);
    }
}