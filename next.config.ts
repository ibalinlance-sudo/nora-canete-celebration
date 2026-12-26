import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a test build go to a separate folder (NEXT_DIST_DIR=.next-verify) without touching a running `next dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Let phones keep pictures, artwork and the song for a day instead of asking for them again on every visit.
  // A picture replaced under the same file name can therefore take up to a day to change for returning guests.
  async headers() {
    return ["images", "decoration", "monogram", "textures", "audio"].map((dir) => ({
      source: `/${dir}/:path*`,
      headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
    }));
  },
  // The dashboard's photo library lists these folders at runtime, so ship them with its server code.
  outputFileTracingIncludes: {
    "/dashboard": ["./public/images/portrait/*.webp", "./public/images/landscape/*.webp"],
  },
};

export default nextConfig;
