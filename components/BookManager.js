"use client";

import { useEffect, useState } from "react";

const emptyForm = { title: "", author: "" };

export default function BookManager() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  async function loadBooks() {
    const response = await fetch("/api/books");
    const data = await response.json();
    setBooks(data);
  }

  useEffect(() => {
    loadBooks();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const url = editingId ? `/api/books/${editingId}` : "/api/books";
    const method = editingId ? "PUT" : "POST";

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    const data = await response.json();

    if (!response.ok) {
      setMessage(data.message || "Something went wrong.");
      return;
    }

    setMessage(editingId ? "Book updated." : "Book added.");
    setEditingId(null);
    setForm(emptyForm);
    loadBooks();
  }

  function handleEdit(book) {
    setEditingId(book.id);
    setForm({ title: book.title, author: book.author });
    setMessage(`Editing ${book.title}`);
  }

  async function handleDelete(id) {
    const response = await fetch(`/api/books/${id}`, {
      method: "DELETE"
    });

    const data = await response.json();
    setMessage(data.message || "Deleted.");
    if (editingId === id) {
      setEditingId(null);
      setForm(emptyForm);
    }
    loadBooks();
  }

  return (
    <div className="columns">
      <section className="card">
        <span className="badge">Example app</span>
        <h2>{editingId ? "Edit Book" : "Add Book"}</h2>
        <p className="small">This page uses the same CRUD pattern shown in the step pages.</p>
        <form onSubmit={handleSubmit} className="form-grid">
          <input type="text" name="title" placeholder="Book title" value={form.title} onChange={handleChange} />
          <input type="text" name="author" placeholder="Author" value={form.author} onChange={handleChange} />
          <div className="actions">
            <button className="button-primary" type="submit">
              {editingId ? "Update Book" : "Add Book"}
            </button>
            <button
              className="button-secondary"
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
                setMessage("Form reset.");
              }}
            >
              Reset
            </button>
          </div>
        </form>
        {message ? <p className="note">{message}</p> : null}
      </section>

      <section className="card">
        <span className="badge">Book list</span>
        <h2>Books</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.id}>
                  <td>{book.id}</td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>
                    <div className="actions">
                      <button className="button-secondary" onClick={() => handleEdit(book)}>Edit</button>
                      <button className="button-danger" onClick={() => handleDelete(book.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
