/**
 * Piano exercises as lines and intervals. A pianist's five-finger position becomes a four-fret
 * position here: one finger per fret, two octaves of a major scale without moving the hand.
 * Intervals are played in that position one note at a time, then both together up two strings.
 */
import { type Fingering, STANDARD_TUNING } from "./music.ts";
import { type StaffNote, type Accidental, spelledNote } from "./staff.ts";
import { keyPcNames, keyScale } from "./triads.ts";

/** One scale note at one place on the neck. */
export interface LineNote {
  string: number;
  fret: number;
  midi: number;
  name: string;
  /** Scale steps above the lowest tonic (0 = tonic, 7 = an octave up). */
  step: number;
  /** 0 = open string, otherwise 1–4. */
  finger: number;
}

const MAJOR = [0, 2, 4, 5, 7, 9, 11];
const semisAt = (step: number) => MAJOR[step % 7] + 12 * Math.floor(step / 7);

/** Highest step the position reaches: a 2nd above two octaves. */
export const TOP_STEP = 15;

/**
 * The major scale from the tonic on the low E string, all inside four frets: the tonic is under
 * the 2nd finger, so the hand covers one fret below it and two above.
 */
export function positionScale(key: string): { from: number; to: number; notes: LineNote[] } {
  const names = keyPcNames(key, "major");
  const tonicPc = keyScale(key, "major")[0].pc;
  const tonic = (tonicPc - STANDARD_TUNING[0] + 144) % 12 || 12; // frets 1–12
  const from = tonic - 1;
  const to = tonic + 2;
  const notes = Array.from({ length: TOP_STEP + 1 }, (_, step) => {
    const midi = STANDARD_TUNING[0] + tonic + semisAt(step);
    const string = STANDARD_TUNING.findIndex((open) => midi - open >= from && midi - open <= to);
    const fret = midi - STANDARD_TUNING[string];
    // With the tonic at fret 1 the hand is in open position: finger 1 at fret 1.
    return { string, fret, midi, name: names[midi % 12], step, finger: from === 0 ? fret : fret - from + 1 };
  });
  return { from, to, notes };
}

export interface LinePattern {
  id: string;
  label: string;
  /** Where it comes from, or what it trains. */
  about: string;
  /** Scale steps in playing order, going up and coming down. */
  up: number[];
  down: number[];
}

const range = (a: number, b: number) => Array.from({ length: Math.abs(b - a) + 1 }, (_, i) => (a < b ? a + i : a - i));

/** Single-note lines, easiest first. */
export const LINE_PATTERNS: LinePattern[] = [
  {
    id: "five",
    label: "1. Five notes",
    about: "The first thing most pianists learn: five neighbouring notes, one finger each. Here they cross two strings. Play every note at the same volume and let each one last until the next begins.",
    up: range(0, 4),
    down: range(4, 0),
  },
  {
    id: "scale",
    label: "2. One-octave scale",
    about: "A pianist has to pass the thumb under to get past five notes. You cross to the next string instead. Listen for a bump each time you change strings, and smooth it out.",
    up: range(0, 7),
    down: range(7, 0),
  },
  {
    id: "two",
    label: "3. Two-octave scale",
    about: "The same scale across all six strings. Your hand stays where it is the whole way.",
    up: range(0, 14),
    down: range(14, 0),
  },
  {
    id: "fours",
    label: "4. Groups of four",
    about: "Four notes up the scale, then start again from the next note. Accent the first of each four. The accent keeps moving to a different finger, which is what makes it useful.",
    up: [...range(0, 4).flatMap((k) => range(k, k + 3)), 7],
    down: [...range(7, 3).flatMap((k) => range(k, k - 3)), 0],
  },
  {
    id: "hanon",
    label: "5. Hanon’s first exercise",
    about: "The opening pattern of Hanon’s The Virtuoso Pianist (1873): skip a note, climb, and come back, then repeat it one note higher. On guitar it changes strings in the middle of the pattern, so start slowly.",
    up: [...range(0, 6).flatMap((k) => [k, k + 2, k + 3, k + 4, k + 5, k + 4, k + 3, k + 2]), 7],
    down: [...range(12, 5).flatMap((t) => [t, t - 2, t - 3, t - 4, t - 5, t - 4, t - 3, t - 2]), 0],
  },
  {
    id: "arp",
    label: "6. Two-octave arpeggio",
    about: "Only the root, 3rd and 5th of the key. The gaps between notes are wider now, which gets you ready for 3rds and larger intervals.",
    up: [0, 2, 4, 7, 9, 11, 14],
    down: [14, 11, 9, 7, 4, 2, 0],
  },
];

export type IntervalId = "3" | "4" | "5" | "6" | "7" | "10";

