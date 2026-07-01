import { Book } from "../models/Book";

export class Library {
  private books: Book[] = [];

  addBook(book: Book): void {
    this.books.push(book);
  }

  getBooks(): Book[] {
    return [...this.books];
  }

  borrowBook(id: number): void {
    const book = this.books.find((book) => book.id === id);

    if (!book) {
      console.log("Book not found.");
      return;
    }

    if (!book.isAvailable) {
      console.log("Book is already borrowed.");
      return;
    }

    book.isAvailable = false;
    console.log(`${book.name} borrowed successfully.`);
  }
  returnBook(id: number): void {
    const book = this.books.find(book => book.id === id);

    if (!book) {
        console.log("Book not found.");
        return;
    }

    if (book.isAvailable) {
        console.log("Book is already available.");
        return;
    }

    book.isAvailable = true;
    console.log(`${book.name} returned successfully.`);
}
searchBook(name: string): Book | undefined {
    return this.books.find(
        (book) => book.name.toLowerCase() === name.toLowerCase()
    );
}removeBook(id: number): void {
    const index = this.books.findIndex(book => book.id === id);

    if (index === -1) {
        console.log("Book not found.");
        return;
    }

    this.books.splice(index, 1);
    console.log("Book removed successfully.");
} getAvailableBooks(): Book[] {
    return this.books.filter(book => book.isAvailable);
} getBorrowedBooks(): Book[] {
    return this.books.filter(book => !book.isAvailable);
}getTotalBooks(): number {
    return this.books.length;
}getAvailableCount(): number {
    return this.books.filter(book => book.isAvailable).length;
}getBorrowedCount(): number {
    return this.books.filter(book => !book.isAvailable).length;
}updateBook(
    id: number,
    name: string,
    pages: number,
    genre: string
): void {

    const book = this.books.find(book => book.id === id);

    if (!book) {
        console.log("Book not found.");
        return;
    }

    book.name = name;
    book.pages = pages;
    book.genre = genre;

    console.log("Book updated successfully.");
}
}
