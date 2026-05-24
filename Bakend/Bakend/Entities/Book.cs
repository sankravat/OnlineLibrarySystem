using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Backend.Entities
{
    /// <summary>
    /// Book entity representing a book in the system
    /// </summary>
    public class Book
    {
        /// <summary>
        /// Primary key
        /// </summary>
        [Key]
        public int Id { get; set; }

        /// <summary>
        /// Title of the book
        /// </summary>
        [Required(ErrorMessage = "Title is required")]
        [MaxLength(200)]
        public string Title { get; set; } = string.Empty;

        /// <summary>
        /// Author of the book
        /// </summary>
        [Required(ErrorMessage = "Author is required")]
        [MaxLength(150)]
        public string Author { get; set; } = string.Empty;

        /// <summary>
        /// Category/Genre of the book
        /// </summary>
        [Required(ErrorMessage = "Category is required")]
        [MaxLength(100)]
        public string Category { get; set; } = string.Empty;

        /// <summary>
        /// Price of the book
        /// </summary>
        [Required]
        [Column(TypeName = "decimal(18,2)")]
        [Range(0.01, double.MaxValue, ErrorMessage = "Price must be greater than 0")]
        public decimal Price { get; set; }

        /// <summary>
        /// Published date of the book
        /// </summary>
        [Required]
        public DateTime PublishedDate { get; set; }

        /// <summary>
        /// Availability status
        /// </summary>
        public bool IsAvailable { get; set; } = true;

        /// <summary>
        /// Date when the record was created
        /// </summary>
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [MaxLength(500)]
        public string? ImageUrl { get; set; }
    }
}