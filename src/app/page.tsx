// Página de inicio: ruta "/"
// Server Component (no hay interactividad, solo texto y un enlace).
import Link from "next/link";

export default function Home() {
  return (
    <section className="space-y-4 py-8 text-center">
      <h1 className="text-3xl font-bold">Bienvenido a Mi Biblioteca</h1>
      <p className="text-gray-600">
        Consulta los libros del catálogo, entra en el detalle de cada uno y
        añade libros nuevos.
      </p>
      <Link
        href="/libros"
        className="inline-block rounded-lg bg-blue-700 px-4 py-2 text-white hover:bg-blue-800"
      >
        Ver los libros
      </Link>
    </section>
  );
}
