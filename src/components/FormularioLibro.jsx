"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FormularioLibro() {
  const router = useRouter();

  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [anio, setAnio] = useState("");
  const [resumen, setResumen] = useState("");

  const [error, setError] = useState("");
  const [exito, setExito] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviarLibro() {
    setError("");
    setExito("");
    setEnviando(true);

    try {
      const respuesta = await fetch("/api/libros", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ titulo, autor, anio: Number(anio), resumen }),
      });
      const datos = await respuesta.json();

      if (!respuesta.ok) {
        setError(datos.error);
        return;
      }

      setExito(`"${datos.titulo}" se ha añadido al catálogo`);
      setTitulo("");
      setAutor("");
      setAnio("");
      setResumen("");

      router.refresh();
    } catch (e) {
      console.error(e);
      setError("No se ha podido conectar con el servidor");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        enviarLibro();
      }}
      className="space-y-3 rounded-lg border-gray-200 bg-white p-4 shadow-sm"
    >
      <h2 className="text-xl font-semibold">Añadir libro</h2>

      <div>
        <label htmlFor="titulo" className="block text-sm font-medium">
          Titulo
        </label>
        <input
          id="titulo"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          className="w-full rounded border border-gray-300 px-2 py-1"
        />
      </div>

      <div>
        <label htmlFor="autor" className="block text-sm font-medium">
          Autor
        </label>
        <input
          id="autor"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
          className="w-full rounded border border-gray-300 px-2 py-1"
        />
      </div>

      <div>
        <label htmlFor="anio" className="block text-sm font-medium">
          Año
        </label>
        <input
          id="anio"
          type="number"
          value={anio}
          onChange={(e) => setAnio(e.target.value)}
          className="w-full rounded border border-gray-300 px-2 py-1"
        />
      </div>

      <div>
        <label htmlFor="resumen" className="block text-sm font-medium">
          Resumen
        </label>
        <textarea
          id="resumen"
          value={resumen}
          onChange={(e) => setResumen(e.target.value)}
          className="w-full rounded border border-gray-300 px-2 py-1"
        />
      </div>

      <button
        disabled={enviando}
        className="cursor-pointer rounded-lg bg-blue-700 px-4 py-2 text-white hover:bg-blue-800 disabled:opacity-50"
      >
        {enviando ? "Guardando..." : "Agregar libro"}
      </button>

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      {exito && (
        <p role="status" className="text-sm text-green-700">
          {exito}
        </p>
      )}
    </form>
  );
}
