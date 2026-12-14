// layout anidado en la seccion /libros
// envuelve a /libros y a /libros/[slug]. Va dentro del layout raiz.
// al navegar entra la lista y un libro, este layout no se vuelve a montar
export default function LibrosLayout({ children }) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg bg-blue-100 px-4 py-2 text-sm text-blue-900">
        Estas en la seccion <strong>Libros</strong>
      </p>
      {children}
    </div>
  );
}
