// Página de inicio: ruta "/"
// Server Component (no hay interactividad, solo texto y un enlace).
import Link from "next/link";
import { libros } from "@/lib/libros";
import ContarLibros from "@/components/ContarLibros";

export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Libros</h1>
      <ul>
        {libros.map((libro) => (
          <li key={libro.slug}>
            <Link href={`/libros/${libro.slug}`} className="text-blue-700">
              {libro.titulo}
            </Link>
          </li>
        ))}
      </ul>
      <ContarLibros />
    </div>
  );
}
