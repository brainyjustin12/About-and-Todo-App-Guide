import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">About and Todo App Guide</div>
        <nav className="nav">
          <Link href="/">Home</Link>
          <Link href="/steps/step-1">Steps</Link>
          <Link href="/example">Example</Link>
        </nav>
      </div>
    </header>
  );
}
