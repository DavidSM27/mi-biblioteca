//datos de la app: array de libros
export const libros = [
  {
    slug: "el-principito",
    titulo: "El principito",
    autor: "Antoine de Saint-Exupéry",
    anio: 1943,
  },
  { slug: "1984", titulo: "1984", autor: "George Orwell", anio: 1949 },
  {
    slug: "don-quijote",
    titulo: "Don Quijote de la Mancha",
    autor: "Miguel de Cervantes",
    anio: 1605,
  },
];

//devuelve el libro con ese slug o undefined si no lo encuentra
export function buscarLibro(slug) {
  return libros.find((libro) => libro.slug === slug);
}
