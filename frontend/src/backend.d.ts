import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Book {
    id: BookId;
    coverImageUrl: string;
    title: string;
    publishedYear: bigint;
    description: string;
    downloadUrl: string;
    author: string;
    genre: string;
}
export type BookId = bigint;
export interface BookInput {
    coverImageUrl: string;
    title: string;
    publishedYear: bigint;
    description: string;
    downloadUrl: string;
    author: string;
    genre: string;
}
export interface backendInterface {
    addBook(bookData: BookInput): Promise<BookId>;
    deleteBook(bookId: BookId): Promise<void>;
    filterBooksByGenre(genre: string): Promise<Array<Book>>;
    getAllBooks(): Promise<Array<Book>>;
    getBook(bookId: BookId): Promise<Book>;
    searchBooksByAuthor(searchTerm: string): Promise<Array<Book>>;
    searchBooksByTitle(searchTerm: string): Promise<Array<Book>>;
}
