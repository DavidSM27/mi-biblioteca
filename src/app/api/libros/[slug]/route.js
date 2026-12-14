// route handler con parametro dinamico
import { NextResponse } from "next/server";
import { obtenerLibroPorSlug } from "@/lib/libros";

// Get /api/libros/el-principito
// 200 si el libro existe
// 404 si no existe
export async function GET(request, { params }) {
  const { slug } = await params;
  const libro = await obtenerLibroPorSlug(slug);

  if (!libro) {
    return NextResponse.json({ error: "Libro no encontrado" }, { status: 404 });
  }

  return NextResponse.json(libro);
}
