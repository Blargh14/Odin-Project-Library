cards = document.querySelector("#container");

const myLibrary = [];

function Book(id, author, title, pages, read) {
    this.id = crypto.randomUUID();
    this.author = author;
    this.title = title;
    this.pages = pages;
    this.read = read;
}

function addBookToLibrary(author, title, pages, read) {
    const newBook = new Book(
        author,
        title,
        pages,
        read
    );
    myLibrary.push(newBook);

    display();
}

function display() {
    cards.textContent = "";
    
    for (const book in myLibrary) {
        console.log(book.id);
    }
}