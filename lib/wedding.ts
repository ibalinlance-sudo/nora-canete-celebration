import { DEFAULT_ORDER } from "./sections";
import { GALLERY } from "./gallery";
import type { CustomFont, FontRole, Sizes } from "./theme";
// ─────────────────────────────────────────────────────────────
//  ALL INVITATION CONTENT LIVES HERE — edit this file per client.
//  Anything saved from the dashboard (Google Sheet) wins over these defaults.
// ─────────────────────────────────────────────────────────────

export const defaultWedding = {
  // The celebrant. This template began as a wedding site, so the name fields keep their original keys:
  // groom = the celebrant's first name, groomFull = her full name, bride = "" (no second name).
  // Use hostNames(w) for "who is celebrating" wherever a name is shown.
  groom: "Nora",
  bride: "",
  groomFull: "Nora Cañete",
  brideFull: "",
  monogram: ["N", "C"] as [string, string],
  // the celebration's lines (Bridgerton Elegance theme)
  occasion: "80th Birthday Celebration", // shown with the name: "Nora Cañete’s 80th Birthday"
  occasionShort: "80th Birthday",
  heading: "A Most Splendid Celebration",
  closing: "With love, we await your company.",
  // the cameo emblem: a shape-only image used as a CSS mask, so it takes the theme colour (antique gold)
  // ("" = typeset initials; components/Monogram.tsx). Source: public/monogram/monogram.png
  monogramImage: "/monogram/monogram.webp",
  // the celebrant's script name lettering, also used as a mask and gilded ("" = typeset name). Source: public/monogram/celebrant_name.png
  nameImage: "/monogram/celebrant_name.webp",
  nameImageLight: "",
  // the occasion's calligraphy ("80th Birthday"), a mask tinted dusty purple ("" = typeset). Source: public/monogram/Elegant 80th Birthday Calligraphy.png
  occasionImage: "/monogram/80th-birthday.webp",
  hashtag: "", // a hashtag for the celebration ("" hides it)

  // ISO date with Philippine timezone offset (+08:00): the celebration starts at 4:00 PM and ends at 9:00 PM.
  dateISO: "2027-01-16T16:00:00+08:00",
  dateLabel: "January 16, 2027",
  endISO: "2027-01-16T21:00:00+08:00",

  meta: {
    title: "Nora Cañete’s 80th Birthday · January 16, 2027 · A Most Splendid Celebration",
    description: "You are cordially invited to a most splendid celebration of Nora Cañete’s 80th birthday on Saturday, January 16, 2027, 4:00 PM – 9:00 PM at The Seves Hotel and Resort, Guis-Guis, Sariaya, Quezon. Open your invitation and kindly RSVP.",
    // link preview shown in Messenger, Viber, WhatsApp, iMessage… (a card in the site's colours)
    // public/og/nora-80th-preview.jpg (a copy of public/og/linkpreview-1200.jpg), 1200 × 630 JPEG — the size Messenger,
    // Viber and WhatsApp load most reliably. Changed the picture? Give the new file a new name too: Messenger keeps old
    // previews cached per image URL.
    image: "/og/nora-80th-preview.jpg",
    imageWidth: 1200, // the real size of the picture above, sent with the preview so apps can lay it out before loading it
    imageHeight: 630,
  },

  // Background music (starts when the guest opens the envelope, then loops): "Ordinary" (Alex Warren), violin cover
  // by Violin Valenti — public/audio. Can be replaced in the dashboard (Music). "" = no music.
  music: "/audio/Ordinary%20(Alex%20Warren)%20Violin%20Cover%20by%20Violin%20Valenti.mp3",

  ceremony: {
    label: "The Celebration",
    name: "The Seves Hotel and Resort",
    address: "Guis-Guis, Sariaya, Quezon",
    time: "4:00 PM – 9:00 PM",
    image: "ceremony",
    images: ["/images/details/venue-1.webp", "/images/details/venue-2.webp", "/images/details/venue-3.webp", "/images/details/venue-4.webp"] as string[],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=The+Seves+Hotel+and+Resort+Guis-Guis+Sariaya+Quezon",
    website: "https://www.thesevesresort.com/",
  },
  // a second venue (not used: the whole celebration is at one place; "" hides it)
  reception: {
    label: "Dinner",
    name: "",
    address: "",
    time: "",
    image: "reception",
    images: [] as string[],
    mapUrl: "",
    website: "",
  },

  // Save the Date film (YouTube). Paste any YouTube link in the dashboard ("" hides the section).
  video: {
    url: "",
    thumbnail: "",
    eyebrow: "A little film for you",
    title: "Save the Date",
  },

  // "Her Story": a timeline of chapters (switched off by default: Page Layout). Starting words for the family to make their own.
  loveStory: {
    eyebrow: "Eight wonderful decades",
    title: "A Life Well Loved",
    intro: "Eighty years of grace, laughter and love — and a family that grew around her.",
    chapters: [
      { when: "The early years", title: "Where It All Began", text: "A childhood full of wonder, and the beginnings of the warmth everyone who knows her has come to treasure.", image: "" },
      { when: "Love & family", title: "A Home Full of Love", text: "The family she built and the home she filled with kindness, good food and open doors.", image: "" },
      { when: "January 16, 2027", title: "Eighty & Splendid", text: "Today we gather, surrounded by everyone she loves, to celebrate eight wonderful decades of life and love.", image: "" },
    ] as StoryChapter[],
  },

  // Order of events (edit in the dashboard → Ceremony & Reception). Empty = not shown.
  // Times are left blank until they are confirmed; a programme without times is shown as a simple sequence.
  schedule: [
    { time: "", label: "Arrival of Guests", place: "The Seves Hotel and Resort" },
    { time: "", label: "Welcome & Afternoon Tea" },
    { time: "", label: "Program & Tributes" },
    { time: "", label: "Dinner" },
    { time: "", label: "Birthday Toast & Cake" },
    { time: "", label: "Dancing & Celebration" },
  ] as { time: string; label: string; place?: string; note?: string; icon?: string }[],

  // Where to Stay: recommended hotels for out-of-town guests (the section hides itself when the list is empty)
  accommodation: {
    eyebrow: "For Our Out-of-Town Guests",
    title: "Where to Stay",
    intro: "Travelling from afar to celebrate with us? We are so grateful, and we want you to rest well.",
    note: "Rooms may fill up around the celebration, so we suggest booking early.",
    hotels: [] as Hotel[],
  },

  // "Explore": sights near the ceremony and reception, for guests staying a day or two.
  explore: {
    eyebrow: "While You’re in Town",
    title: "Explore",
    intro: "Staying a little longer? Here are a few places we love nearby.",
    spots: [] as Spot[],
  },

  // Colour motif: soft Regency pastels
  motif: [
    { name: "Lavender", hex: "#B9A0D0" },
    { name: "Blush Pink", hex: "#E8B6B5" },
    { name: "Sage Green", hex: "#879477" },
    { name: "Champagne", hex: "#F5EBDD" },
    { name: "Muted Mauve", hex: "#A77D99" },
  ],

  dressCode: {
    subtitle: "Bridgerton Elegance", // the theme, under the title; "" = none
    guideImage: "/images/details/attire-guide.webp", // attire illustration (public/images/details/Pastel Bridgerton-Inspired Ensemble.png); "" = none
    showGuide: true,
    kind: "Semi-Formal", // the dress code, above the color circles; "" = none
    showMotif: true, // the color circles
    intro: "Think Bridgerton elegance. Dress in beautiful pastel shades and romantic, refined ensembles.", // "" = none
    // the framed note under the description ("" title and text = none)
    reminderTitle: "A Gentle Reminder",
    reminder: "Please leave black attire behind.",
    showGroups: true, // the dress groups (tap to open); none are set yet
    groups: [] as DressGroup[],
  },

  // Personal letter shown when the link has ?to=<slug> (slug = full name, lowercased, dashes).
  // See /invites for every guest's personal link. The Entourage section is built from the invites
  // (role → group) and shows only Approved people.
  letter: {
    lines: [
      "Yes, you read that right!",
      "As we prepare to celebrate Nora’s 80th birthday, we keep thinking about the people who have loved her, stood by her family and filled her years with joy — the ones she wants closest when we raise our glasses.",
      "You are one of them.",
    ],
    // a short paragraph for each kind of role, shown just before the question ({nickname} works here too)
    notes: {
      sponsors: "Our celebration would not be complete without you by her side.",
      honor: "You have been there through so many chapters of her story. There is no one we would rather have beside her on this day.",
      squad: "You have filled her life with laughter, support and so many memories. Our celebration would not be complete without you.",
      little: "We have a very special job for you at the celebration, and we can’t wait to see you there!",
      special: "You hold a special place in her heart, and we would be honored to have you play a part in the celebration.",
    },
    signoff: "With love,",
    // message the dashboard pre-fills when you share someone's link. {nickname} {name} {role} {couple} {link}
    shareMessage:
      "Hi {nickname}! 💌\n\nYou are cordially invited to {couple}’s 80th birthday. Open your personal invitation here:\n{link}",
  },
  // Roles you add in the dashboard (Personal Invites → Roles), each with its own heading in the Entourage.
  // For the 80th: the 8 Candles and the 8 Roses (each invite's Role in the sheet: "one of our 8 Candles" / "one of our 8 Roses").
  customRoles: [
    { label: "8 Candles", ask: "one of our 8 Candles" },
    { label: "8 Roses", ask: "one of our 8 Roses" },
  ] as CustomRole[],
  // the line under "The Entourage" heading: the two families' surnames ("" = none)
  entourageFamilies: "",
  // The approved Entourage comes from the "Invites" tab of the Google Sheet (lib/content.ts). Empty here:
  // the section stays hidden until someone with a role is Approved.
  // the 8 Candles and 8 Roses (also in the sheet's Invites tab, which takes over whenever it has names)
  invites: [
    { name: "Dra. Angela F. Acedera", nickname: "", role: "one of our 8 Candles", status: "approved" },
    { name: "Aileen F. Carpio", nickname: "", role: "one of our 8 Candles", status: "approved" },
    { name: "Abigail F. Manas", nickname: "", role: "one of our 8 Candles", status: "approved" },
    { name: "Angeli Grace F. Acedera", nickname: "", role: "one of our 8 Candles", status: "approved" },
    { name: "Thelma M. Silvestre", nickname: "", role: "one of our 8 Candles", status: "approved" },
    { name: "Minabelle Manas", nickname: "", role: "one of our 8 Candles", status: "approved" },
    { name: "Dr. Christine R. Florentino", nickname: "", role: "one of our 8 Candles", status: "approved" },
    { name: "Marieta G. Lantican", nickname: "", role: "one of our 8 Candles", status: "approved" },
    { name: "Capt. Andrew C. Florentino", nickname: "", role: "one of our 8 Roses", status: "approved" },
    { name: "Adrian C. Florentino", nickname: "", role: "one of our 8 Roses", status: "approved" },
    { name: "Dr. Alexander C. Florentino", nickname: "", role: "one of our 8 Roses", status: "approved" },
    { name: "Arnold F. Acedera", nickname: "", role: "one of our 8 Roses", status: "approved" },
    { name: "Anton F. Acedera", nickname: "", role: "one of our 8 Roses", status: "approved" },
    { name: "Vito F. Manas", nickname: "", role: "one of our 8 Roses", status: "approved" },
    { name: "Clodualdo Paul Manas", nickname: "", role: "one of our 8 Roses", status: "approved" },
    { name: "Andrew Reizo D. Florentino", nickname: "", role: "one of our 8 Roses", status: "approved" },
  ] as Invite[],
  // Shown under the Entourage, each person with their part (not personal invites: some also have a role above).
  crew: [] as CrewGroup[],

  invitation:
    "An afternoon of elegance, laughter, and cherished memories awaits. We would be delighted by your presence as we celebrate eight wonderful decades of life and love.",

  rsvp: {
    deadline: "", // e.g. "January 6, 2027" ("" = no reply-by date is shown)
    // "A note on guests"
    message:
      "Kindly confirm your attendance through this website. We would be delighted to save a seat for you.",
    maxGuests: 1,
    // "input": guests type their own name. "search": guests find their name in the guest list below
    // (encoded in the dashboard) and confirm pax, phone number and message. The list never reaches the browser.
    mode: "input" as RsvpMode,
    guestList: [] as GuestEntry[],
    // wishes wall below the RSVP: guests' messages, newest first
    showWishes: true,
    hiddenWishes: [] as string[], // submittedAt of messages hidden from the dashboard
  },

  // Reception seating, set in the dashboard (RSVP Responses). Guests look themselves up at /table
  // (the QR code at the venue door). Keyed by the guest's name, slugified, so a re-sent RSVP keeps its table.
  seating: {
    tables: {} as Record<string, string>,
    note: "Our ushers will be happy to help you find your seat.",
  },

  // The FAQs / reminders section: short titled notes. Add, edit and reorder them in the dashboard (Reminders).
  reminders: {
    title: "Gentle Reminders",
    intro: "A few notes to help everyone enjoy the celebration.",
    photos: [] as string[],
    items: [
      { title: "RSVP", text: "Kindly confirm your attendance through this website so we can save a seat for you." },
      { title: "Dress Code", text: "Semi-formal. Think Bridgerton elegance: beautiful pastel shades and romantic, refined ensembles. Please leave black attire behind." },
      { title: "Time", text: "The celebration begins at 4:00 PM and ends at 9:00 PM. We kindly ask guests to arrive on time." },
      { title: "Venue", text: "The Seves Hotel and Resort, Guis-Guis, Sariaya, Quezon." },
    ] as { title: string; text: string }[],
  },

  thanks: {
    title: ["Thank You,", "from the bottom of our hearts."],
    body:
      "Thank you for celebrating this beautiful milestone with us. Your presence, your love and the memories we share mean more than words can say, and are truly the greatest gifts she could ask for.",
  },

  gifts: {
    intro:
      "Your presence at the celebration is already the greatest gift. However, should you wish to give something more, a monetary gift would be lovingly appreciated.",
    // accountNumber may be masked ("****7060"): it is then shown as is, without a "Copy number" button
    accounts: [] as { bank: string; accountName: string; accountNumber: string; qr: string }[], // the section hides itself until an account is added
  },

  // Playlist: a few favourite songs (YouTube links). The section hides itself until a valid link is added.
  playlist: {
    intro: "A few of her favourite songs. Press play — the background music will wait for you.",
    songs: [] as { title: string; artist: string; url: string }[],
  },

  // Snap & Share: page QR, share buttons and guest photo uploads (saved privately to a "Guest Photos" Drive folder).
  // albumUrl (optional): a shared album link (Google Photos / Drive) shown as "Open the shared album".
  snap: {
    eyebrow: "Snap & Share",
    title: "Capture the Moments",
    intro: "Scan to open the invitation, share it with family and friends, and send us the photos you take at the celebration.",
    albumUrl: "",
    scan: true, // QR code + "Save QR"
    share: true, // share buttons, copy link, hashtag
    uploads: true, // guests send their photos
  },

  // "Shared Moments": photos guests sent from Snap & Share, shown on the site (dashboard → Snap & Share).
  moments: {
    enabled: true, // false = never on the site
    approval: false, // true = only photos marked "Show" appear; false = every upload appears unless marked "Hide"
    eyebrow: "From our guests",
    title: "Shared Moments",
    intro: "The celebration through your eyes — thank you for every photo you sent us.",
    count: "{n} photos shared", // the little badge under the intro ({n} = number of photos; empty = hidden)
    byLabel: "Shared by", // above the guest's name on each print (empty = just the name)
    cta: "Share your photos", // button under the wall, to Snap & Share's upload (empty = no button)
  },

  // Page layout: order of the sections between the hero and the footer, and which are switched off.
  // It reads like a printed invitation: the formal invitation first, then the date, the venue, the dress code…
  layout: {
    order: ["letter", "invitation", "savedate", "venues", "dresscode", "story", "entourage", "video", "playlist", "stay", "explore",
      "gallery", "snap", "moments", "rsvp", "wishes", "reminders", "gifts", "thanks"].filter((k) => (DEFAULT_ORDER as string[]).includes(k)) as string[],
    // photo-led sections (and the life story, until it is written) start switched off (dashboard → Page Layout)
    hidden: ["stay", "explore", "story"] as string[],
    // sections left out on personal invite links (?to=…). RSVP by default: their Yes/No on the letter is their reply.
    inviteHidden: ["rsvp"] as string[],
  },

  // Fonts & colours (dashboard → Fonts & Colors). Empty = the original design. See lib/theme.ts.
  theme: {
    fonts: { display: "", body: "", script: "" } as Partial<Record<FontRole, string>>,
    customFonts: [] as CustomFont[],
    colors: {} as Record<string, string>,
    sizes: {} as Sizes, // text sizes per part of the site, in % (Fonts & Colors → Text sizes)
  },

  // Opening screen (the cover guests see first). Dashboard → Opening. Names, date and venue come from the other tabs.
  opening: {
    eyebrow: "You are cordially invited",
    hint: "Tap the seal to open",
    invited: "to",
    to: "A Most Splendid Celebration",
    showTime: true,
    showVenue: true,
    cardNote: "",
    showReception: false,
    cardClosing: "With love, we await your company.",
    showHashtag: true,
    button: "Open Invitation",
    countdown: true,
    countText: "to go", // "12 days to go"
    todayText: "Today is the day",
    // (envelope design only — not used by the minimalist cover)
    captions: Array.from({ length: 12 }, () => "") as string[],
    bouquet: "",
    bouquetSide: "left" as "left" | "right",
    liner: "",
    seal: "/monogram/seal.webp", // the rose wax seal with ribbon on the envelope (public/monogram/seal.png); "" = a plain drawn seal
    dust: false,
    colors: {} as Record<string, string>,
  },

  // Every photo on the site. The minimalist design is typographic: photos only appear in sections switched on
  // in the dashboard (gallery, love story…). Dashboard uploads become /api/photo/<driveId>.
  // m = portrait crop for phones, d = landscape crop for desktop (either may be missing).
  photos: {
    slots: {
      hero: {}, savedate: {}, ceremony: {}, reception: {}, stay: {}, dresscode: {}, entourage: {}, rsvp: {}, thanks: {},
      card: {}, envLeft: {}, envRight: {}, envCenter: {},
    } as Record<PhotoSlotKey, PhotoSlot>,
    savedateSlides: [] as string[],
    gallery: GALLERY as string[], // lib/gallery.ts
    heroSlides: [] as { m?: string; d?: string }[],
    collage: [] as string[],
  },
};

