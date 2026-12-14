// Página de inicio: ruta "/"
// Server Component: lee los libros directamente del array
import Link from "next/link";
import { libros } from "@/lib/libros";
import ContarLibros from "@/components/ContarLibros";

export default function Home() {
  return (
    <div className="space-y-6 rounded-lg bg-white p-6 shadow">
      <h1 className="text-3xl font-bold">Bienvenido a Mi biblioteca</h1>
      <ul className="space-y-2">
        {libros.map((libro) => (
          <li key={libro.slug}>
            <Link
              href={`/libros/${libro.slug}`}
              className="text-blue-700 hover:underline"
            >
              {libro.titulo}
            </Link>
          </li>
        ))}
      </ul>
      <ContarLibros />
    </div>
  );
}