export interface IntervalInfo {
  label: string;
  /** Scale steps between the two notes. */
  steps: number;
  /** How many strings apart the two notes are when played together. */
  gap: number;
  /** Names for the smaller and larger size, in semitones. */
  sizes: Record<number, string>;
  about: string;
}

export const INTERVALS: Record<IntervalId, IntervalInfo> = {
  "3": {
    label: "3rds",
    steps: 2,
    gap: 1,
    sizes: { 3: "minor 3rd", 4: "major 3rd" },
    about: "The usual place to start with two notes at once, on piano and guitar. They sit on neighbouring strings and there are only two shapes, major and minor.",
  },
  "4": {
    label: "4ths",
    steps: 3,
    gap: 1,
    sizes: { 5: "perfect 4th", 6: "augmented 4th" },
    about: "Easier on guitar than on piano, because most neighbouring strings are tuned a 4th apart. One finger can often cover both notes. Watch for the one augmented 4th in the key.",
  },
  "5": {
    label: "5ths",
    steps: 4,
    gap: 1,
    sizes: { 6: "diminished 5th", 7: "perfect 5th" },
    about: "The power-chord shape. Six of the seven are perfect and one is diminished. Two voices moving in parallel 5ths sound hollow, which classical teachers avoid and rock guitarists rely on.",
  },
  "6": {
    label: "6ths",
    steps: 5,
    gap: 2,
    sizes: { 8: "minor 6th", 9: "major 6th" },
    about: "A 3rd turned upside down, so it is just as sweet but more open. There is a string between the two notes. Mute it, or pluck with a pick and a finger.",
  },
  "7": {
    label: "7ths",
    steps: 6,
    gap: 2,
    sizes: { 10: "minor 7th", 11: "major 7th" },
    about: "The first really dissonant one here. A 7th wants to move: try letting the top note fall one scale step, so each 7th settles into a 6th.",
  },
  "10": {
    label: "10ths",
    steps: 9,
    gap: 3,
    sizes: { 15: "minor 10th", 16: "major 10th" },
    about: "A 3rd with an octave added. Many pianists can’t reach one, but on guitar it is a small shape with two strings in between. Pluck the two notes with your thumb and a finger.",
  },
};

/** The interval up the scale in one position, a note at a time: 1–3, 2–4, 3–5… */
export function brokenSteps(id: IntervalId): number[] {
  const { steps } = INTERVALS[id];
  const last = Math.min(7, TOP_STEP - steps);
  return range(0, last).flatMap((k) => [k, k + steps]);
}

export interface Dyad {
  frets: Fingering;
  low: LineNote;
  high: LineNote;
  /** "minor 3rd", "perfect 5th"… */
  size: string;
}

/** Low strings an interval can start from (0 = low E). */
export function lowStrings(id: IntervalId): number[] {
  return range(0, 5 - INTERVALS[id].gap);
}

const HIGHEST_FRET = 17;

/**
 * Both notes together, eight in a row up two strings. Starts from the tonic when an octave above
 * it still fits on the neck, and otherwise from the lowest scale note that works.
 */
export function dyadsUp(key: string, id: IntervalId, low: number): Dyad[] {
  const { steps, gap, sizes } = INTERVALS[id];
  const high = low + gap;
  const names = keyPcNames(key, "major");
  const pcs = keyScale(key, "major").map((d) => d.pc);
  const all: Dyad[] = [];
  for (let fret = 0; fret <= HIGHEST_FRET; fret++) {
    const midi = STANDARD_TUNING[low] + fret;
    const degree = pcs.indexOf(midi % 12);
    if (degree < 0) continue;
    const top = midi + semisAt(degree + steps) - semisAt(degree);
    const topFret = top - STANDARD_TUNING[high];
    if (topFret < 0 || topFret > HIGHEST_FRET) continue;
    const frets: Fingering = [null, null, null, null, null, null];
    frets[low] = fret;
    frets[high] = topFret;
    all.push({
      frets,
      low: { string: low, fret, midi, name: names[midi % 12], step: degree, finger: 0 },
      high: { string: high, fret: topFret, midi: top, name: names[top % 12], step: degree + steps, finger: 0 },
      size: sizes[top - midi],
    });
  }
  const tonic = all.findIndex((d) => d.low.step === 0);
  const start = tonic >= 0 && tonic + 8 <= all.length ? tonic : 0;
  return all.slice(start, start + 8);
}

/** A line note for the staff, keeping its spelling. */
export function toStaff(nt: Pick<LineNote, "name" | "midi">): StaffNote {
  const acc = nt.name.slice(1) as Accidental;
  const shift = acc === "#" ? 1 : acc === "b" ? -1 : 0;
  return spelledNote(nt.name[0], acc, Math.floor((nt.midi - shift) / 12) - 1);
}
