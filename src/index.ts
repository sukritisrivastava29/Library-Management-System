import { Genre } from "./models/Genre";
import { Library } from "./services/Library";

const library = new Library();

library.addBook({
  id: 1,
  name: "Clean Code",
  pages: 450,
  genre: Genre.Programming,
  isAvailable: true,
});

library.addBook({
  id: 2,
  name: "Atomic Habits",
  pages: 320,
  genre: Genre.SelfHelp,
  isAvailable: true,
});

library.addBook({
  id: 3,
  name: "Deep Work",
  pages: 310,
  genre: Genre.Productivity,
  isAvailable: true,
});

library.borrowBook(2);

library.addMember({
  id: 1,
  name: "Sukriti",
  email: "sukriti@gmail.com",
});

console.log("\nAll Books");
console.log(library.getBooks());

console.log("\nSearch");
console.log(library.searchBook("clean code"));

console.log("\nAvailable Books");
console.log(library.getAvailableBooks());

console.log("\nBorrowed Books");
console.log(library.getBorrowedBooks());

console.log("\nMembers");
console.log(library.getMembers());

console.log("\nStatistics");
console.log("Total:", library.getTotalBooks());
console.log("Available:", library.getAvailableCount());
console.log("Borrowed:", library.getBorrowedCount());