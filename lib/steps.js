const aboutPageCode = String.raw`export default function AboutPage() {
  return (
    <main>
      <h1>About Me</h1>

      <p>
        My name is Aline. I am from Rwanda.
      </p>

      <p>
        I like music, football, and learning web development.
      </p>

      <p>
        I enjoy creating websites with React and Next.js.
      </p>
    </main>
  );
}`;

const bookPageStructureCode = String.raw`import BookManager from "@/components/BookManager";

export default function ExamplePage() {
  return (
    <main>
      <h1>Books Example</h1>
      <p>This page will later show CRUD actions with books.</p>

      <BookManager />
    </main>
  );
}`;

const bookManagerSkeletonCode = String.raw`"use client";

import BookList from "@/components/BookList";
import AddBookForm from "@/components/AddBookForm";

export default function BookManager() {
  return (
    <section>
      {/* 1. View area */}
      <BookList />

      {/* 2. Create area */}
      <AddBookForm />
    </section>
  );
}`;

const bookListViewCode = String.raw`"use client";

export default function BookList() {
  const books = [
    { id: 1, title: "Atomic Habits", author: "James Clear" },
    { id: 2, title: "Clean Code", author: "Robert C. Martin" }
  ];

  return (
    <div>
      {books.map((book) => (
        <div key={book.id}>
          <h3>{book.title}</h3>
          <p>{book.author}</p>

          {/* Put buttons beside each row */}
          <button>Edit</button>
          <button>Delete</button>
        </div>
      ))}
    </div>
  );
}`;

const addBookAreaCode = String.raw`"use client";

export default function AddBookForm() {
  function handleClick() {
    alert("Open create form here.");
  }

  return (
    <button onClick={handleClick}>
      + Add Book
    </button>
  );
}`;

const booksDatabaseCode = String.raw`import Database from "better-sqlite3";

const db = new Database("example.sqlite");

// Create books table if it does not exist yet.
db.prepare(
  "CREATE TABLE IF NOT EXISTS books (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, author TEXT NOT NULL)"
).run();

// Check whether the table already has data.
const bookCount = db.prepare("SELECT COUNT(*) as count FROM books").get();

// Insert sample data only one time.
if (bookCount.count === 0) {
  db.prepare("INSERT INTO books (title, author) VALUES (?, ?)").run(
    "Atomic Habits",
    "James Clear"
  );

  db.prepare("INSERT INTO books (title, author) VALUES (?, ?)").run(
    "Clean Code",
    "Robert C. Martin"
  );
}

export function getBooks() {
  return db.prepare("SELECT * FROM books ORDER BY id ASC").all();
}

export function getBookById(id) {
  return db.prepare("SELECT * FROM books WHERE id = ?").get(id);
}

export function addBook(title, author) {
  const stmt = db.prepare("INSERT INTO books (title, author) VALUES (?, ?)");
  const info = stmt.run(title, author);

  return {
    id: info.lastInsertRowid,
    title,
    author
  };
}

export function updateBook(id, title, author) {
  db.prepare("UPDATE books SET title = ?, author = ? WHERE id = ?").run(title, author, id);
  return getBookById(id);
}

export function deleteBook(id) {
  return db.prepare("DELETE FROM books WHERE id = ?").run(id);
}`;

const booksGetRouteCode = String.raw`import { getBooks } from "@/lib/db";

export async function GET() {
  // Read rows from SQLite through the helper function.
  const books = getBooks();

  // Return JSON so the frontend can use fetch().
  return Response.json(books);
}`;

const booksReadFrontendCode = String.raw`"use client";

import { useEffect, useState } from "react";

export default function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    async function loadBooks() {
      // await is used because fetch takes time.
      // JavaScript waits here until the response comes back.
      const response = await fetch("/api/books");

      // response.json() also takes time, so await is needed again.
      const data = await response.json();

      // Save the API data into React state.
      setBooks(data);
    }

    loadBooks();
  }, []);

  return (
    <div>
      {books.map((book) => (
        <div key={book.id}>
          <strong>{book.title}</strong> - {book.author}
        </div>
      ))}
    </div>
  );
}`;

