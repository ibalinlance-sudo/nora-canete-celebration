"use client";
import { useState } from "react";
import { useWedding } from "./WeddingProvider";
import { IconChevron, Divider } from "./Icons";
import Corners from "./Corners";

// Bold the attire and the theme ("Semi formal / Formal", "Bridgerton elegance") so they stand out.
function highlightAttire(text: string) {
  return text.split(/(semi[\s-]?formal\s*\/\s*formal|bridgerton elegance)/gi).map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="attire-hl">{part}</strong> : part
  );
}

// light swatches (e.g. champagne) take dark lettering; the rest take ivory
function isLight(hex: string) {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex.trim());
  if (!m) return false;
  const [r, g, b] = m.slice(1).map((h) => parseInt(h, 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 160;
}

export default function DressCode() {
  const wedding = useWedding();
  const [open, setOpen] = useState<number | null>(null); // every group starts closed; tap one to open it
  const dc = wedding.dressCode;
  const groups = dc.showGroups === false ? [] : dc.groups.filter((g) => !g.hidden);
  const showMotif = dc.showMotif !== false && wedding.motif.length > 0;

  return (
    <section id="dress-code" className="section dress bg-mist">
      <Corners at={["tl", "tr", "bl", "br"]} size="lg" still />
      <div className="container">
        <header className="sec-head reveal">
          <p className="label">Dress Code</p>
          <h2 className="title dress-title">{dc.kind || <>What to <em>Wear</em></>}</h2>
          <Divider />
          {dc.subtitle && <p className="dress-sub"><span className="label">Theme</span>{dc.subtitle}</p>}
        </header>
        {dc.showGuide !== false && dc.guideImage && (
          <figure className="dress-guide reveal reveal-zoom d1">
            <img src={dc.guideImage} alt="Guest attire guide" width={1200} height={800} loading="lazy" decoding="async" />
          </figure>
        )}
        <div className="narrow">
          {showMotif && (<>
            <p className="label silks-cap reveal">The Palette</p>
            <ul className="silks reveal d1" aria-label="Colour palette">
              {wedding.motif.map((c, i) => (
                <li key={c.hex + c.name} className={`silk ${isLight(c.hex) ? "silk-light" : ""}`} style={{ ["--c" as string]: c.hex, ["--i" as string]: i }}>
                  <span className="silk-name">{c.name}</span>
                </li>
              ))}
            </ul>
          </>)}
          {dc.intro && <p className="dress-note reveal">{highlightAttire(dc.intro)}</p>}
          {(dc.reminderTitle || dc.reminder) && (
            <aside className="dress-reminder reveal reveal-zoom d1">
              {dc.reminderTitle && <p className="dress-reminder-title">{dc.reminderTitle}</p>}
              {dc.reminder && <p className="dress-reminder-text">{dc.reminder}</p>}
            </aside>
          )}
          {groups.length > 0 && (
            <div className="acc reveal d1">
              {groups.map((g, i) => {
                const isOpen = open === i;
                return (
                  <div key={g.title + i} className={`acc-item ${isOpen ? "open" : ""}`}>
                    <button className="acc-btn" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
                      <span className="acc-title">{g.title}</span>
                      <span className="acc-icon" aria-hidden><IconChevron /></span>
                    </button>
                    <div className="acc-panel" role="region" aria-hidden={!isOpen}>
                      <div>
                        <div className="acc-content">
                          {g.image && (
                            <img className="acc-img" src={g.image} alt={`${g.title} attire`} loading="lazy" decoding="async" />
                          )}
                          {(g.gentlemen || g.ladies) && (
                            <div className="attire">
                              {g.gentlemen && <div className="attire-col"><h4>Gentlemen</h4><p>{highlightAttire(g.gentlemen)}</p></div>}
                              {g.gentlemen && g.ladies && <span className="attire-sep" aria-hidden />}
                              {g.ladies && <div className="attire-col"><h4>Ladies</h4><p>{highlightAttire(g.ladies)}</p></div>}
                            </div>
                          )}
                          {g.colors.length > 0 && (
                            <div className="swatches">
                              <small>Palette</small>
                              <span className="swatch-row">
                                {g.colors.map((c, k) => <span key={c + k} className="swatch" style={{ background: c }} title={c} />)}
                              </span>
                            </div>
                          )}
                          {g.note && <p className="acc-note">{g.note}</p>}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
