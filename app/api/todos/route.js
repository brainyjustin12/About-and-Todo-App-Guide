import { addTodo, getTodos } from "@/lib/db";

export async function GET() {
  const todos = getTodos();
  return Response.json(todos);
}

export async function POST(request) {
  const body = await request.json();
  const title = body.title?.trim();
  const detail = body.detail?.trim() || "";

  if (!title) {
    return Response.json({ message: "Title is required." }, { status: 400 });
  }

  const todo = addTodo(title, detail);
  return Response.json(todo, { status: 201 });
}
