import { NextResponse } from "next/server";
import { libros } from "@/lib/libros";

export async function GET() {
  return NextResponse.json(libros);
}
