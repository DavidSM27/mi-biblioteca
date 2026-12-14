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
    <div>
      <button
        onClick={contar}
        className="rounded bg-blue-700 px-4 py-2 text-white"
      >
        Contar libros con la API
      </button>
      {total !== null && <p>Hay {total} libros en la biblioteca.</p>}
    </div>
  );
}
