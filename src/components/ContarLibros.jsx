"use client";

import { useState } from "react";

export default function ContarLibros() {
  const [total, setTotal] = useState(null);

  async function contar() {
    const respuesta = await fetch("/api/libros");
    const datos = await respuesta.json();
    setTotal(datos.length);
  }

  return (
    <div className="space-y-2">
      <button
        onClick={contar}
        className="cursor-pointer rounded-lg bg-blue-700 px-4 py-2 text-white hover:bg-blue-800"
      >
        Contar libros con la API
      </button>
      {total !== null && (
        <p className="font-medium text-green-700">
          Hay {total} libros en la biblioteca.
        </p>
      )}
    </div>
  );
}
