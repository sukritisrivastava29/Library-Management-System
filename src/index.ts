import { Library } from "./services/Library";

const library = new Library();

library.addBook({
  id: 1,
  name: "Clean Code",
  pages: 450,
  genre: "Programming",
  isAvailable: true,
});

library.addBook({
  id: 2,
  name: "Atomic Habits",
  pages: 320,
  genre: "Self Help",
  isAvailable: true,
});

console.log("All Books:");
console.log(library.getBooks());

console.log("Search:");
console.log(library.searchBook("Clean Code"));

library.borrowBook(1);

console.log("After Borrowing:");
console.log(library.getBooks());

library.returnBook(1);

console.log("After Returning:");
console.log(library.getBooks());

