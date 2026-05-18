import Database from "better-sqlite3";

const appDb = new Database("app.sqlite");
const exampleDb = new Database("example.sqlite");

appDb.prepare(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    detail TEXT NOT NULL
  )
`).run();

const todoCount = appDb.prepare("SELECT COUNT(*) as count FROM todos").get();
if (todoCount.count === 0) {
  appDb.prepare("INSERT INTO todos (title, detail) VALUES (?, ?)").run(
    "Finish React homework",
    "Complete the component practice before Friday."
  );
  appDb.prepare("INSERT INTO todos (title, detail) VALUES (?, ?)").run(
    "Read Next.js notes",
    "Review routing, API routes, and fetch examples."
  );
}

exampleDb.prepare(`
  CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    author TEXT NOT NULL
  )
`).run();

const bookCount = exampleDb.prepare("SELECT COUNT(*) as count FROM books").get();
if (bookCount.count === 0) {
  exampleDb.prepare("INSERT INTO books (title, author) VALUES (?, ?)").run("Atomic Habits", "James Clear");
  exampleDb.prepare("INSERT INTO books (title, author) VALUES (?, ?)").run("Clean Code", "Robert C. Martin");
}

export function getTodos() {
  return appDb.prepare("SELECT * FROM todos ORDER BY id ASC").all();
}

export function getTodoById(id) {
  return appDb.prepare("SELECT * FROM todos WHERE id = ?").get(id);
}

export function addTodo(title, detail) {
  const stmt = appDb.prepare("INSERT INTO todos (title, detail) VALUES (?, ?)");
  const info = stmt.run(title, detail);
  return { id: info.lastInsertRowid, title, detail };
}

export function updateTodo(id, title, detail) {
  appDb.prepare("UPDATE todos SET title = ?, detail = ? WHERE id = ?").run(title, detail, id);
  return getTodoById(id);
}

export function deleteTodo(id) {
  return appDb.prepare("DELETE FROM todos WHERE id = ?").run(id);
}

export function getBooks() {
  return exampleDb.prepare("SELECT * FROM books ORDER BY id ASC").all();
}

export function getBookById(id) {
  return exampleDb.prepare("SELECT * FROM books WHERE id = ?").get(id);
}

export function addBook(title, author) {
  const stmt = exampleDb.prepare("INSERT INTO books (title, author) VALUES (?, ?)");
  const info = stmt.run(title, author);
  return { id: info.lastInsertRowid, title, author };
}

export function updateBook(id, title, author) {
  exampleDb.prepare("UPDATE books SET title = ?, author = ? WHERE id = ?").run(title, author, id);
  return getBookById(id);
}

export function deleteBook(id) {
  return exampleDb.prepare("DELETE FROM books WHERE id = ?").run(id);
}
