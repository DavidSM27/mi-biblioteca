"use client";

export default function Error({ reset }) {
  return (
    <div
      role="alert"
      className="space-y-2 rounded-lg border border-red-300 bg-red-50 p-4"
    >
      <h2 className="font-semibold text-red-700"> Algo ha fallado</h2>
      <p className="text-sm text-red-700">
        No se han podido cargar los libros. Intentalo de nuevo.{" "}
      </p>
      <button
        onClick={reset}
        className="rounded bg-blue-700 px-4 py-2 text-white"
      >
        Reintentar
      </button>
    </div>
  );
}
