namespace Backend.DTOs.Book
{
    /// 
    /// DTO for book response
    /// 
    public class BookResponseDto
    {
        /// 
        /// Book ID
        /// 
        public int Id { get; set; }

        /// 
        /// Title of the book
        /// 
        public string Title { get; set; } = string.Empty;

        /// 
        /// Author of the book
        /// 
        public string Author { get; set; } = string.Empty;

        /// 
        /// Category/Genre of the book
        /// 
        public string Category { get; set; } = string.Empty;

        /// 
        /// Price of the book
        /// 
        public decimal Price { get; set; }

        /// 
        /// Published date
        /// 
        public DateTime PublishedDate { get; set; }

        /// 
        /// Whether the book is available
        /// 
        public bool IsAvailable { get; set; }

        /// 
        /// Record creation date
        /// 
        public DateTime CreatedAt { get; set; }

        public string? ImageUrl { get; set; }
    }
}