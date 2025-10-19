const express = require('express');


// GET /books/author/:authorName[/year/:year]
app.get('/books/author/:authorName', async (req, res) => {
try {
const authorName = decodeURIComponent(req.params.authorName);
const db = await readDB();
let books = db.books || [];


const nAuthor = normalize(authorName);
books = books.filter(b => normalize(b.author) === nAuthor);


if (!books.length) return res.status(404).json({ success: false, message: 'No books found for this author' });


res.status(200).json(books);
} catch (err) {
console.error(err);
res.status(500).json({ success: false, message: 'Server error' });
}
});


// Support combined filter: /books/author/:authorName/year/:year
app.get('/books/author/:authorName/year/:year(\\d+)', async (req, res) => {
try {
const authorName = decodeURIComponent(req.params.authorName);
const year = parseInt(req.params.year, 10);
const db = await readDB();
let books = db.books || [];


const nAuthor = normalize(authorName);
books = books.filter(b => normalize(b.author) === nAuthor && b.year === year);


if (!books.length) return res.status(404).json({ success: false, message: 'No books found matching these filters' });


res.status(200).json(books);
} catch (err) {
console.error(err);
res.status(500).json({ success: false, message: 'Server error' });
}
});


// GET /books/year/:year
app.get('/books/year/:year(\\d+)', async (req, res) => {
try {
const year = parseInt(req.params.year, 10);
const db = await readDB();
const books = (db.books || []).filter(b => b.year === year);
if (!books.length) return res.status(404).json({ success: false, message: 'No books found for this year' });
res.status(200).json(books);
} catch (err) {
console.error(err);
res.status(500).json({ success: false, message: 'Server error' });
}
});


// GET /books/search/:keyword
app.get('/books/search/:keyword', async (req, res) => {
try {
const keyword = normalize(decodeURIComponent(req.params.keyword));
const db = await readDB();
const books = (db.books || []).filter(b => normalize(b.title).includes(keyword) || normalize(b.author).includes(keyword));
if (!books.length) return res.status(404).json({ success: false, message: 'No books matched your search' });
res.status(200).json(books);
} catch (err) {
console.error(err);
res.status(500).json({ success: false, message: 'Server error' });
}
});


// Fallback
app.use((req, res) => {
res.status(404).json({ success: false, message: 'Route not found' });
});


// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Book API running on http://localhost:${PORT}`));