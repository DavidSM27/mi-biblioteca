// test de buscarLibro con Vitetest

import { describe, it, expect } from "vitest";
import { buscarLibro } from "./libros.js";

describe("buscarLibro", () => {
  it("encuentra un libro que existe", () => {
    expect(buscarLibro("1984").autor).toBe("George Orwell");
  });

  it("devuelve undefined si el libro no existe", () => {
    expect(buscarLibro("no-existe")).toBeUndefined();
  });

  it("devuelve undefined si el slug esta vacio", () => {
    expect(buscarLibro("")).toBeUndefined();
  });

  it("distingue mayusculas y minusculas", () => {
    expect(buscarLibro("EL-PRINCIPITO")).toBeUndefined();
  });
});
