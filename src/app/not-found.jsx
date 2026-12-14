import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-4 rounded-lg bg-white p-6 text-center shadow">
      <h1 className="text-2xl font-bold">No encontrado</h1>
      <Link href="/" className="text-blue-700 hover:underline">
        Volver al inicio
      </Link>
    </div>
  );
}
