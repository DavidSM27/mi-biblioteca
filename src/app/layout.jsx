import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-gray-100 text-gray-900">
        <header className="bg-blue-700 text-white shadow">
          <nav className="mx-auto flex max-w-3xl items-center justify-between p-4">
            <Link href="/" className="text-xl font-bold">
              Mi biblioteca
            </Link>
            <Link href="/libros" className="hover:underline">
              Libros
            </Link>
          </nav>
        </header>
        <main className="mx-auto max-w-3xl p-6">{children}</main>
      </body>
    </html>
  );
}
