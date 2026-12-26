"use client";
// "A Life in Frames": two rows of framed prints gliding past each other, with a gold ribbon running between them.
// Tap a print to see the whole photo. The rows only move while the section is on screen, and rest under the pointer.
// Styles: "Gallery & lightbox" in app/styles/extras.css. Photos and captions: lib/gallery.ts
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useWedding } from "./WeddingProvider";
import { GALLERY, galleryPhoto, type GalleryPhoto } from "@/lib/gallery";
import { Butterfly } from "./Butterflies";
import { IconCopy } from "./Icons";
import { useToast, copyText } from "./useToast";

const RIBBON = ["Grace", "Laughter", "Love", "Family", "Kindness", "Joy", "Eighty Splendid Years"];
const PER_ROW = 8; // a row shorter than this repeats its photos, so it always fills the screen

type Print = GalleryPhoto & { i: number }; // i = place in the full list, for the lightbox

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
  const saved = wedding.photos.gallery;
  const photos = useMemo(() => (saved?.length ? saved : GALLERY).filter((s) => !isHidden(s)).map(galleryPhoto), [saved]);
  // dealt out in turn to the two rows; with only a few photos, both rows show them all
  const rows = useMemo(() => {
    const every: Print[] = photos.map((p, i) => ({ ...p, i }));
    const pair = every.length < PER_ROW ? [every, [...every].reverse()] : [every.filter((_, k) => k % 2 === 0), every.filter((_, k) => k % 2 === 1)];
    return pair.map((row) => (row.length ? Array.from({ length: Math.ceil(PER_ROW / row.length) }, () => row).flat() : row));
  }, [photos]);
  const stage = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!stage.current) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "500px 0px" });
    io.observe(stage.current);
    return () => io.disconnect();
  }, []);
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
    <section id="gallery" className="section gallery">
      <div className="container">
        <header className="gm-head reveal">
          <p className="eyebrow">Through the years</p>
          <span className="gm-fly"><Butterfly tone="gold" /></span>
          <h2 className="gm-title">A Life in Frames</h2>
          <p className="gm-script">eighty beautiful years</p>
          <p className="gm-intro">The faces, places and everyday joys that have filled eight wonderful decades.</p>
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
      </div>

      <div ref={stage} className={`gm-stage${near ? " is-near" : ""}${idx !== null ? " is-held" : ""}`}>
        <Row prints={rows[0]} near={near} onOpen={setIdx} />
        <div className="gm-ribbon" aria-hidden>
          <div className="gm-track">
            {[0, 1, 2, 3].map((c) => <span key={c} className="gm-words">{RIBBON.map((w) => <span key={w}>{w}</span>)}</span>)}
          </div>
        </div>
        <Row prints={rows[1]} near={near} onOpen={setIdx} back />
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
          <div className="lb-count">{photos[idx].caption && `${photos[idx].caption} · `}{idx + 1} / {photos.length}</div>
        </div>,
        document.body,
      )}
      {toast.node}
    </section>
  );
}

/** One moving row. The second copy only closes the loop, so it is hidden from screen readers and the Tab key. */
function Row({ prints, near, back, onOpen }: { prints: Print[]; near: boolean; back?: boolean; onOpen: (i: number) => void }) {
  return (
    <div className={`gm-row${back ? " is-back" : ""}`} onBlur={(e) => { e.currentTarget.scrollLeft = 0; }}
      onFocus={(e) => {
        const card = e.target; // reached with the Tab key: the row stops (see the styles), then the print is brought into view
        if (card.matches(":focus-visible")) requestAnimationFrame(() => card.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" }));
      }}>
      <div className="gm-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="gm-set" aria-hidden={copy > 0}>
            {prints.map((p, k) => (
              <button key={k} type="button" className="gm-card" tabIndex={copy ? -1 : undefined} onClick={() => onOpen(p.i)} aria-label={`Open photo: ${p.caption ?? p.i + 1}`}>
                <img src={p.thumb} width={520} height={520} alt="" loading={near ? "eager" : "lazy"} decoding="async" draggable={false} />
                <span className="gm-cap">{p.caption ?? "A Cherished Moment"}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
