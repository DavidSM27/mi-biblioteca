import Link from "next/link";
import { libros } from "@/lib/libros";

export default function LibrosPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Todos los libros ({libros.length})</h1>

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {libros.map((libro) => (
          <li key={libro.slug}>
            <Link
              href={`/libros/${libro.slug}`}
              className="block rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md"
            >
              <h2 className="font-semibold">{libro.titulo}</h2>
              <p className="text-sm text-gray-600">
                {libro.autor} · {libro.anio}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
