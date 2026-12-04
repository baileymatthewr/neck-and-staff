/**
 * The site's sections, grouped by how they relate. The header menus and the home page both
 * read from this, so they always list the same pages in the same order.
 */
export interface SitePage {
  href: string;
  label: string;
  /** One line for the header menu. */
  short: string;
  /** A sentence or two for the home page card. Pages without one aren't shown as cards. */
  text?: string;
  /** Sub-pages, shown indented in the menu. */
  sub?: { href: string; label: string }[];
}

export interface SiteSection {
  id: string;
  label: string;
  /** Shown under the section heading on the home page. */
  intro: string;
  pages: SitePage[];
}

export const SITE_SECTIONS: SiteSection[] = [
  {
    id: "tools",
    label: "Tools",
    intro: "Make and export chord diagrams.",
    pages: [
      {
        href: "/chord-box",
        label: "Chord Box Maker",
        short: "Diagrams from the neck, the staff or a chord name",
        text: "Build chord diagrams by clicking the neck, typing a shape, writing notes on the grand staff or typing a chord name, then download them as images.",
      },
    ],
  },
  {
    id: "harmony",
    label: "Chords & Scales",
    intro: "How chords are built from scales, and where they sit on the neck.",
    pages: [
      {
        href: "/triads",
        label: "Triads & Inversions",
        short: "Every key's seven triads, close and open",
        text: "The seven triads of any major or minor key, in root position and both inversions, as close and open triads.",
      },
      {
        href: "/barry-harris",
        label: "Barry Harris Diminished",
        short: "Sixth- and seventh-diminished scales as grips",
        text: "Pick a key and see Barry Harris's sixth- and seventh-diminished scales harmonised as playable grips across the whole neck.",
        sub: [
          { href: "/barry-harris", label: "The scale" },
          { href: "/barry-harris/scale-grips", label: "Scale grips" },
          { href: "/barry-harris/inverted-grips", label: "Inverted grips" },
        ],
      },
    ],
  },
  {
    id: "exercises",
    label: "Exercises",
    intro: "Ideas from other instruments, practised on guitar.",
    pages: [
      {
        href: "/piano-exercises",
        label: "Piano Exercises for Guitar",
        short: "Keyboard voice leading on the fretboard",
        text: "Keyboard voice-leading exercises on the fretboard, starting with I–IV–V as tight triads that barely move.",
        sub: [{ href: "/piano-exercises/one-four-five", label: "I – IV – V on strings 4-3-2" }],
      },
    ],
  },
  {
    id: "science",
    label: "Science & History",
    intro: "Why strings sound the way they do, and where the guitar came from.",
    pages: [
      {
        href: "/harmonic-series",
        label: "The Harmonic Series",
        short: "One string, many notes: nodes like a jump rope",
        text: "Watch one string swing in loops like a jump rope, see where its still points fall on the neck, and learn to find every harmonic yourself.",
      },
      {
        href: "/history",
        label: "History of the Guitar",
        short: "Les Paul, Leo Fender and the acoustic builders",
      },
    ],
  },
];

/** Is `path` this page (or one of its sub-pages)? The home page only matches itself. */
export function isActive(href: string, path: string): boolean {
  const base = href.split("#")[0];
  if (base === "/") return false;
  return path === base || path.startsWith(`${base}/`);
}
