using Backend.Entities;

namespace Backend.Interfaces.Repositories
{
    public interface IBookRepository
    {
        Task<IEnumerable<Book>> GetAllAsync();

        Task<Book?> GetByIdAsync(int id);

        Task<Book> AddAsync(Book book);

        Task<Book> UpdateAsync(Book book);

        Task<bool> DeleteAsync(int id);

        Task<bool> ExistsAsync(int id);
    }
}