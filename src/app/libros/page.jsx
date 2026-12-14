// Pagina "/libros": la lista de todos los libros
// es un server coponent  y es async: pide los datos en el servidor con await
// no usa useEffect ni useState
import Link from "next/link";
import { obtenerLibros } from "@lib/libros";
import FormularioLibro from "@/components/FormularioLibro";

//forzamos el renderizado dinamico en cada peticion
// sin esto, next.js genera la lista una vez en el build y los libros
// nuevos que se creen con el formulario no aparecerian
export const dynamic = "force-dynamic";

export default async function LibrosPage() {
  const libros = await obtenerLibros();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Todos los libros ({libros.length})</h1>

      {libros.length === 0 && <p>Todavía no hay libros.</p>}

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

      {/* Componente de CLIENTE: el formulario necesita estado y eventos */}
      <FormularioLibro />
    </div>
  );
}
