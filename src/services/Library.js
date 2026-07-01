"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Library = void 0;
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    getBooks() {
        return [...this.books];
    }
    borrowBook(id) {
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
    returnBook(id) {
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
    searchBook(name) {
        return this.books.find((book) => book.name.toLowerCase() === name.toLowerCase());
    }
    removeBook(id) {
        const index = this.books.findIndex(book => book.id === id);
        if (index === -1) {
            console.log("Book not found.");
            return;
        }
        this.books.splice(index, 1);
        console.log("Book removed successfully.");
    }
    getAvailableBooks() {
        return this.books.filter(book => book.isAvailable);
    }
    getBorrowedBooks() {
        return this.books.filter(book => !book.isAvailable);
    }
    getTotalBooks() {
        return this.books.length;
    }
    getAvailableCount() {
        return this.books.filter(book => book.isAvailable).length;
    }
    getBorrowedCount() {
        return this.books.filter(book => !book.isAvailable).length;
    }
}
exports.Library = Library;
