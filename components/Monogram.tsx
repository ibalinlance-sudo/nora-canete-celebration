"use client";
import { useWedding } from "./WeddingProvider";

// The cameo emblem (wedding.monogramImage, a shape-only PNG used as a CSS mask, so it takes the surrounding colour),
// else the initials typeset (N | C).
export default function Monogram({ className = "" }: { className?: string }) {
  const wedding = useWedding();
  const [a, b] = wedding.monogram;
  if (wedding.monogramImage) {
    const mask = `url("${wedding.monogramImage}")`;
    return <span className={`monogram ${className}`} role="img" aria-label="Cameo emblem" style={{ WebkitMaskImage: mask, maskImage: mask }} />;
  }
  return (
    <span className={`monogram monogram-type ${className}`} role="img" aria-label={`${a} and ${b}`}>
      <span aria-hidden>{a}</span><i aria-hidden /><span aria-hidden>{b}</span>
    </span>
  );
}
