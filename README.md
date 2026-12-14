# 📚 Mi Biblioteca — Boss Final Next.js

Catálogo muy sencillo de libros hecho con **Next.js 16 (App Router)**, **JavaScript** y **Tailwind CSS**.

## Cómo ejecutarlo

```bash
npm install
npm run dev        # http://localhost:3000
npm run test:run   # tests con Vitest
```

## Qué hay

| Fichero | Qué hace |
|---------|----------|
| `src/lib/libros.js` | Los datos (un array de libros) y la función `buscarLibro(slug)` |
| `src/lib/libros.test.js` | Tests con Vitest de `buscarLibro`: libro que existe, que no existe, slug vacío y mayúsculas |
| `src/app/layout.jsx` | Layout raíz |
| `src/app/page.jsx` | `/`: lista de libros (Server Component) |
| `src/app/libros/[slug]/page.jsx` | `/libros/[slug]`: detalle de un libro (ruta dinámica). Si no existe, llama a `notFound()` |
| `src/app/not-found.jsx` | Página 404 |
| `src/app/error.jsx` | Página de error (`'use client'`) |
| `src/app/api/libros/route.js` | API: `GET /api/libros` devuelve los libros en JSON (200) |
| `src/components/ContarLibros.jsx` | Componente de cliente (`'use client'`, porque usa `useState` y `onClick`) que hace `fetch("/api/libros")` y muestra cuántos libros hay |

## Uso de IA

> ✏️ **BORRADOR: reescríbelo con tus palabras.**

Usé Claude como ayuda. Le pedí un proyecto muy sencillo, en JavaScript y usando solo lo que aparece en los apuntes. Después escribí el código a mano para entender cada línea.

Correcciones:

- `create-next-app` activó Cache Components por defecto y lo quité de `next.config.mjs`, como indican los apuntes.
- La primera versión era demasiado compleja y la simplifiqué.
