"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { useWedding } from "./WeddingProvider";
import { GALLERY, galleryPhoto } from "@/lib/gallery";
import { IconCopy } from "./Icons";
import { useToast, copyText } from "./useToast";

const FIRST = 12; // photos shown before "See all"

// photos never shown in "A Life in Frames", even if they are in the gallery list
const HIDDEN = new Set([
  "/images/portrait/couples (4).webp",
  "/images/portrait/couples (15).webp",
  "/images/portrait/couples (60).webp",
]);
const isHidden = (src: string) => {
  try { return HIDDEN.has(decodeURI(src.split(/[?#]/)[0])); } catch { return HIDDEN.has(src); }
};

export default function Gallery() {
  const [idx, setIdx] = useState<number | null>(null);
  const wedding = useWedding();
  const [all, setAll] = useState(false);
  const saved = wedding.photos.gallery;
  const photos = useMemo(() => (saved?.length ? saved : GALLERY).filter((s) => !isHidden(s)).map(galleryPhoto), [saved]);
  // until "See all": a dozen spread evenly over the years, not just the oldest ones
  const shown = useMemo(() => {
    const every = photos.map((_, i) => i);
    if (all || photos.length <= FIRST) return every;
    return Array.from({ length: FIRST }, (_, k) => Math.round((k * (photos.length - 1)) / (FIRST - 1)));
  }, [all, photos]);
  const swipe = useRef<number | null>(null);
  const toast = useToast();
  const go = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (idx === null) return;
    document.body.classList.add("locked");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.classList.remove("locked"); };
  }, [idx, go]);

  return (
    <section id="gallery" className="section">
      <div className="container">
        <header className="sec-head reveal">
          <p className="eyebrow">Through the years</p>
          <h2 className="title">A Life in <em>Frames</em></h2>
          <div className="rule" />
        </header>
        {wedding.hashtag && (
          <div className="gal-tag reveal">
            <p className="gal-tag-hint">Help us capture! Please share your photos and videos with us using our official hashtag</p>
            <p className="gal-tag-name">
              {wedding.hashtag}
              <button type="button" className="gal-tag-copy" aria-label="Copy hashtag" title="Copy hashtag"
                onClick={async () => (await copyText(wedding.hashtag)) && toast.show("Hashtag copied")}>
                <IconCopy />
              </button>
            </p>
          </div>
        )}
        <div className="gallery-grid">
          {shown.map((i) => {
            const p = photos[i];
            return (
              <button key={p.src} type="button" className="g-item" style={{ "--r": p.w && p.h ? (p.w / p.h).toFixed(4) : 1 } as CSSProperties} onClick={() => setIdx(i)} aria-label={`Open photo ${i + 1}${p.year ? `, ${p.year}` : ""}`}>
                <img src={p.thumb} width={p.w} height={p.h} alt="" loading="lazy" decoding="async" />
                {p.year && <span className="g-year">{p.year}</span>}
              </button>
            );
          })}
        </div>
        {photos.length > FIRST && (
          <p className="g-more">
            <button type="button" className="btn" aria-expanded={all} onClick={() => {
              if (all) document.getElementById("gallery")?.scrollIntoView();
              setAll(!all);
            }}>{all ? "Show fewer" : `See all ${photos.length} photos`}</button>
          </p>
        )}
      </div>

      {/* on <body>, so the menu bar never covers the close button */}
      {idx !== null && createPortal(
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo" onClick={() => setIdx(null)}
          onTouchStart={(e) => { swipe.current = e.touches.length === 1 ? e.touches[0].clientX : null; }}
          onTouchEnd={(e) => {
            const dx = swipe.current === null ? 0 : e.changedTouches[0].clientX - swipe.current;
            swipe.current = null;
            if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
          }}>
          <img key={photos[idx].src} src={photos[idx].src} alt="" onClick={(e) => e.stopPropagation()} />
          <button className="lb-btn lb-close" aria-label="Close" onClick={() => setIdx(null)}>✕</button>
          <button className="lb-btn lb-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
          <button className="lb-btn lb-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
          <div className="lb-count">{photos[idx].year && `${photos[idx].year} · `}{idx + 1} / {photos.length}</div>
        </div>,
        document.body,
      )}
      {toast.node}
    </section>
  );
}
