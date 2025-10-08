// === Library Management System ===

// Get elements
const bookForm = document.getElementById("bookForm");
const bookTableBody = document.getElementById("bookTableBody");
const searchInput = document.getElementById("searchInput");

// Retrieve existing books from localStorage
let books = JSON.parse(localStorage.getItem("books")) || [];

// Display books on load
document.addEventListener("DOMContentLoaded", displayBooks);

// Add a new book
bookForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const year = document.getElementById("year").value.trim();
  const isbn = document.getElementById("isbn").value.trim();

  if (title && author && year && isbn) {
    const newBook = { id: Date.now(), title, author, year, isbn };
    books.push(newBook);
    saveBooks();
    displayBooks();
    bookForm.reset();
  }
});

// Display all books
function displayBooks(filteredBooks = books) {
  bookTableBody.innerHTML = "";
  filteredBooks.forEach((book) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.year}</td>
      <td>${book.isbn}</td>
      <td>
        <button class="action-btn edit-btn" onclick="editBook(${book.id})">Edit</button>
        <button class="action-btn delete-btn" onclick="deleteBook(${book.id})">Delete</button>
      </td>
    `;
    bookTableBody.appendChild(row);
  });
}

// Save to localStorage
function saveBooks() {
  localStorage.setItem("books", JSON.stringify(books));
}

// Delete a book
function deleteBook(id) {
  books = books.filter((book) => book.id !== id);
  saveBooks();
  displayBooks();
}

// Edit book details
function editBook(id) {
  const book = books.find((b) => b.id === id);
  if (book) {
    document.getElementById("title").value = book.title;
    document.getElementById("author").value = book.author;
    document.getElementById("year").value = book.year;
    document.getElementById("isbn").value = book.isbn;

    deleteBook(id); // remove and re-add when saved
  }
}

// Search functionality
searchInput.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = books.filter(
    (b) =>
      b.title.toLowerCase().includes(query) ||
      b.author.toLowerCase().includes(query)
  );
  displayBooks(filtered);
});
