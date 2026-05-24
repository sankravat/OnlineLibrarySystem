import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { BookModel, CreateBookModel, UpdateBookModel } from '../models/book.model';

export interface ApiResponse<T> {
  isSuccess: boolean;
  message: string;
  data: T;
  errors: string[] | null;
}

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/books`; // Corresponds to BooksController

  constructor() {}

  // Get all books
  getAllBooks(): Observable<BookModel[]> {
    return this.http.get<ApiResponse<BookModel[]>>(this.apiUrl).pipe(
      map(res => res.data || [])
    );
  }

  // Get book by id
  getBookById(id: number): Observable<BookModel> {
    return this.http.get<ApiResponse<BookModel>>(`${this.apiUrl}/${id}`).pipe(
      map(res => res.data)
    );
  }

  // Create new book (Admin only)
  createBook(book: CreateBookModel): Observable<BookModel> {
    return this.http.post<ApiResponse<BookModel>>(this.apiUrl, book).pipe(
      map(res => res.data)
    );
  }

  // Update existing book (Admin only)
  updateBook(id: number, book: UpdateBookModel): Observable<BookModel> {
    return this.http.put<ApiResponse<BookModel>>(`${this.apiUrl}/${id}`, book).pipe(
      map(res => res.data)
    );
  }

  // Delete book (Admin only)
  deleteBook(id: number): Observable<any> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/${id}`).pipe(
      map(res => res.data)
    );
  }
}