export type PhotoSlot = { m?: string; d?: string };
/** A recommended place to stay (Where to Stay section). credit/creditUrl: photo attribution, shown on the card. */
export type Hotel = { name: string; address: string; mapUrl: string; note?: string; images: string[]; credit?: string; creditUrl?: string; hidden?: boolean };
/** A place worth visiting near the venues (Explore section). credit/creditUrl: photo attribution, shown on the card. */
export type Spot = { name: string; kind?: string; distance?: string; address?: string; note?: string; images: string[]; mapUrl?: string; credit?: string; creditUrl?: string; hidden?: boolean };
/** One dropdown in the Dress Code section (Principal Sponsors, Guests, …). */
export type DressGroup = { title: string; gentlemen: string; ladies: string; colors: string[]; note?: string; image?: string; hidden?: boolean };
export type StoryChapter = { when: string; title: string; text: string; image: string; side?: "auto" | "left" | "right" };
/** Which side a chapter's photo sits on: alternating, unless the chapter sets it. */
export const photoSide = (c: StoryChapter, i: number): "left" | "right" =>
  c.side === "left" || c.side === "right" ? c.side : i % 2 ? "right" : "left";
export type RsvpMode = "input" | "search";
/** A name the couple encoded for the RSVP search, with the number of seats reserved for them. */
export type GuestEntry = { name: string; pax: number };
export type InviteStatus = "pending" | "approved" | "declined";
export type CustomRole = { label: string; ask: string };
/** People listed under the Entourage with their part (singers, musicians, coordinators). */
export type CrewGroup = { title: string; people: { name: string; part?: string }[] };
export type Invite = { name: string; nickname: string; role: string; status?: InviteStatus; respondedAt?: string };
export const photoSlotInfo = {
  hero: "Hero (top of the page)",
  savedate: "Save the Date background",
  ceremony: "Ceremony venue",
  reception: "Reception venue",
  stay: "Where to Stay banner",
  dresscode: "Dress Code banner",
  entourage: "Entourage banner",
  rsvp: "RSVP background",
  thanks: "Thank You background",
  card: "Invitation card (inside the envelope)",
  envLeft: "Envelope photo — left of the card",
  envRight: "Envelope photo — right of the card",
  envCenter: "Envelope photo — center, in front",
} as const;
export type PhotoSlotKey = keyof typeof photoSlotInfo;

export type Wedding = typeof defaultWedding;

/** Who is celebrating, as shown on the site: "Nora Cañete" (or "A & B" when a second name is set). */
export const hostNames = (w: { groom: string; bride: string; groomFull?: string }) =>
  w.bride.trim() ? `${w.groom} & ${w.bride}` : (w.groomFull || w.groom).trim();

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function findInvite(w: Wedding, slug: string | null) {
  if (!slug) return undefined;
  return w.invites.find((i) => slugify(i.name) === slugify(slug));
}

/** Content for the browser: the RSVP guest list stays on the server (guests search it through /api/rsvp). */
export const forClient = <T extends Wedding>(w: T): T => ({ ...w, rsvp: { ...w.rsvp, guestList: [] } });

// Saved content wins; objects merge key by key so fields added later still get their defaults.
export function mergeContent<T>(base: T, saved: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(saved) ? saved : base) as T;
  if (base && typeof base === "object") {
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
      out[k] = k in out ? mergeContent(out[k], v) : v;
    }
    return out as T;
  }
  return (saved === undefined || saved === null ? base : saved) as T;
}
