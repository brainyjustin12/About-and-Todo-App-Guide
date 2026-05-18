import { addBook, getBooks } from "@/lib/db";

export async function GET() {
  const books = getBooks();
  return Response.json(books);
}

export async function POST(request) {
  const body = await request.json();
  const title = body.title?.trim();
  const author = body.author?.trim();

  if (!title || !author) {
    return Response.json({ message: "Title and author are required." }, { status: 400 });
  }

  const book = addBook(title, author);
  return Response.json(book, { status: 201 });
}
