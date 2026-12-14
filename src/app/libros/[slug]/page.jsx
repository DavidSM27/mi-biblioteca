// ruta dinamica: /libros/el-principito, /libros/1984...
import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarLibro } from "@/lib/libros";

export default async function LibroPage({ params }) {
  const { slug } = await params;
  const libro = buscarLibro(slug);

  if (!libro) {
    notFound(); // muestra not-found.jsx
  }

  return (
    <div className="space-y-4 rounded-lg bg-white p-6 shadow">
      <h1 className="text-3xl font-bold">{libro.titulo}</h1>
      <p className="text-gray-600">
        {libro.autor} · {libro.anio}
      </p>
      <Link
        href="/libros"
        className="inline-block text-blue-700 hover:underline"
      >
        ← Volver a la lista
      </Link>
    </div>
  );
}
