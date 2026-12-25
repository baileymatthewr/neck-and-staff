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
        href: "/caged",
        label: "The CAGED System",
        short: "Five shapes, the pivots between them, and 4ths",
        text: "Play one chord in five places by pivoting from the C shape to A, G, E and D, then go up in 4ths without leaving four frets.",
      },
      {
        href: "/barry-harris",
        label: "Barry Harris Diminished",
        short: "Sixth- and seventh-diminished scales as grips",
        text: "Play Barry Harris's sixth- and seventh-diminished scales as single notes and 3rds, then as grips up the neck, and borrow from the chord's brothers and sisters.",
        sub: [
          { href: "/barry-harris", label: "The scale" },
          { href: "/barry-harris/single-notes-and-3rds", label: "Single notes and 3rds" },
          { href: "/barry-harris/scale-grips", label: "Scale grips" },
          { href: "/barry-harris/inverted-grips", label: "Inverted grips" },
          { href: "/barry-harris/brothers-and-sisters", label: "Brothers and sisters" },
        ],
      },
    ],
  },
  {
    id: "exercises",
    label: "Exercises",
    intro: "Ways to practise: ideas from other instruments, and ways into a tune.",
    pages: [
      {
        href: "/piano-exercises",
        label: "Piano Exercises for Guitar",
        short: "Lines, 3rds to 10ths, and voice leading",
        text: "Keyboard exercises on the fretboard, easiest first: single-note lines, then 3rds through 10ths, then I–IV–V as tight triads that barely move.",
        sub: [
          { href: "/piano-exercises/single-notes", label: "Single-note lines" },
          { href: "/piano-exercises/intervals", label: "3rds to 10ths" },
          { href: "/piano-exercises/one-four-five", label: "I – IV – V on strings 4-3-2" },
        ],
      },
      {
        href: "/know-the-song",
        label: "Really Knowing the Song",
        short: "Kurt Rosenwinkel's two voices under the melody",
        text: "Play a standard's melody with the same two chord tones under it all the way through, the way Kurt Rosenwinkel suggests, and find the rootless voicings that leave the bassist free.",
      },
      {
        href: "/upper-structures",
        label: "Upper Structures",
        short: "Triads over a shell grip, and as slash chords",
        text: "Keep a chord's 3rd and 7th, put a plain triad on top, and hear 9ths, 13ths and altered notes appear. Then play the same triads as slash chords.",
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
        href: "/physics",
        label: "Physics of the Instrument",
        short: "Six kinds of guitar: reach, feel, top and volume",
        text: "Classical, steel-string, archtop, Selmer-Maccaferri, semi-hollow and solid-body guitars compared: how high you can reach, how easy they are to play and adjust, what the top does, and how loud each is on its own.",
      },
      {
        href: "/history",
        label: "History of the Guitar",
        short: "Les Paul, Leo Fender and the acoustic builders",
        text: "How Les Paul and Leo Fender built electric guitars at the same time, while luthiers in Spain, Russia, Brazil and the US kept improving the acoustic.",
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

/**
 * The lessons in reading order, for the Previous / Next links at the foot of each page:
 * every section except Tools, top to bottom, with sub-pages right after their parent.
 */
export function readingOrder(): { href: string; label: string }[] {
  const out: { href: string; label: string }[] = [];
  for (const section of SITE_SECTIONS) {
    if (section.id === "tools") continue;
    for (const page of section.pages) {
      out.push({ href: page.href, label: page.label });
      for (const s of page.sub ?? []) {
        if (s.href !== page.href) out.push({ href: s.href, label: `${page.label}: ${s.label}` });
      }
    }
  }
  return out;
}

/** The pages either side of `pathname` in reading order (null at either end, or off the list). */
export function neighbours(pathname: string) {
  const order = readingOrder();
  const i = order.findIndex((p) => p.href === pathname);
  if (i < 0) return { prev: null, next: null };
  return { prev: order[i - 1] ?? null, next: order[i + 1] ?? null };
}
