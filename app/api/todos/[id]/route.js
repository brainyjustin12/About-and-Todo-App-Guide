import { deleteTodo, getTodoById, updateTodo } from "@/lib/db";

export async function GET(_request, { params }) {
  const todo = getTodoById(Number(params.id));

  if (!todo) {
    return Response.json({ message: "Task not found." }, { status: 404 });
  }

  return Response.json(todo);
}

export async function PUT(request, { params }) {
  const id = Number(params.id);
  const body = await request.json();
  const title = body.title?.trim();
  const detail = body.detail?.trim() || "";

  if (!title) {
    return Response.json({ message: "Title is required." }, { status: 400 });
  }

  const existingTodo = getTodoById(id);

  if (!existingTodo) {
    return Response.json({ message: "Task not found." }, { status: 404 });
  }

  const updatedTodo = updateTodo(id, title, detail);
  return Response.json(updatedTodo);
}

export async function DELETE(_request, { params }) {
  const id = Number(params.id);
  const existingTodo = getTodoById(id);

  if (!existingTodo) {
    return Response.json({ message: "Task not found." }, { status: 404 });
  }

  deleteTodo(id);
  return Response.json({ message: "Task deleted successfully." });
}
