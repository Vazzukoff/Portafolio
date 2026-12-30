import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Página 100 % estática: `next build` escribe archivos HTML en out/ y no hace falta servidor.
  output: "export",
  images: { unoptimized: true },
  // Permite abrir `npm run dev` desde el celular en la misma red Wi-Fi.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "*.local"],
  turbopack: {
    root: __dirname,
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
