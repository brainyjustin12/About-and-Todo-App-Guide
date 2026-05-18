"use client";

import { useMemo, useState } from "react";

const initialTodos = [
  {
    id: 1,
    title: "Read React notes",
    detail: "Review components, props, and state before class."
  },
  {
    id: 2,
    title: "Prepare introduction",
    detail: "Write who you are, what you like, and where you are from."
  },
  {
    id: 3,
    title: "Draw todo layout",
    detail: "Plan the list area, action buttons, and new task button."
  }
];

const emptyForm = { title: "", detail: "" };

export default function TodoManager() {
  const [todos, setTodos] = useState(initialTodos);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const title = form.title.trim();
    const detail = form.detail.trim();

    if (!title) {
      setMessage("Task title is required.");
      return;
    }

    if (editingId) {
      setTodos((previous) =>
        previous.map((todo) =>
          todo.id === editingId ? { ...todo, title, detail } : todo
        )
      );
      setMessage("Task updated in local state.");
    } else {
      const newTodo = {
        id: Date.now(),
        title,
        detail
      };

      setTodos((previous) => [...previous, newTodo]);
      setMessage("Task added in local state.");
    }

    setEditingId(null);
    setForm(emptyForm);
    setShowForm(false);
  }

  function handleEdit(todo) {
    setEditingId(todo.id);
    setForm({ title: todo.title, detail: todo.detail || "" });
    setShowForm(true);
    setMessage("Now editing: " + todo.title);
  }

  function handleDelete(id) {
    setTodos((previous) => previous.filter((todo) => todo.id !== id));
    setMessage("Task removed from local state.");

    if (editingId === id) {
      setEditingId(null);
      setForm(emptyForm);
      setShowForm(false);
    }
  }

  const buttonLabel = useMemo(() => {
    return editingId ? "Update Task" : "Create Task";
  }, [editingId]);

  return (
    <div className="todo-page">
      <section className="card">
        <span className="badge">Frontend page</span>
        <h1>Todo List</h1>
        <p>
          This page uses local data only. It shows the screen structure students
          will build later with their own backend code.
        </p>
      </section>

      <section className="card section-block">
        <h2>Tasks</h2>
        <div className="todo-list">
          {todos.map((todo) => (
            <article key={todo.id} className="todo-item">
              <div>
                <h3>{todo.title}</h3>
                <p>{todo.detail}</p>
              </div>
              <div className="actions todo-actions">
                <button className="button-secondary" onClick={() => handleEdit(todo)}>
                  Edit
                </button>
                <button className="button-danger" onClick={() => handleDelete(todo.id)}>
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
        {message ? <p className="note section-block">{message}</p> : null}
      </section>

      {showForm ? (
        <section className="card section-block todo-form-card">
          <h2>{editingId ? "Edit Task" : "Create New Task"}</h2>
          <form onSubmit={handleSubmit} className="form-grid">
            <input
              type="text"
              name="title"
              placeholder="Task title"
              value={form.title}
              onChange={handleChange}
            />
            <textarea
              name="detail"
              placeholder="Task detail"
              value={form.detail}
              onChange={handleChange}
              rows={4}
            />
            <div className="actions">
              <button className="button-primary" type="submit">
                {buttonLabel}
              </button>
              <button
                className="button-secondary"
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyForm);
                  setShowForm(false);
                  setMessage("Form closed.");
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      ) : null}

      <button
        className="floating-create-button"
        onClick={() => {
          setEditingId(null);
          setForm(emptyForm);
          setShowForm(true);
          setMessage("Create a new task in local state.");
        }}
      >
        + New Task
      </button>
    </div>
  );
}
