"use client";
// The celebrant's photos drifting behind the envelope: three rows (four on phones), each moving the opposite way to the next.
// Keeps moving behind the opened card. On "View Invitation" the envelope leaves, the rows glide to a stop with the photos
// clear, then the photos drop away one by one like tiles, uncovering the Home section behind them.
// Styles: "Photo marquee" in app/styles/envelope.css
// Photos: public/images/cover/<n>.webp, 520px tall. [n, width]: the width keeps each photo's place before it loads.
import { useEffect, useRef } from "react";

// the finale, in ms from "View Invitation" (Opening.tsx starts the hero and removes the cover on this clock)
const STOP = 1000; // the rows slow to a standstill
const SPREAD = 1700; // from the first photo letting go to the last
const FALL = 950; // one photo's fall
export const DROP_AT = 1350; // the first photo lets go, after a moment to look at them
export const DROP_DONE = DROP_AT + SPREAD + FALL;

type Rows = [number, number][][];
const WIDE: Rows = [
  [[1, 693], [2, 390], [7, 924], [5, 347], [12, 693], [16, 408], [20, 390]],
  [[6, 693], [8, 390], [11, 924], [3, 406], [14, 546], [19, 390], [9, 246]],
  [[10, 693], [4, 346], [18, 808], [13, 621], [15, 390], [21, 390], [17, 428]],
];
// the same photos shared out over four rows
const PHONE: Rows = [
  [[1, 693], [2, 390], [7, 924], [5, 347], [12, 693]],
  [[6, 693], [8, 390], [16, 408], [11, 924], [19, 390]],
  [[10, 693], [3, 406], [20, 390], [18, 808], [9, 246]],
  [[13, 621], [15, 390], [4, 346], [14, 546], [21, 390], [17, 428]],
];
const COPIES = [0, 1, 2]; // repeated so the loop has no gap (phones only need two)

export default function CoverMarquee({ leaving }: { leaving: boolean }) {
  return (
    <>
      <Marquee rows={WIDE} leaving={leaving} className="cm-wide" />
      <Marquee rows={PHONE} leaving={leaving} className="cm-phone" />
    </>
  );
}

function Marquee({ rows, className, leaving }: { rows: Rows; className: string; leaving: boolean }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    // skipped for the layout that isn't showing, and for guests who prefer reduced motion (the cover just closes)
    if (!leaving || !el?.offsetWidth || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const slides = [...el.querySelectorAll(".cm-track")].flatMap((t) => t.getAnimations());
    const t0 = performance.now();
    let frame = requestAnimationFrame(function slow(now) {
      const k = Math.min(1, Math.max(0, (now - t0) / STOP));
      slides.forEach((a) => (k < 1 ? (a.playbackRate = (1 - k) ** 2) : a.pause()));
      if (k < 1) frame = requestAnimationFrame(slow);
    });
    const drops: Animation[] = [];
    const timer = setTimeout(() => {
      const W = window.innerWidth, H = window.innerHeight;
      const tiles = [...el.querySelectorAll(".cm-row")].flatMap((row, r) =>
        [...row.querySelectorAll<HTMLElement>(".cm-photo")]
          .map((tile) => ({ tile, box: tile.getBoundingClientRect(), order: Math.random() + (rows.length - 1 - r) * 0.3 }))
          .filter(({ box: b }) => b.right > 0 && b.left < W));
      tiles.sort((a, b) => a.order - b.order); // scattered, with the lower rows tending to go first
      el.classList.add("is-dropping");
      tiles.forEach(({ tile, box: b }, i) => {
        const side = i % 2 ? 1 : -1, turn = side * (12 + Math.random() * 14);
        // a happy little hop, then it tumbles past the bottom of the screen, blurring as it picks up speed
        drops.push(tile.animate([
          { transform: "none", filter: "blur(0px)", easing: "cubic-bezier(0.2, 0.8, 0.4, 1)" },
          { transform: `translateY(-18px) scale(1.05) rotate(${side * -3}deg)`, filter: "blur(0px)", offset: 0.28, easing: "cubic-bezier(0.5, 0, 0.9, 0.7)" },
          { transform: `translateY(${Math.round(H - b.top + b.width * 0.4 + 60)}px) scale(1) rotate(${turn.toFixed(1)}deg)`, filter: "blur(12px)" },
        ], { duration: FALL, delay: (i / Math.max(1, tiles.length - 1)) * SPREAD, fill: "forwards" }));
      });
    }, DROP_AT);
    return () => { cancelAnimationFrame(frame); clearTimeout(timer); drops.forEach((a) => a.cancel()); };
  }, [leaving, rows]);

  return (
    <div ref={box} className={`cover-marquee ${className}`} aria-hidden>
      {rows.map((row, r) => (
        <div key={r} className="cm-row">
          <div className="cm-track">
            {COPIES.map((c) => (
              <div key={c} className="cm-set">
                {row.map(([n, w]) => (
                  <span key={n} className="cm-photo"><img src={`/images/cover/${n}.webp`} width={w} height={520} alt="" decoding="async" fetchPriority="low" draggable={false} /></span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
