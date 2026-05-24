using AutoMapper;
using Backend.DTOs.Book;
using Backend.Entities;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace Backend.Helpers
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<Book, BookResponseDto>();

            CreateMap<CreateBookDto, Book>();

            CreateMap<UpdateBookDto, Book>();
        }
    }
}