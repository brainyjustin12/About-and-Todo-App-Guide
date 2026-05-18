import BookManager from "@/components/BookManager";

export const metadata = {
  title: "Example CRUD"
};

export default function ExamplePage() {
  return (
    <div>
      <section className="hero">
        <span className="badge">Practice CRUD</span>
        <h1>Books Example</h1>
        <p>This page uses the same CRUD pattern explained in the step pages, but with books instead of the todo tasks.</p>
      </section>

      <h2 className="section-title">Working CRUD example</h2>
      <BookManager />
    </div>
  );
}
