// Quitamos cacheComponents y partialPrefetching (apuntes U6, sección 3):
// en la asignatura trabajamos SIN Cache Components.
const nextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
