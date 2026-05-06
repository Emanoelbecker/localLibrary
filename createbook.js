#!/usr/bin/env node

console.log(
  'This script creates a book with author and genre. Specified database as argument - e.g.: node createbook.js "mongodb+srv://cooluser:coolpassword@cluster0.cojoign.mongodb.net/local_library?retryWrites=true&w=majority&appName=Cluster0"'
);

// Get arguments passed on command line
const userArgs = process.argv.slice(2);

const Book = require("./models/book");
const Author = require("./models/author");
const Genre = require("./models/genre");

const mongoose = require("mongoose");

const mongoDB = userArgs[0];

main().catch((err) => console.log(err));

async function main() {
  console.log("Debug: About to connect");
  await mongoose.connect(mongoDB);
  console.log("Debug: Should be connected?");
  await createBook();
  console.log("Debug: Closing mongoose");
  await mongoose.connection.close();
}

async function createBook() {
  // Create author
  const author = new Author({
    first_name: "Emanoel",
    family_name: "Becker",
  });
  await author.save();
  console.log("Added author: Emanoel");

  // Create genre
  const genre = new Genre({
    name: "biografia",
  });
  await genre.save();
  console.log("Added genre: biografia");

  // Create book
  const book = new Book({
    title: "Livro do Emanoel",
    author: author._id,
    summary: "livro feito pelo Emanoel",
    isbn: "2234567890", // isbn qualquer
    genre: [genre._id],
  });
  await book.save();
  console.log("Added book: Livro do Emanoel");
}