const booksCreateRouteCode = String.raw`import { addBook } from "@/lib/db";

export async function POST(request) {
  // Read the JSON body sent from the frontend.
  const body = await request.json();

  // ?. means "continue only if the value exists".
  // trim() removes spaces at the beginning and end.
  // This helps stop empty text like "   ".
  const title = body.title?.trim();
  const author = body.author?.trim();

  if (!title || !author) {
    return Response.json(
      { message: "Title and author are required." },
      { status: 400 }
    );
  }

  const book = addBook(title, author);
  return Response.json(book, { status: 201 });
}`;

const booksCreateFrontendCode = String.raw`"use client";

import { useState } from "react";

export default function AddBookForm({ onCreated }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  async function handleSubmit(event) {
    // Stop the browser from refreshing the page.
    event.preventDefault();

    await fetch("/api/books", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      // JSON.stringify changes a JavaScript object into JSON text.
      // The backend receives that JSON text in request.json().
      body: JSON.stringify({ title, author })
    });

    // Clear the form after saving.
    setTitle("");
    setAuthor("");

    // Load the newest list again.
    await onCreated();
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Book title"
      />

      <input
        type="text"
        value={author}
        onChange={(event) => setAuthor(event.target.value)}
        placeholder="Author"
      />

      <button type="submit">Add Book</button>
    </form>
  );
}`;

const booksUpdateDeleteRouteCode = String.raw`import { deleteBook, getBookById, updateBook } from "@/lib/db";

export async function PUT(request, { params }) {
  const id = Number(params.id);
  const body = await request.json();

  const title = body.title?.trim();
  const author = body.author?.trim();

  if (!title || !author) {
    return Response.json(
      { message: "Title and author are required." },
      { status: 400 }
    );
  }

  const existingBook = getBookById(id);

  if (!existingBook) {
    return Response.json({ message: "Book not found." }, { status: 404 });
  }

  const updatedBook = updateBook(id, title, author);
  return Response.json(updatedBook);
}

export async function DELETE(_request, { params }) {
  const id = Number(params.id);
  const existingBook = getBookById(id);

  if (!existingBook) {
    return Response.json({ message: "Book not found." }, { status: 404 });
  }

  deleteBook(id);
  return Response.json({ message: "Book deleted successfully." });
}`;

const booksEditDeleteFrontendCode = String.raw`"use client";

import { useState } from "react";

export default function BookRow({ book, onChanged }) {
  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);

  async function handleUpdate() {
    await fetch("/api/books/" + book.id, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title, author })
    });

    // After update, load fresh data again.
    await onChanged();
  }

  async function handleDelete() {
    await fetch("/api/books/" + book.id, {
      method: "DELETE"
    });

    // After delete, load fresh data again.
    await onChanged();
  }

  return (
    <div>
      <input value={title} onChange={(event) => setTitle(event.target.value)} />
      <input value={author} onChange={(event) => setAuthor(event.target.value)} />
      <button onClick={handleUpdate}>Edit</button>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}`;

const finalFlowCode = String.raw`// Real project flow for students
// 1. Create app/about/page.js with personal introduction text.
// 2. Create app/todo/page.js and decide the screen layout.
// 3. Split the Todo page into small components.
// 4. Create the database helper functions.
// 5. Create GET and POST API routes.
// 6. Connect the frontend with fetch().
// 7. Finish edit and delete actions.`;

