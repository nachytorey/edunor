/** @type {import('next').NextConfig} */

/** Carpetas de /public con fotos, videos y marca. Vercel las sirve sin caché en el navegador si no se le dice. */
const MEDIA = ["catalog", "publicidad", "palatine", "v2", "og", "brand", "images"]

const nextConfig = {
  turbopack: {
    root: import.meta.dirname,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  /* La v2 (portada blanca) vivió en /v2 mientras se comparaba con la anterior; desde el 27/11/2026 es "/".
     Solo las rutas de páginas: /v2/marcas y /v2/nosotros son fotos de /public y tienen que seguir sirviéndose. */
  async redirects() {
    return [
      { source: "/v2", destination: "/", permanent: true },
      { source: "/v2/modelos", destination: "/modelos", permanent: true },
      { source: "/v2/modelos/:slug", destination: "/modelos/:slug", permanent: true },
      { source: "/v2/:categoria(embarcaciones|polaris|generac)", destination: "/:categoria", permanent: true },
      /* Sitio viejo en PHP: Google y links compartidos todavía apuntan a /web-nuevo/home.php y demás páginas. */
      { source: "/web-nuevo/:path*", destination: "/", permanent: true },
      /* 03/12/2026: los cuatris pasaron a CUATRI/POLARIS/<modelo> en Drive y sus carpetas perdieron el "Polaris"
         del nombre (la marca ahora es la carpeta), así que cambió el slug. Los links viejos van a la ficha nueva. */
      {
        source: "/modelos/polaris-:slug(pro-r-2026|rzr-pro-r-ultimate|rzr-xp-1000-premium|sportsman-xp-1000-hunt-edition)",
        destination: "/modelos/:slug",
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        // Las fotos de /catalog se llaman 01.jpg, 02.jpg… y pueden cambiar con el mismo nombre al sincronizar Drive:
        // un día en el navegador y hasta un mes servidas como "viejas" mientras se revalidan por atrás.
        source: `/:dir(${MEDIA.join("|")})/:path*`,
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }],
      },
    ]
  },
}

export default nextConfig
