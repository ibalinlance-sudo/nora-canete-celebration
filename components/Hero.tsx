"use client";
// The hero: the invitation's title page, set like the printed card — the gold cameo, "You are cordially invited to
// a most splendid celebration of", the celebrant's gilded script name and "80th Birthday", then the date, time and venue
// under a gold rule, a compact countdown and the RSVP link, with small floral corners.
import { useEffect, useState } from "react";
import { useWedding, useHiddenSections } from "./WeddingProvider";
import { weddingDate, weekdayOf } from "@/lib/date";
import { Divider } from "./Icons";
import { hostNames } from "@/lib/wedding";
import Corners from "./Corners";
import { Butterflies } from "./Butterflies";
import Monogram from "./Monogram";
import CoupleName, { Occasion } from "./CoupleName";

function diff(target: Date) {
  const ms = Math.max(0, target.getTime() - Date.now());
  const s = Math.floor(ms / 1000);
  return { done: ms === 0, units: { Days: Math.floor(s / 86400), Hours: Math.floor((s % 86400) / 3600), Minutes: Math.floor((s % 3600) / 60), Seconds: s % 60 } };
}

export default function Hero() {
  const wedding = useWedding();
  const [t, setT] = useState<ReturnType<typeof diff> | null>(null);
  const [play, setPlay] = useState(false);
  const rsvpOn = !useHiddenSections().includes("rsvp");
  const { ceremony, reception } = wedding;

  useEffect(() => {
    const target = weddingDate(wedding);
    setT(diff(target));
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [wedding]);

  // the entrance starts as the cover dissolves ("wedding:reveal"), or at once when there is no cover (?view links)
  useEffect(() => {
    const check = () => !document.body.classList.contains("locked") && (setPlay(true), true);
    let mo: MutationObserver | undefined;
    const t0 = setTimeout(() => {
      if (check()) return;
      mo = new MutationObserver(() => { if (check()) mo?.disconnect(); });
      mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }, 50);
    const reveal = () => setPlay(true);
    window.addEventListener("wedding:reveal", reveal);
    return () => { clearTimeout(t0); mo?.disconnect(); window.removeEventListener("wedding:reveal", reveal); };
  }, []);

  const units = Object.entries(t?.units ?? { Days: 0, Hours: 0, Minutes: 0, Seconds: 0 });
  const venues = [ceremony.name, reception.name].map((v) => v.trim()).filter((v, i, a) => v && a.indexOf(v) === i);

  return (
    <section id="home" className="hero bg-leaf" data-play={play}>
      <Corners at={["tl", "tr"]} size="sm" drift={0.03} />
      <Corners at={["bl", "br"]} size="sm" drift={0.02} />
      <Butterflies seed={1} arrive spots={[[8, 30], [90, 22], [84, 70]]} />

      <div className="hero-inner">
        <span className="hero-cameo" aria-hidden><Monogram /></span>
        <p className="label hero-eyebrow">{wedding.opening?.eyebrow || "You are cordially invited"}</p>
        <p className="hero-to"><span>to</span></p>
        {wedding.heading && <p className="hero-heading">{wedding.heading}</p>}
        <p className="hero-of">of</p>
        <h1 className="hero-names hero-names-art">
          <CoupleName className="hero-name-img"><span className="hero-name">{hostNames(wedding)}&rsquo;s</span></CoupleName>
          <Occasion className="hero-occasion" />
        </h1>
        <Divider className="hero-divider" />
        <p className="label hero-weekday">{weekdayOf(wedding)}</p>
        <p className="hero-date">{wedding.dateLabel}</p>
        {ceremony.time && <p className="hero-time">{ceremony.time}</p>}
        {venues.length > 0 && <p className="hero-venue">{venues.join(" · ")}</p>}
        {ceremony.address && <p className="label hero-place">{ceremony.address}</p>}

        {t?.done ? (
          <p className="hero-today">Today, we celebrate!</p>
        ) : (
          <div className="hero-count">
            <div className="countdown" role="timer" aria-label="Countdown to the celebration">
              {units.map(([label, n]) => (
                <div key={label} className="unit">
                  <span className="num" suppressHydrationWarning>{t ? String(n).padStart(2, "0") : "--"}</span>
                  <span className="lbl">{label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {rsvpOn && <a className="btn btn-solid hero-btn" href="#rsvp">Kindly RSVP</a>}
      </div>

      <a className="hero-scroll" href="#main-start" aria-label="Scroll down">
        <span className="hero-scroll-text">Scroll</span>
        <svg className="hero-scroll-chev" viewBox="0 0 24 14" aria-hidden><path d="M2 2l10 10L22 2" /></svg>
      </a>
    </section>
  );
}