export const steps = [
  {
    slug: "step-1",
    number: 1,
    title: "Create the About page first",
    goal: "Start with the easiest page so students clearly understand the project before building CRUD.",
    explanation:
      "The best way to start this application is not with the database. First, create the About page because it is simple and helps students understand the final project structure. This page is only for introduction. Students should write who they are, where they are from, and what they like. Because this page is mostly static content, students can focus on routing, page creation, headings, and paragraphs before moving to more difficult full-stack work.",
    tasks: [
      "Create app/about/page.js.",
      "Add a heading such as About Me.",
      "Write where you are from.",
      "Write what you like.",
      "Write one or two extra sentences about yourself."
    ],
    frontendDescription:
      "In this step, the frontend goal is very clear: create one page and display text. Students should understand that not every page needs a database. The About page is a normal Next.js page component. This is a good first step because students can successfully build part of the application quickly. It also helps them practice writing JSX with headings and paragraphs.",
    backendDescription:
      "There is no real backend work in this step, and that is an important lesson too. Students need to learn that some pages are static and some pages are dynamic. The About page does not need API routes or SQLite. The backend will become important later when the Todo page starts reading and writing tasks.",
    frontendPoints: [
      "Create one page at app/about/page.js.",
      "Use simple HTML elements like h1 and p.",
      "Explain where you are from.",
      "Explain what you like.",
      "Keep the content easy to read."
    ],
    backendPoints: [
      "This step does not need a database.",
      "This step does not need an API route.",
      "Students should learn that not every page needs backend code."
    ],
    frontendCode: aboutPageCode,
    backendCode: String.raw`// No backend code is needed for the About page.
// This page is only for showing information.
// Later, the Todo page will use the backend.`,
    checkpoints: [
      "I can create a page in the app folder.",
      "I can explain what content belongs on the About page.",
      "I understand that some pages are static and do not need CRUD."
    ]
  },
  {
    slug: "step-2",
    number: 2,
    title: "Plan the Todo page structure",
    goal: "Build the main page skeleton before writing database code.",
    explanation:
      "After the About page, create the Todo page. Do not start with CRUD logic yet. First, make the page structure so students can see what they are building. The Todo page has two main parts. The first part is the todo view area, where tasks will be shown. Beside each task there will be Edit and Delete buttons. The second part is the create button, which should appear at the bottom right and open the create flow. The example code below uses books so students can study the pattern without copying the real todo answer directly.",
    tasks: [
      "Create app/todo/page.js.",
      "Show a heading for the page.",
      "Plan the list area for tasks.",
      "Plan where the Edit and Delete buttons will go.",
      "Plan where the New Task button will be placed."
    ],
    frontendDescription:
      "This step teaches page composition. Students should understand that a page does not need to hold all the logic directly. Instead, the page can import a main component. This keeps the code easier to read. The example below uses a books page, but the same idea should be applied to the Todo page.",
    backendDescription:
      "There is still no heavy backend code yet, but students should now understand where the backend will connect later. Right now the goal is simply to design the screen first and understand the role of a page component and a manager component.",
    frontendPoints: [
      "Create the page first.",
      "Import one main component into the page.",
      "Use the page to show the overall screen.",
      "Prepare the project for later CRUD steps."
    ],
    backendPoints: [
      "There is no database connection in this planning step.",
      "The backend will be added after the UI structure is clear.",
      "Screen planning should happen before API route coding."
    ],
    frontendCode: bookPageStructureCode,
    backendCode: String.raw`// Backend idea for later
// Todo page -> fetch('/api/todos') -> route handler -> lib/db.js -> SQLite`,
    checkpoints: [
      "I can create the Todo page.",
      "I can explain the two main areas of the Todo page.",
      "I know the UI structure should come before CRUD code."
    ]
  },
  {
    slug: "step-3",
    number: 3,
    title: "Break the page into components",
    goal: "Help students build the UI in small parts instead of trying to do everything in one file.",
    explanation:
      "Now students should stop thinking of the Todo page as one giant file. Break it into parts. The page needs a view area that shows the tasks. It also needs buttons beside each task for edit and delete. Finally, it needs a button that starts the create flow. By splitting the screen into components, students can build one part at a time. The example below uses books, but students should apply the same building order to their Todo page.",
    tasks: [
      "Create a manager component for the page.",
      "Create a view component for the list area.",
      "Create a button or form component for adding new data.",
      "Import the smaller components into the manager component.",
      "Use temporary local data first while designing the layout."
    ],
    frontendDescription:
      "This is an important design step. Students should first build the screen with temporary data so they can clearly see the UI. One component can be responsible for showing rows. Another component can be responsible for starting the create action. This teaches students that components should have clear jobs.",
    backendDescription:
      "The backend still is not finished, but the frontend structure now prepares for it. The list component will later receive real data from the API. The create area will later trigger a POST request. Students should see that frontend structure comes first, and backend behavior can be connected after that.",
    frontendPoints: [
      "Create small components with clear roles.",
      "Use temporary data at first so the layout is easy to test.",
      "Place Edit and Delete buttons beside each row.",
      "Keep the layout simple before adding fetch()."
    ],
    backendPoints: [
      "Later, the list component will load real data from the API.",
      "Later, the create area will call a POST route.",
      "Good component structure makes backend integration easier."
    ],
    frontendCode: bookManagerSkeletonCode + "\n\n" + bookListViewCode + "\n\n" + addBookAreaCode,
    backendCode: String.raw`// No database call yet.
// First make sure the screen structure is easy to understand.
// After the UI looks correct, connect it to the backend step by step.`,
    checkpoints: [
      "I can split one page into smaller components.",
      "I understand the role of the list area.",
      "I understand the role of the add button or form area."
    ]
  },
  {
    slug: "step-4",
    number: 4,
    title: "Prepare the database and helper functions",
    goal: "Create the SQLite foundation before building API routes.",
    explanation:
      "Now students are ready to connect real data. This is the first real backend step. Create the SQLite database with better-sqlite3, create the table, and prepare helper functions. The example below uses books so students can study the CRUD pattern in a safe practice area. Then they can apply the same idea to their own Todo page project.",
    tasks: [
      "Open lib/db.js.",
      "Connect SQLite with better-sqlite3.",
      "Create the table if it does not exist.",
      "Insert sample rows only when the table is empty.",
      "Create helper functions such as get, add, update, and delete."
    ],
    frontendDescription:
      "The frontend still does not talk to the database directly. Students need to understand this clearly. React components should never open SQLite by themselves in this project. The frontend will always call the API, and the API will call helper functions from lib/db.js.",
    backendDescription:
      "This step creates the backend base. The helper functions are important because they keep SQL in one place. Later, API routes can stay small and clean because the database logic has already been organized.",
    frontendPoints: [
      "The frontend will use fetch later.",
      "The frontend must not import better-sqlite3 in client components.",
      "This separation keeps the project easier to understand."
    ],
    backendPoints: [
      "Use new Database('example.sqlite').",
      "Use CREATE TABLE IF NOT EXISTS.",
      "Insert sample rows only one time.",
      "Create helper functions for each database action."
    ],
    frontendCode: String.raw`// Frontend reminder
// Client components should not connect directly to SQLite.
// They will use fetch() to call API routes instead.`,
    backendCode: booksDatabaseCode,
    checkpoints: [
      "I can connect SQLite with better-sqlite3.",
      "I can explain why helper functions are useful.",
      "I understand that the database layer comes before the API layer."
    ]
  },
  {
    slug: "step-5",
    number: 5,
    title: "Read data: connect the view area to the backend",
    goal: "Show real database data on the screen.",
    explanation:
      "At this point, students already have the page structure and the database helper functions. The next flow step is to make the view area work. First, create a GET route that returns data from the database. Then, in the frontend, use fetch() and useEffect() to load the data and display it. This is the first moment when the application truly becomes full stack, because data now travels from SQLite to the API route to the React component to the screen.",
    tasks: [
      "Create a GET API route.",
      "Return JSON from the backend.",
      "Use useEffect() in the frontend to load data.",
      "Save the result in state.",
      "Show the result inside the view area."
    ],
    frontendDescription:
      "The frontend now becomes dynamic. useState stores the array, and useEffect loads the data when the component starts. Students should clearly understand why await is used in fetch and response.json. Both of them take time, so JavaScript must wait before it can use the result.",
    backendDescription:
      "The backend GET route should stay small. It only calls the helper function, gets rows from SQLite, and returns them as JSON. This is a good pattern because each route has one clear responsibility.",
    frontendPoints: [
      "useEffect is used to load data when the component starts.",
      "useState stores the API result.",
      "map() is used to show each row on the screen.",
      "The same read pattern can later be used again after create, update, and delete."
    ],
    backendPoints: [
      "Import the helper function from lib/db.js.",
      "Return Response.json(data).",
      "Let the frontend decide how to display the result."
    ],
    frontendCode: booksReadFrontendCode,
    backendCode: booksGetRouteCode,
    checkpoints: [
      "I can explain the full read flow.",
      "I know why await is needed with fetch.",
      "I can show API data inside a React component."
    ]
  },
  {
    slug: "step-6",
    number: 6,
    title: "Create new data from the add button",
    goal: "Build the create flow after the read flow is already working.",
    explanation:
      "Now students can see existing data, so the next step is to add new data. In this step, students create a form, send a POST request, validate the data in the backend, insert it into SQLite, and then reload the list. This gives students a complete understanding of how the create flow works from the UI to the database.",
    tasks: [
      "Create the add form or add area.",
      "Send data with method POST.",
      "Read the request body in the backend.",
      "Validate the data before saving.",
      "Reload the list after creating a new row."
    ],
    frontendDescription:
      "Students should notice that form handling has several small steps. First, control the input values with useState. Second, stop the browser refresh with event.preventDefault(). Third, send JSON with fetch. Fourth, clear the form and load the newest data again. This is the same idea they will use later in their own Todo page.",
    backendDescription:
      "The backend should receive the JSON body, clean the values, validate them, and then insert them. This is also a good place to explain optional chaining and trim. Optional chaining helps avoid errors when a value is missing, and trim helps reject text that is only spaces.",
    frontendPoints: [
      "Create controlled inputs with useState.",
      "Use event.preventDefault() in the submit function.",
      "Send JSON with fetch and JSON.stringify().",
      "Reload the list after saving."
    ],
    backendPoints: [
      "Use await request.json().",
      "Use ?. and trim() for safer input handling.",
      "Return 400 when required values are missing.",
      "Insert the new row and return it as JSON."
    ],
    frontendCode: booksCreateFrontendCode,
    backendCode: booksCreateRouteCode,
    checkpoints: [
      "I can send form data from React to the backend.",
      "I can explain why JSON.stringify is needed.",
      "I understand why the backend should validate data before saving."
    ]
  },
  {
    slug: "step-7",
    number: 7,
    title: "Finish with edit and delete",
    goal: "Complete the application by adding the last two actions and reviewing the full flow from scratch.",
    explanation:
      "The final step is to complete the application. The view area already shows rows, and the create flow already adds new data. Now students add the Edit and Delete buttons beside each row. Edit should update an existing row, and Delete should remove it. After that, students should look back over the entire building order: first create the About page, then create the Todo page structure, then split it into components, then prepare the database, then read data, then create new data, and finally add edit and delete.",
    tasks: [
      "Add Edit and Delete buttons beside each row.",
      "Create PUT and DELETE route handlers.",
      "Send the selected id to the backend.",
      "Reload the list after editing.",
      "Reload the list after deleting.",
      "Review the whole build order from step 1 to step 7."
    ],
    frontendDescription:
      "The frontend now becomes a complete user interface. When Edit is clicked, the frontend sends a PUT request with the id. When Delete is clicked, the frontend sends a DELETE request with the id. After each action, the list should be loaded again so the screen matches the real database state.",
    backendDescription:
      "The backend needs two final route handlers. PUT updates a row by id, and DELETE removes a row by id. Both routes should first check whether the row exists. This is a good chance to teach students that backend code should be careful and should not assume the record always exists.",
    frontendPoints: [
      "Put action buttons beside each row.",
      "Use the id in the API URL.",
      "Reload the list after each change.",
      "Check that the screen always matches the database."
    ],
    backendPoints: [
      "Convert params.id to Number.",
      "Check whether the row exists first.",
      "Use PUT to update and DELETE to remove.",
      "Return JSON responses for both actions."
    ],
    frontendCode: booksEditDeleteFrontendCode + "\n\n" + finalFlowCode,
    backendCode: booksUpdateDeleteRouteCode,
    checkpoints: [
      "I can explain the full build order of the application.",
      "I can add edit and delete actions to a working page.",
      "I understand how the frontend, API routes, helper functions, and SQLite work together."
    ]
  }
];

export function getStepBySlug(slug) {
  return steps.find((step) => step.slug === slug);
}
