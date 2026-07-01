"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Library_1 = require("./services/Library");
const library = new Library_1.Library();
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
console.log(library.getBooks());
