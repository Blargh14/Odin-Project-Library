cards = document.querySelector("#container");
form = document.querySelector("#book-form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    read = formData.has("read-bool") ? true : false;

    addBookToLibrary(formData.get("author"), formData.get("title"), formData.get("pages"), read);

    form.reset();
});

const myLibrary = [];

function Book(author, title, pages, read) {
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

    myLibrary.sort((a,b) => a.title.localeCompare(b.title));
    
    for (const index in myLibrary) {
        const book = myLibrary[index];
        const element = document.createElement("div");
        element.classList.add("card");

        let read = false;
        if (book.read) {
            read = "read";
        } else {
            read = "unread";
        }

        element.textContent = `Title: ${book.title}\nAuthor: ${book.author}\n# of pages: ${book.pages}\nStatus: ${read}\nID: ${book.id}`;

        cards.append(element);
    }
}