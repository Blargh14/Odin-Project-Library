cards = document.querySelector("#container");
form = document.querySelector("#book-form");

const myLibrary = [];

document.addEventListener("click", (e) => {
    if (e.target.classList[0] === "remove-button") {
        myLibrary.forEach((element, index) => {
            if (element.id === e.target.parentElement.dataset.id) {
                myLibrary.splice(index, 1);
                // break; doesn't exist in forEach apparently. Use different method if performance is a concern.
            }
        });

        e.target.parentElement.remove();
    } else if (e.target.classList[0] === "toggle-button") {
        myLibrary.forEach((element, index) => {
            if (element.id === e.target.parentElement.dataset.id) {
                const book = element;
                book.toggle();

                let read = false;
                if (book.read) {
                    read = "read";
                } else {
                    read = "unread";
                }

                e.target.parentElement.childNodes[0].textContent = `Title: ${book.title}\nAuthor: ${book.author}\n# of pages: ${book.pages}\nStatus: ${read}\nID: ${book.id}`;
            }
        });
    }
});

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    read = formData.has("read-bool") ? true : false;

    addBookToLibrary(formData.get("author"), formData.get("title"), formData.get("pages"), read);

    form.reset();

    title.setCustomValidity("The title field must be filled!");
    author.setCustomValidity("The author field must be filled!");
    pages.setCustomValidity("The page count field must be filled!");
});

class Book {
    constructor(author, title, pages, read) {
        this.id = crypto.randomUUID();
        this.author = author;
        this.title = title;
        this.pages = pages;
        this.read = read;
    }

    toggle() {
        this.read = !this.read;
    }
    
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

        element.dataset.id = book.id;

        const button = document.createElement("button");

        button.classList = "remove-button";
        button.textContent = "Remove";

        const button2 = document.createElement("button");

        button2.classList = "toggle-button";
        button2.textContent = "Read/Unread";

        element.append(button);
        element.append(button2);

        cards.append(element);
    }
}

const title = document.querySelector("#title");
const author = document.querySelector("#author");
const pages = document.querySelector("#pages");

title.setCustomValidity("The title field must be filled!");
author.setCustomValidity("The author field must be filled!");
pages.setCustomValidity("The page count field must be filled!");

title.addEventListener("input", () => {
  if (title.validity.valueMissing) {
    title.setCustomValidity("The title field must be filled!");
  } else {
    title.setCustomValidity("");
  }
});

author.addEventListener("input", () => {
  if (author.validity.valueMissing) {
    author.setCustomValidity("The author field must be filled!!");
  } else {
    author.setCustomValidity("");
  }
});

pages.addEventListener("input", () => {
  if (pages.validity.valueMissing) {
    pages.setCustomValidity("The page count field must be filled!");
  } else {
    pages.setCustomValidity("");
  }
});