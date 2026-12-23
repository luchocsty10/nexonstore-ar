import type { NextConfig } from "next";

// Sitio estático: `npm run build` genera la carpeta `out`, lista para Netlify.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};
export default nextConfig;
