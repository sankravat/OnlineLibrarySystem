using AutoMapper;
using Backend.DTOs.Book;
using Backend.Entities;
using Backend.Helpers;
using Backend.Interfaces.Repositories;
using Backend.Interfaces.Services;

namespace Backend.Services
{
    public class BookService : IBookService
    {
        private readonly IBookRepository _bookRepository;

        private readonly IMapper _mapper;

        public BookService(
            IBookRepository bookRepository,
            IMapper mapper)
        {
            _bookRepository = bookRepository;
            _mapper = mapper;
        }

        public async Task<ApiResponse<IEnumerable<BookResponseDto>>>
            GetAllBooksAsync()
        {
            var books =
                await _bookRepository.GetAllAsync();

            var result =
                _mapper.Map<IEnumerable<BookResponseDto>>(books);

            return ApiResponse<IEnumerable<BookResponseDto>>
                .Success(result, "Books fetched successfully");
        }

        public async Task<ApiResponse<BookResponseDto>>
            GetBookByIdAsync(int id)
        {
            var book =
                await _bookRepository.GetByIdAsync(id);

            if (book == null)
            {
                return ApiResponse<BookResponseDto>
                    .Failure("Book not found");
            }

            var result =
                _mapper.Map<BookResponseDto>(book);

            return ApiResponse<BookResponseDto>
                .Success(result, "Book fetched successfully");
        }

        public async Task<ApiResponse<BookResponseDto>>
            CreateBookAsync(CreateBookDto createBookDto)
        {
            var book =
                _mapper.Map<Book>(createBookDto);

            var createdBook =
                await _bookRepository.AddAsync(book);

            var result =
                _mapper.Map<BookResponseDto>(createdBook);

            return ApiResponse<BookResponseDto>
                .Success(result, "Book created successfully");
        }

        public async Task<ApiResponse<BookResponseDto>>
            UpdateBookAsync(
                int id,
                UpdateBookDto updateBookDto)
        {
            var existingBook =
                await _bookRepository.GetByIdAsync(id);

            if (existingBook == null)
            {
                return ApiResponse<BookResponseDto>
                    .Failure("Book not found");
            }

            existingBook.Title = updateBookDto.Title;
            existingBook.Author = updateBookDto.Author;
            existingBook.Category = updateBookDto.Category;
            existingBook.Price = updateBookDto.Price;
            existingBook.PublishedDate =
                updateBookDto.PublishedDate;
            existingBook.IsAvailable =
                updateBookDto.IsAvailable;

            var updatedBook =
                await _bookRepository.UpdateAsync(existingBook);

            var result =
                _mapper.Map<BookResponseDto>(updatedBook);

            return ApiResponse<BookResponseDto>
                .Success(result, "Book updated successfully");
        }

        public async Task<ApiResponse<bool>>
            DeleteBookAsync(int id)
        {
            var deleted =
                await _bookRepository.DeleteAsync(id);

            if (!deleted)
            {
                return ApiResponse<bool>
                    .Failure("Book not found");
            }

            return ApiResponse<bool>
                .Success(true, "Book deleted successfully");
        }
    }
}