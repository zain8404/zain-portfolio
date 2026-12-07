import type { NextConfig } from "next";

// Static export: `npm run build` creates an `out/` folder you can host anywhere
// (Vercel, Netlify, GitHub Pages, cPanel).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
