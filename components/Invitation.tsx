"use client";
import { useWedding } from "./WeddingProvider";
import Monogram from "./Monogram";
import CoupleName, { Occasion } from "./CoupleName";
import { Divider } from "./Icons";
import { hostNames } from "@/lib/wedding";

/** The invitation message, set like a personal note: the cameo, the celebrant's name over the occasion, then a
 *  greeting, the invitation message and the closing line. The date, time and venue live in the hero and Venues. */
export default function Invitation() {
  const wedding = useWedding();
  return (
    <section id="invitation" className="section invite bg-sage">
      <div className="invite-card reveal reveal-zoom">
        <Monogram className="invite-mono" />
        <p className="label invite-eyebrow">In honour of</p>
        <h2 className="invite-celebrant">
          <CoupleName className="invite-name-img"><span className="invite-name">{hostNames(wedding)}&rsquo;s</span></CoupleName>
          <Occasion className="invite-occasion" />
        </h2>
        <Divider className="invite-divider" />
        <p className="invite-greeting">Dear family &amp; friends,</p>
        <p className="invite-text">{wedding.invitation}</p>
        {wedding.closing && <p className="invite-closing">{wedding.closing}</p>}
      </div>
    </section>
  );
}
