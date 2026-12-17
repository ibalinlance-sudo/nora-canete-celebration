import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Playfair_Display, Great_Vibes, Cinzel } from "next/font/google";
import { hostNames } from "@/lib/wedding";
import { getContent } from "@/lib/content";
import { shareMeta, siteUrl } from "@/lib/seo";
import { themeCss } from "@/lib/theme";
import "./globals.css";
import "./styles/sections.css";
import "./styles/rsvp.css";
import "./styles/extras.css";
import "./styles/envelope.css";
import "./styles/decor.css";
import "./styles/regency.css";

// Regency type: Playfair Display (high contrast) for headings, Cormorant Garamond for reading, Great Vibes for the
// calligraphy, Cinzel for the small spaced capitals.
const display = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-display" });
const body = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-body" });
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-script" });
const label = Cinzel({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-label" });

export async function generateMetadata(): Promise<Metadata> {
  const w = await getContent();
  const couple = hostNames(w);
  return {
    metadataBase: new URL(siteUrl),
    applicationName: `${couple}’s ${w.occasionShort}`,
    keywords: [...new Set([couple, `${couple} ${w.occasionShort}`, `${couple} birthday`, `${w.occasionShort} invitation`, "birthday invitation", "Bridgerton", "RSVP", w.dateLabel, w.ceremony.name, w.hashtag].filter(Boolean))],
    authors: [{ name: couple }],
    creator: couple,
    category: "celebration",
    appleWebApp: { capable: true, title: `${couple}’s ${w.occasionShort}`, statusBarStyle: "default" },
    formatDetection: { telephone: false, email: false, address: false },
    ...shareMeta(w),
  };
}

export const viewport: Viewport = { themeColor: "#fff9f0", colorScheme: "light", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // fonts & colours chosen in the dashboard (validated in lib/theme.ts)
  const theme = themeCss((await getContent()).theme);
  // the dashboard keeps the original fonts, whatever the site uses
  const css = theme && `${theme}html:root:has(.db){--font-display:${display.style.fontFamily};--font-body:${body.style.fontFamily};--font-script:${script.style.fontFamily}}`;
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${script.variable} ${label.variable}`}>
      {css && <head><style id="wedding-theme" dangerouslySetInnerHTML={{ __html: css }} /></head>}
      <body>{children}</body>
    </html>
  );
}
