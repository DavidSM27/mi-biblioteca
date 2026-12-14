// ruta dinamica: /libros/el-principito, /libros/1994...
import { notFound } from "next/navigation";
import { buscarLibro } from "@/lib/libros";

export default async function LibroPage({ params }) {
  const { slug } = await params;
  const libro = buscarLibro(slug);

  if (!libro) {
    notFound(); // muestra not-found.jsx
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">{libro.titulo}</h1>
      <p>
        {libro.autor} . {libro.anio}
      </p>
    </div>
  );
}
