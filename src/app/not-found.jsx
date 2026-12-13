// 404 GENERAL: se muestra cuando la URL no casa con ninguna ruta
// (por ejemplo /esto-no-existe). Apuntes U6, sección 4.
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="space-y-4 py-8 text-center">
      <h1 className="text-2xl font-bold">Página no encontrada</h1>
      <p className="text-gray-600">La página que buscas no existe.</p>
      <Link href="/" className="text-blue-700 underline">
        Volver al inicio
      </Link>
    </section>
  );
}
