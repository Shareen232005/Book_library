let books = [
  {
    id: 1,
    title: "Harry Potter and the Philosopher's Stone",
    author: "J.K. Rowling",
    category: "Fiction",
    borrowed: false,
    cover: "assets/books/Harry_potter.jpg"
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Motivation",
    borrowed: false,
    cover: "assets/books/Atomic_habits.jpg"
  },
  {
    id: 3,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    category: "Life Success",
    borrowed: false,
    cover: "assets/books/richdad_poor dad.jpg"
  },
  {
    id: 4,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Programming",
    borrowed: false,
    cover: "assets/books/Clean_code.jpg"
  },
  {
    id: 5,
    title: "Ikigai",
    author: "Héctor García",
    category: "Inspiration",
    borrowed: false,
    cover: "assets/books/Ikigai.jpg"
  },
  {
    id: 5,
    title: "Wings of Fire",
    author: "A.P.J. Abdul Kalam",
    category: "Inspiration",
    borrowed: false,
    cover: "assets/books/wings of fire_jpg.jpg"
  },
  {
    id: 6,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Inspiration",
    borrowed: false,
    cover: "assets/books/The phsycology of money_jpg.jpg"
  },
  {
    id: 7,
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    category: "Life Success",
    borrowed: false,
    cover: "assets/books/Think and grow rich_jpg.jpg"
  },
  {
    id: 8,
    title: "The Power of Now",
    author: "Eckhart Tolle",
    category: "Inspiration",
    borrowed: false,
    cover: "assets/books/The power of now_jpg.jpg"
  },
  {
  id: 10,
  title: "Awaken the Giant Within",
  author: "Tony Robbins",
  category: "Self Help",
  borrowed: false,
  cover: "assets/books/Awake the giant within.jpg"
}

];

// ======== STATE ========
let history = [];
let currentCategory = "All";

// ======== DISPLAY BOOKS ========
function displayBooks(list = books) {
  const container = document.getElementById("bookList");
  container.innerHTML = "";

  list.forEach(book => {
    container.innerHTML += `
      <div class="book-card">
        <img src="${book.cover}" alt="${book.title}" class="book-cover">
        <div class="book-info">
          <h3>${book.title}</h3>
          <p>Author: ${book.author}</p>
          <p><strong>${book.category}</strong></p>
          <button onclick="toggleBorrow(${book.id})">
            ${book.borrowed ? "Return" : "Borrow"}
          </button>
        </div>
      </div>
    `;
  });
}

// ======== SEARCH BOOKS ========
function searchBooks() {
  const value = document.getElementById("searchInput").value.toLowerCase();
  const filtered = books.filter(book =>
    (currentCategory === "All" || book.category === currentCategory) &&
    (book.title.toLowerCase().includes(value) ||
     book.author.toLowerCase().includes(value))
  );
  displayBooks(filtered);
}

// ======== FILTER BY CATEGORY ========
function filterCategory(category) {
  currentCategory = category;
  const filtered = category === "All"
    ? books
    : books.filter(book => book.category === category);
  displayBooks(filtered);
}

// ======== BORROW / RETURN ========
function toggleBorrow(id) {
  const book = books.find(b => b.id === id);
  book.borrowed = !book.borrowed;

  history.unshift(
    `${book.title} was ${book.borrowed ? "borrowed" : "returned"}`
  );

  displayBooks();
  displayHistory();
}

// ======== DISPLAY HISTORY ========
function displayHistory() {
  const list = document.getElementById("historyList");
  list.innerHTML = "";
  history.forEach(item => {
    list.innerHTML += `<li>${item}</li>`;
  });
}

// ======== INITIAL RENDER ========
displayBooks();
displayHistory();
