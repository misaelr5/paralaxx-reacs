import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Fija la raíz del workspace a este proyecto: hay otro package-lock.json
  // en C:\Users\misael que confundía la inferencia de Next/Turbopack.
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
