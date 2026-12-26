"use client";
// The celebrant's photos drifting behind the envelope: three rows (four on phones), each moving the opposite way to the next.
// Keeps moving behind the opened card. On "View Invitation" the envelope leaves, the rows glide to a stop with the photos
// clear, then the photos drop away one by one like tiles, row by row from the bottom, uncovering the Home section behind them.
// Styles: "Photo marquee" in app/styles/envelope.css
// Photos: public/images/cover/<n>.webp, 520px tall (sm/<n>.webp: 360px tall, for phones). [n, width]: the width keeps each photo's place before it loads.
import { useEffect, useRef } from "react";

// the finale, in ms from "View Invitation" (Opening.tsx starts the hero and removes the cover on this clock)
const STOP = 1000; // the rows slow to a standstill
const SPREAD = 1700; // from the first photo letting go to the last
const FALL = 1000; // one photo's fall from the top row (lower rows have less far to go, so they take less)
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

/** One photo's fall: it lifts off the wall with a little hop, then gravity takes it. Blur and stretch follow its speed. */
function fall(drop: number, side: number, turn: number): Keyframe[] {
  const HOP = 0.26, STEPS = 8;
  const at = (y: number, z: number, tip: number, rot: number, stretch: number) =>
    `perspective(1100px) translateY(${y.toFixed(1)}px) scale(${z.toFixed(3)}) rotateX(${tip.toFixed(1)}deg) rotate(${(side * rot).toFixed(1)}deg) scaleY(${stretch.toFixed(3)})`;
  const shadow = (y: number, blur: number, a: number) => `0 0 0 1px var(--gold), 0 ${y}px ${blur}px rgba(52, 40, 52, ${a})`;
  return [
    { offset: 0, transform: at(0, 1, 0, 0, 1), filter: "blur(0px)", boxShadow: shadow(0, 0, 0), easing: "cubic-bezier(0.2, 0.7, 0.4, 1)" },
    ...Array.from({ length: STEPS + 1 }, (_, i) => {
      const t = i / STEPS; // speed grows evenly with time, distance with its square
      return {
        offset: HOP + (1 - HOP) * t,
        transform: at(-16 + (drop + 16) * t * t, 1.05 - 0.05 * t, -26 * t, -2 + (turn + 2) * t, 1 + 0.12 * t),
        filter: `blur(${(12 * t).toFixed(1)}px)`,
        boxShadow: shadow(18, 34, 0.32),
      };
    }),
  ];
}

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
      // the bottom row goes first, each row sweeping the opposite way to the one below it, so nothing falls onto a photo still in place
      const tiles = [...el.querySelectorAll(".cm-row")].reverse().flatMap((row, r) => {
        const seen = [...row.querySelectorAll<HTMLElement>(".cm-photo")]
          .map((tile) => ({ tile, box: tile.getBoundingClientRect(), side: r % 2 ? -1 : 1 }))
          .filter(({ box: b }) => b.right > 0 && b.left < W);
        return r % 2 ? seen.reverse() : seen;
      });
      el.classList.add("is-dropping");
      tiles.forEach(({ tile, box: b, side }, i) => {
        tile.style.zIndex = String(tiles.length - i); // in front of the neighbours still waiting
        const drop = H - b.top + b.width * 0.25 + 60;
        // the first few let go one at a time, then they come quicker and quicker
        const delay = SPREAD * (i / Math.max(1, tiles.length - 1)) ** 0.72;
        drops.push(tile.animate(fall(drop, side, 7 + Math.random() * 7), { duration: FALL * Math.max(0.72, Math.sqrt(Math.min(1, drop / H))), delay, fill: "forwards" }));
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
                  <span key={n} className="cm-photo">
                    {/* phones and tablets get the lighter copy; both layouts ask for the same file, so it downloads once */}
                    <picture>
                      <source media="(max-width: 899px)" srcSet={`/images/cover/sm/${n}.webp`} />
                      <img src={`/images/cover/${n}.webp`} width={w} height={520} alt="" decoding="async" draggable={false} />
                    </picture>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
