import "./globals.css";
import Header from "@/components/Header";

export const metadata = {
  title: "About and Todo App Guide",
  description: "Learn frontend and backend flow with Next.js and better-sqlite3"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="container">{children}</main>
        <div className="footer-space" />
      </body>
    </html>
  );
}
