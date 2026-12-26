// Regency floral corner pieces (public/decoration/top-left.png … bottom-right.png, served as corner-*.webp) for a section or a card.
// Each piece blooms in from its own corner as it scrolls into view (.reveal), drifts gently with the scroll
// (data-parallax, see ScrollFX) and sways a little. Always shown at its own proportions — never stretched or cropped.
// Styles: app/styles/decor.css ("Corners")
type Corner = "tl" | "tr" | "bl" | "br";

const SIZE: Record<Corner, [number, number]> = { tl: [1100, 909], tr: [1100, 1005], bl: [1100, 940], br: [1100, 1005] };

/** still: no bloom-in, sway or scroll drift — the corners simply sit in place. */
export default function Corners({ at, size = "md", drift = 0.05, still = false }: { at: Corner[]; size?: "sm" | "md" | "lg"; drift?: number; still?: boolean }) {
  return (
    <>
      {at.map((c) => (
        <span key={c} className={`corner corner-${c} corner-${size}${still ? " corner-still" : ""}`} data-parallax={still ? undefined : c[0] === "t" ? drift : -drift} aria-hidden>
          <span className="corner-sway">
            <img className={`corner-img${still ? "" : " reveal"}`} src={`/decoration/corner-${c}.webp`}
              srcSet={`/decoration/corner-${c}-sm.webp 560w, /decoration/corner-${c}.webp 1100w`} sizes="(max-width: 899px) 180px, 340px" alt="" width={SIZE[c][0]} height={SIZE[c][1]} loading="lazy" decoding="async" />
          </span>
        </span>
      ))}
    </>
  );
}
