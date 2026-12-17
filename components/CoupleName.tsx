"use client";
import type { ReactNode } from "react";
import { useWedding } from "./WeddingProvider";
import { hostNames } from "@/lib/wedding";

// The celebrant's name: her script lettering (wedding.nameImage, public/monogram/celebrant_name.png) used as a
// mask over an antique-gold gradient, so the black artwork reads as gilded lettering. Without artwork, the
// typeset fallback passed as children.
export default function CoupleName({ className = "", children }: { className?: string; children: ReactNode }) {
  const wedding = useWedding();
  if (!wedding.nameImage) return <>{children}</>;
  const mask = `url("${wedding.nameImage}")`;
  return (
    <span className={`couple-name ${className}`} role="img" aria-label={`${hostNames(wedding)}’s`}
      style={{ WebkitMaskImage: mask, maskImage: mask }} />
  );
}

/** The occasion in calligraphy: its lettering artwork (wedding.occasionImage) as a dusty-purple mask, else typeset with
 *  the ordinal raised, like the engraved card: "80th Birthday" → 80ᵗʰ Birthday. */
export function Occasion({ className = "" }: { className?: string }) {
  const wedding = useWedding();
  const text = wedding.occasionShort ?? "";
  if (wedding.occasionImage) {
    const mask = `url("${wedding.occasionImage}")`;
    return <span className={`occasion-art ${className}`} role="img" aria-label={text} style={{ WebkitMaskImage: mask, maskImage: mask }} />;
  }
  if (!text) return null;
  const m = /^(\d+)(st|nd|rd|th)\b\s*(.*)$/i.exec(text);
  return (
    <span className={className}>
      {m ? <><b>{m[1]}</b><sup>{m[2]}</sup> {m[3]}</> : text}
    </span>
  );
}
