// next.config.js (o next.config.ts)

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  
  images: {
    remotePatterns: [
      // 1. Permite las imágenes de placeholder
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      // 2. Permite las imágenes estáticas servidas por tu backend NestJS (en el puerto 3002)
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3002',
        pathname: '/**', 
      },
      // 🌟 SOLUCIÓN: Añadir el dominio de imágenes de TMDB
      {
        protocol: 'https',
        hostname: 'image.tmdb.org',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;