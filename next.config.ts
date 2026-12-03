import type { NextConfig } from "next";

// En GitHub Pages el sitio vive en https://aveliz12.github.io/portafolio-app/,
// así que todas las rutas llevan ese prefijo. En local no hace falta.
const basePath = process.env.GITHUB_PAGES === "true" ? "/portafolio-app" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
