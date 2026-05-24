export interface BookModel {
  id: number;
  title: string;
  author: string;
  category: string;
  price: number;
  publishedDate: string | Date; // Handled as ISO string or Date object
  isAvailable: boolean;
  createdAt?: string | Date;
  imageUrl?: string | null;
}

export interface CreateBookModel {
  title: string;
  author: string;
  category: string;
  price: number;
  publishedDate: string; // ISO date string preferred for backend submission
  isAvailable: boolean;
  imageUrl?: string | null;
}

export interface UpdateBookModel {
  title: string;
  author: string;
  category: string;
  price: number;
  publishedDate: string;
  isAvailable: boolean;
  imageUrl?: string | null;
}
