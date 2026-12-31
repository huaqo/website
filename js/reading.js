import books from "../data/reading.json" with { type: "json"}

const read = books.filter(book => book.rating != null).sort((a, b) => (b.read_date ?? "").localeCompare(a.read_date ?? ""));

for (const book of read) {

  const title = document.createTextNode(book.title_german);

  const authors = document.createElement("span");
  authors.textContent = book.authors.join("; ");
  authors.classList.add("book-meta");

  const date = document.createElement("span");
  date.textContent = book.read_date?.slice(0,4) ?? "";
  date.classList.add("book-meta");

  const item = document.createElement("li");
  item.append(title, ` `,authors, ` `,date);

  document.getElementById("read").append(item);
}

const shelved = books.filter(book => book.shelved && book.rating == null)

for (const book of shelved) {

  const title = document.createTextNode(book.title_german);
  const authors = document.createElement("span");
  authors.textContent = book.authors.join("; ");
  authors.classList.add("book-meta");

  const item = document.createElement("li");
  item.append(title, ` `,authors);

  document.getElementById("shelve").append(item);
}
