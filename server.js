require('dotenv').config();

const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.set('view engine', 'ejs');

let books = [
    { id: 1, title: 'The Great Gatsby' },
    { id: 2, title: '1984' }
];

app.get('/', (req, res) => {
    res.send('Hello World');
});

// GET: Fetch all books
app.get('/books', (req, res) => {
    res.json(books);
});

// POST: Add a new book
app.post('/books', (req, res) => {
    const { title } = req.body;
    const newId =
        books.length === 0 ? 1 : Math.max(...books.map((b) => b.id)) + 1;
    books.push({ id: newId, title });
    res.status(201).json(books);
});

// PATCH: Update a book's title by ID
app.patch('/books/:id', (req, res) => {
    const { id } = req.params;
    const { title } = req.body;
    const book = books.find((b) => b.id === Number(id));
    if (!book) {
        return res.status(404).json({ error: 'Book not found' });
    }
    book.title = title;
    res.json(book);
});

// DELETE: Remove a book by ID
app.delete('/books/:id', (req, res) => {
    const { id } = req.params;
    const numericId = Number(id);
    const exists = books.some((b) => b.id === numericId);
    if (!exists) {
        return res.status(404).json({ error: 'Book not found' });
    }
    books = books.filter((b) => b.id !== numericId);
    res.json(books);
});

app.get('/books/view', (req, res) => {
    res.render('books', { books });
});

app.get('/secrets', (req, res) => {
    res.send(process.env.SPOTIFY_KEY);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
