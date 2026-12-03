/**
 * The harmonic series on one guitar string.
 *
 * A string held still at both ends (nut and bridge) can only vibrate in whole numbers of loops,
 * like a jump rope. With n loops it sounds n times the open string's frequency: the n-th
 * harmonic. Between the loops are still points, the nodes, at 1/n, 2/n, … of the string's length.
 * Lightly touching the string at a node stops every pattern that would need to move there and
 * leaves the ones that already hold still there.
 */
import { LETTERS, type StaffNote, spelledNote } from "./staff.ts";
import { STANDARD_TUNING } from "./music.ts";

export const MAX_HARMONIC = 16;
/** Frets on the drawn neck; nodes past this lie over the body. */
export const NECK_FRETS = 24;

/** Interval of each harmonic above the open string, within the octave. */
interface IntervalInfo {
  /** Letter steps above the open note (0 = same letter). */
  steps: number;
  name: string;
}
const INTERVALS: Record<number, IntervalInfo> = {
  1: { steps: 0, name: "unison" },
  2: { steps: 0, name: "octave" },
  3: { steps: 4, name: "perfect 5th" },
  4: { steps: 0, name: "octave" },
  5: { steps: 2, name: "major 3rd" },
  6: { steps: 4, name: "perfect 5th" },
  7: { steps: 6, name: "minor 7th" },
  8: { steps: 0, name: "octave" },
  9: { steps: 1, name: "major 2nd" },
  10: { steps: 2, name: "major 3rd" },
  11: { steps: 3, name: "augmented 4th" },
  12: { steps: 4, name: "perfect 5th" },
  13: { steps: 5, name: "minor 6th" },
  14: { steps: 6, name: "minor 7th" },
  15: { steps: 6, name: "major 7th" },
  16: { steps: 0, name: "octave" },
};

const NATURAL_PC: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

/** Semitones of the n-th harmonic above the open string (not rounded). */
export function harmonicSemitones(n: number): number {
  return 12 * Math.log2(n);
}

/** Frequency in Hz of a MIDI note in A440 equal temperament. */
export function midiFrequency(midi: number): number {
  return 440 * 2 ** ((midi - 69) / 12);
}

/** Letter name of an open string, e.g. 40 → "E". Standard-tuning strings are all naturals. */
function openLetter(openMidi: number): string {
  const pc = ((openMidi % 12) + 12) % 12;
  const natural = Object.entries(NATURAL_PC).find(([, p]) => p === pc);
  return natural ? natural[0] : (Object.entries(NATURAL_PC).find(([, p]) => p === pc - 1)?.[0] ?? "C");
}

export interface Harmonic {
  n: number;
  /** Times the open string's frequency, as a ratio label ("3 : 1"). */
  ratio: string;
  /** Sounding pitch, rounded to the nearest equal-tempered note. */
  midi: number;
  /** How far the true harmonic sits from that note, in cents (100 = one fret). */
  cents: number;
  note: StaffNote;
  /** "C♯5"-style name. */
  name: string;
  /** e.g. "2 octaves + major 3rd". */
  interval: string;
  frequency: number;
}

/** The n-th harmonic of an open string, spelled from the open note's letter. */
export function harmonic(n: number, openMidi: number): Harmonic {
  const exact = openMidi + harmonicSemitones(n);
  const midi = Math.round(exact);
  const cents = Math.round((exact - midi) * 100);
  const info = INTERVALS[n];
  const baseLetter = openLetter(openMidi);
  const letter = LETTERS[(LETTERS.indexOf(baseLetter as (typeof LETTERS)[number]) + info.steps) % 7];
  const pc = ((midi % 12) + 12) % 12;
  let diff = pc - NATURAL_PC[letter];
  if (diff > 6) diff -= 12;
  if (diff < -6) diff += 12;
  const accidental = diff === 1 ? "#" : diff === -1 ? "b" : "";
  const octave = Math.floor((midi - diff) / 12) - 1;
  const note = spelledNote(letter, accidental, octave);
  const octaves = Math.floor(Math.log2(n));
  const interval =
    n === 1
      ? "the open string"
      : info.steps === 0 && info.name === "octave"
        ? octaves === 1
          ? "1 octave"
          : `${octaves} octaves`
        : `${octaves === 1 ? "1 octave" : `${octaves} octaves`} + ${info.name}`;
  const sign = accidental === "#" ? "♯" : accidental === "b" ? "♭" : "";
  return {
    n,
    ratio: `${n} : 1`,
    midi,
    cents,
    note,
    name: `${letter}${sign}${octave}`,
    interval,
    frequency: midiFrequency(openMidi) * n,
  };
}

/** Fret number (fractional) at a point a fraction `x` of the way from the nut to the bridge. */
export function fretAt(x: number): number {
  return -12 * Math.log2(1 - x);
}

/** Fraction of the string from the nut to a fret. */
export function fractionAtFret(fret: number): number {
  return 1 - 2 ** (-fret / 12);
}

export interface Node {
  /** k in k/n. */
  k: number;
  /** Fraction of the string from the nut. */
  x: number;
  /** Fret position, e.g. 3.86 for just behind the 4th fret. */
  fret: number;
  /** Touching here gives this harmonic (only when k and n share no factor). */
  playable: boolean;
  /** Touching here gives this lower harmonic instead (n / gcd). */
  gives: number;
  /** Past the last fret, over the body. */
  overBody: boolean;
}

/**
 * Still points of the n-th harmonic, nut to bridge (not counting the nut and bridge themselves).
 * Touching a node that is shared with a lower harmonic (e.g. 2/4 = 1/2) sounds the lower one.
 */
export function nodes(n: number): Node[] {
  const out: Node[] = [];
  for (let k = 1; k < n; k++) {
    const x = k / n;
    const g = gcd(k, n);
    const fret = fretAt(x);
    out.push({ k, x, fret, playable: g === 1, gives: n / g, overBody: fret > NECK_FRETS + 0.05 });
  }
  return out;
}

/** "over fret 12", "just behind fret 4 (3.9)", "over the body". */
export function describeFret(fret: number): string {
  if (fret > NECK_FRETS + 0.05) return "over the body";
  const near = Math.round(fret);
  const off = fret - near;
  if (Math.abs(off) < 0.08) return `over fret ${near}`;
  if (off < 0) return `just toward the nut from fret ${near} (${fret.toFixed(1)})`;
  return `just past fret ${near} (${fret.toFixed(1)})`;
}

/** "−14¢", "+2¢", "0¢". */
export function formatCents(c: number): string {
  if (c === 0) return "0¢";
  return `${c > 0 ? "+" : "−"}${Math.abs(c)}¢`;
}

export const STRING_CHOICES = [
  { id: "6", label: "6th string (low E)", midi: STANDARD_TUNING[0] },
  { id: "5", label: "5th string (A)", midi: STANDARD_TUNING[1] },
  { id: "4", label: "4th string (D)", midi: STANDARD_TUNING[2] },
  { id: "3", label: "3rd string (G)", midi: STANDARD_TUNING[3] },
  { id: "2", label: "2nd string (B)", midi: STANDARD_TUNING[4] },
  { id: "1", label: "1st string (high e)", midi: STANDARD_TUNING[5] },
] as const;
