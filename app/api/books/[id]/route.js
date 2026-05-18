import { deleteBook, getBookById, updateBook } from "@/lib/db";

export async function GET(_request, { params }) {
  const book = getBookById(Number(params.id));

  if (!book) {
    return Response.json({ message: "Book not found." }, { status: 404 });
  }

  return Response.json(book);
}

export async function PUT(request, { params }) {
  const id = Number(params.id);
  const body = await request.json();
  const title = body.title?.trim();
  const author = body.author?.trim();

  if (!title || !author) {
    return Response.json({ message: "Title and author are required." }, { status: 400 });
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
}
