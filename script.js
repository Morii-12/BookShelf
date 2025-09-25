const books = [
    {
        id: 1,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        category: "fiction",
        description: "A classic romance novel following Elizabeth Bennet as she navigates issues of manners, upbringing, morality, and marriage in Georgian England.",
        price: "$13.99",
        cover: "https://images-na.ssl-images-amazon.com/images/I/81NLDvyAHrL.jpg"
    },
    {
        id: 2,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        category: "fiction",
        description: "Set in the Jazz Age, this novel explores themes of decadence, idealism, and excess through the story of Jay Gatsby and his obsession with Daisy Buchanan.",
        price: "$12.99",
        cover: "https://images-na.ssl-images-amazon.com/images/I/81af+MCATTL.jpg"
    },
    {
        id: 3,
        title: "It Ends with Us",
        author: "Colleen Hoover",
        category: "romance",
        description: "A powerful story about a young woman who must overcome a difficult past and make an impossible choice about her future.",
        price: "$16.99",
        cover: "https://images-na.ssl-images-amazon.com/images/I/813aV273-rL.jpg"
    },
    {
        id: 4,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        category: "non-fiction",
        description: "A personal finance classic that challenges conventional wisdom about money and teaches what the rich teach their kids about money.",
        price: "$14.99",
        cover: "https://images-na.ssl-images-amazon.com/images/I/81BE7eeKzAL.jpg"
    },
    {
        id: 5,
        title: "Atomic Habits",
        author: "James Clear",
        category: "non-fiction",
        description: "A practical guide to building good habits and breaking bad ones, showing how small changes can make a remarkable difference.",
        price: "$18.99",
        cover: "https://images-na.ssl-images-amazon.com/images/I/81wgcld4wxL.jpg"
    },
    {
    id: 6,
    title: "The Girl on the Train",
    author: "Paula Hawkins",
    category: "psychological thriller",
    description: "A gripping psychological thriller about Rachel, a woman who takes the same commuter train every morning and becomes obsessed with a couple she watches from the train window. When the woman goes missing, Rachel becomes entangled in the mystery.",
    price: "$14.99",
    cover: "https://images-na.ssl-images-amazon.com/images/P/1594633665.01.L.jpg"
}
];

let currentFilter = 'all';

function init() {
    displayBooks(books);
}

function displayBooks(booksToShow) {
    const grid = document.getElementById('booksGrid');
    grid.innerHTML = '';

    booksToShow.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.onclick = () => showBookDetails(book);

        bookCard.innerHTML = `
            <div class="book-cover">
                <img src="${book.cover}" alt="${book.title}" loading="lazy">
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">by ${book.author}</p>
                <p class="book-description">${book.description}</p>
                <div class="book-price">${book.price}</div>
            </div>
        `;

        grid.appendChild(bookCard);
    });
}

function filterBooks(category) {
    currentFilter = category;

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    const filteredBooks = category === 'all' 
        ? books 
        : books.filter(book => book.category === category);
    
    displayBooks(filteredBooks);
}

function searchBooks() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (!searchTerm) {
        filterBooks(currentFilter);
        return;
    }

    const searchResults = books.filter(book => 
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm) ||
        book.description.toLowerCase().includes(searchTerm)
    );

    displayBooks(searchResults);
}

function showBookDetails(book) {
    const modal = document.getElementById('bookModal');
    const modalContent = document.getElementById('modalContent');

    modalContent.innerHTML = `
        <h2>${book.title}</h2>
        <h3>by ${book.author}</h3>
        <div style="text-align: center; margin: 1rem 0;">
            <img src="${book.cover}" alt="${book.title}" 
                 style="max-width: 200px; height: auto; border-radius: 10px; 
                       box-shadow: 0 5px 15px rgba(0,0,0,0.3);">
        </div>
        <p style="margin: 1rem 0; line-height: 1.6;">${book.description}</p>
        <p style="font-size: 1.3rem; font-weight: bold; color: #764ba2;">
            Price: ${book.price}
        </p>
        <button style="background: #764ba2; color: white; border: none; 
                      padding: 1rem 2rem; border-radius: 25px; 
                      font-size: 1rem; cursor: pointer; margin-top: 1rem;"
                onclick="alert('Added to cart!')">
            Add to Cart
        </button>
    `;

    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('bookModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('bookModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchBooks();
    }
});

window.onload = init;