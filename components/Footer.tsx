"use client";
import { useHiddenSections, useWedding } from "./WeddingProvider";
import Monogram from "./Monogram";
import CoupleName, { Occasion } from "./CoupleName";
import { Divider } from "./Icons";
import { IconUp } from "./Icons";
import { menuSections } from "@/lib/sections";
import { hostNames } from "@/lib/wedding";

const SHORT: Record<string, string> = { "Date & Venue": "Venue", "Save the Date": "Save the Date" };

export default function Footer() {
  const wedding = useWedding();
  const year = new Date(wedding.dateISO).getFullYear();
  const hidden = useHiddenSections();
  const links = menuSections(wedding.layout?.order, hidden).map((s) => [SHORT[s.menu] ?? s.menu, s.anchor]);
  return (
    <footer id="footer" className="footer">
      <div className="footer-main">
        <Monogram className="footer-mono" />
        {/* the celebrant's gilded name lettering over the "80th Birthday" calligraphy (both artwork, as in the hero) */}
        <p className="footer-names-art">
          <CoupleName className="footer-name-img"><span className="footer-names">{hostNames(wedding)}&rsquo;s</span></CoupleName>
          <Occasion className="footer-occasion-art" />
        </p>
        <Divider className="footer-divider" />
        <p className="footer-date"><span>{wedding.dateLabel}</span><i aria-hidden /><span>{wedding.ceremony.name}</span></p>
        {wedding.hashtag && <p className="footer-hash">{wedding.hashtag}</p>}

        <nav className="footer-links" aria-label="Sections">
          {links.map(([l, id]) => <a key={id} href={`#${id}`}>{l}</a>)}
        </nav>

        <button className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <IconUp /><span>Back to top</span>
        </button>
      </div>

      <div className="footer-bottom">
        <p className="footer-thanks">{wedding.closing || "With love, we await your company."}</p>
        <p className="footer-love">
          <span>{hostNames(wedding)}</span>
          <i aria-hidden />
          <span>{year}</span>
        </p>
      </div>
    </footer>
  );
}
