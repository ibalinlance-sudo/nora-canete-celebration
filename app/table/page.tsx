import type { Metadata } from "next";
import FindTable from "@/components/FindTable";
import { WeddingProvider } from "@/components/WeddingProvider";
import { getContent } from "@/lib/content";
import { forClient, hostNames } from "@/lib/wedding";
import "./table.css";

// The page behind the QR code at the reception door: guests type their name and see their table.
export async function generateMetadata(): Promise<Metadata> {
  const w = await getContent();
  return {
    title: `Find your table · ${hostNames(w)}’s ${w.occasionShort}`,
    description: `Welcome to ${hostNames(w)}’s ${w.occasion}! Type your name to find your table.`,
    robots: { index: false, follow: false },
    alternates: { canonical: "/table" },
    openGraph: { title: `Find your table · ${hostNames(w)}’s ${w.occasionShort}`, url: "/table" },
  };
}

export default async function TablePage() {
  return (
    <WeddingProvider value={forClient(await getContent())}>
      <FindTable />
    </WeddingProvider>
  );
}
