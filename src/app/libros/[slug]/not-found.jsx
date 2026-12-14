// se muestra cuando la pagina /libros/[slug] llama a notFound()
// es decir cuando el slug no corresponde a ningun libro

import Link from "next/link";

export default function LibroNoEncontrado() {
  return (
    <section className="space-y-2 rounded-lg border border-gray-200 bg-white p-6">
      <h1 className="text-2xl font-bold">Ese libro no existe</h1>
      <Link href="/libros" className="text-blue-700 underline">
        Ver todos los libros
      </Link>
    </section>
  );
}
