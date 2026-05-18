import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <section className="hero">
        <span className="badge">Full-stack final project</span>
        <h1>About and Todo Application</h1>
        <p>
          Students will create a small full-stack Next.js application with two main pages:
          an About page and a Todo page. They will practice page creation, component design,
          API routes, database connection, and CRUD operations.
        </p>
        <div className="actions">
          <Link className="button-primary" href="/steps/step-1">Open Steps</Link>
          <Link className="button-secondary" href="/example">Open Example</Link>
          <Link className="button-secondary" href="/about">Open About Page</Link>
          <Link className="button-secondary" href="/todo">Open Todo Page</Link>
        </div>
      </section>

      <h2 className="section-title">What students will create</h2>
      <div className="grid">
        <div className="card">
          <h2>About page</h2>
          <p>
            Students will create a page that introduces themselves. On this page they will write
            who they are, what they like, and where they are from.
          </p>
        </div>
        <div className="card">
          <h2>Todo page</h2>
          <p>
            Students will create a page that shows tasks in a list.
            Each task will have Edit and Delete buttons.
          </p>
        </div>
        <div className="card">
          <h2>Create new task button</h2>
          <p>
            At the bottom right of the Todo page, students will place a button to add a new task.
            This task form can open inside the page so users can create a new todo item.
          </p>
        </div>
      </div>

      <h2 className="section-title">Pages students should finish</h2>
      <div className="card">
        <ul>
          <li>Create an <strong>About</strong> page with personal introduction content.</li>
          <li>Create a <strong>Todo</strong> page connected to a SQLite database.</li>
          <li>Show the todo list on the screen.</li>
          <li>Place <strong>Edit</strong> and <strong>Delete</strong> buttons beside each task.</li>
          <li>Add a <strong>New Task</strong> button at the bottom right.</li>
          <li>Connect the frontend, backend, and database in one Next.js application.</li>
        </ul>
      </div>

      <div className="grid section-block">
        <div className="card">
          <span className="badge">Preview page</span>
          <h2>About</h2>
          <p>Open the sample About page to show students what kind of page they will build.</p>
          <div className="actions">
            <Link className="button-primary" href="/preview/about">Open About</Link>
          </div>
        </div>
        <div className="card">
          <span className="badge">Preview page</span>
          <h2>Todo</h2>
          <p>Open the sample Todo page to show students how the task list, edit button, delete button, and create button should work.</p>
          <div className="actions">
            <Link className="button-primary" href="/preview/todo">Open Todo</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
