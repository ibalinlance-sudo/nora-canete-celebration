import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { hostNames } from "@/lib/wedding";

// "Add to Home Screen": the celebrant's name and the gold cameo icon, in the site's ivory and dusty purple.
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const w = await getContent();
  const who = hostNames(w);
  return {
    name: `${who}’s ${w.occasionShort}`,
    short_name: who,
    description: w.meta.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fff9f0",
    theme_color: "#806080",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
