import { Book } from "../models/Book";
import { Member } from "../models/Member";

export class Library {
  private books: Book[] = [];
  private members: Member[] = [];

  // ---------------- BOOKS ----------------

  addBook(book: Book): void {
    this.books.push(book);
  }

  getBooks(): Book[] {
    return [...this.books];
  }

  searchBook(name: string): Book | undefined {
    return this.books.find(
      (book) => book.name.toLowerCase() === name.toLowerCase()
    );
  }

  borrowBook(id: number): void {
    const book = this.books.find((book) => book.id === id);

    if (!book) {
      console.log("Book not found.");
      return;
    }

    if (!book.isAvailable) {
      console.log("Book already borrowed.");
      return;
    }

    book.isAvailable = false;

    console.log(`${book.name} borrowed successfully.`);
  }

  returnBook(id: number): void {
    const book = this.books.find((book) => book.id === id);

    if (!book) {
      console.log("Book not found.");
      return;
    }

    if (book.isAvailable) {
      console.log("Book already available.");
      return;
    }

    book.isAvailable = true;

    console.log(`${book.name} returned successfully.`);
  }

  removeBook(id: number): void {
    const index = this.books.findIndex((book) => book.id === id);

    if (index === -1) {
      console.log("Book not found.");
      return;
    }

    this.books.splice(index, 1);

    console.log("Book removed.");
  }

  updateBook(
    id: number,
    name: string,
    pages: number,
    genre: Book["genre"]
  ): void {
    const book = this.books.find((book) => book.id === id);

    if (!book) {
      console.log("Book not found.");
      return;
    }

    book.name = name;
    book.pages = pages;
    book.genre = genre;

    console.log("Book updated.");
  }

  getAvailableBooks(): Book[] {
    return this.books.filter((book) => book.isAvailable);
  }

  getBorrowedBooks(): Book[] {
    return this.books.filter((book) => !book.isAvailable);
  }

  getTotalBooks(): number {
    return this.books.length;
  }

  getAvailableCount(): number {
    return this.getAvailableBooks().length;
  }

  getBorrowedCount(): number {
    return this.getBorrowedBooks().length;
  }

  // ---------------- MEMBERS ----------------

  addMember(member: Member): void {
    this.members.push(member);
  }

  getMembers(): Member[] {
    return [...this.members];
  }
}