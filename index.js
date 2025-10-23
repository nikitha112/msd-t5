const express = require('express');
const app = express();
const PORT = 3000;

// Middleware for parsing JSON bodies
app.use(express.json());

// In-memory storage
let books = [
  { id: 1, title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937 },
  { id: 2, title: "1984", author: "George Orwell", year: 1949 }
];

let nextId = books.length ? Math.max(...books.map(b => b.id)) + 1 : 1;

// GET all books (with optional filtering)
app.get('/books', (req, res) => {
  const { author, title } = req.query;
  let result = books;

  if (author) {
    result = result.filter(b => b.author.toLowerCase().includes(author.toLowerCase()));
  }
  if (title) {
    result = result.filter(b => b.title.toLowerCase().includes(title.toLowerCase()));
  }

  res.json({ data: result, count: result.length });
});

// GET single book by id
app.get('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "Invalid id parameter" });
  }

  const book = books.find(b => b.id === id);
  if (!book) {
    return res.status(404).json({ error: `Book not found` });
  }

  res.json({ data: book });
});

// POST new book
app.post('/books', (req, res) => {
  const { title, author, year } = req.body;

  if (!title || !author) {
    return res.status(400).json({ error: "Title and author are required" });
  }

  const newBook = {
    id: nextId++,
    title,
    author,
    year
  };

  books.push(newBook);
  res.status(201).json({ data: newBook });
});

// Root route
app.get('/', (req, res) => {
  res.send('Book API - Use /books endpoint');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});