/**
 * The CAGED shapes as movable grips. One major chord appears up the neck in the order C, A, G, E,
 * D, and round again; each shape shares a root with the next, which is the note to pivot on. In
 * one place on the neck, the shapes taken in the order E, A, D, G, C give chords a 4th apart.
 */
import { type Fingering, STANDARD_TUNING } from "./music.ts";

export type Shape = "C" | "A" | "G" | "E" | "D";

/** Up the neck for one chord. */
export const NECK_ORDER: Shape[] = ["C", "A", "G", "E", "D"];
/** Up in 4ths without moving the hand (the root crosses the strings low to high). */
export const FOURTHS_ORDER: Shape[] = ["E", "A", "D", "G", "C"];

/** The open chords, with the nut as fret 0. Pitch class is the open chord's root. */
const SHAPES: Record<Shape, { pc: number; frets: Fingering; roots: number[] }> = {
  C: { pc: 0, frets: [null, 3, 2, 0, 1, 0], roots: [1, 4] },
  A: { pc: 9, frets: [null, 0, 2, 2, 2, 0], roots: [1, 3] },
  G: { pc: 7, frets: [3, 2, 0, 0, 0, 3], roots: [0, 3, 5] },
  E: { pc: 4, frets: [0, 2, 2, 1, 0, 0], roots: [0, 2, 5] },
  D: { pc: 2, frets: [null, null, 0, 2, 3, 2], roots: [2, 4] },
};

/** Frets the hand covers in one position. */
export const HAND = 4;

export interface CagedGrip {
  shape: Shape;
  /** The fret standing in for the nut (0 = the open chord). */
  base: number;
  /** Pitch class of the chord's root. */
  rootPc: number;
  frets: Fingering;
  /** Strings sounding the root (0 = low E). */
  roots: number[];
}

/**
 * A shape moved up so `base` stands in for the nut. The movable G shape leaves out the high
 * string: with a barre behind it, no finger is free to reach that note.
 */
export function shapeAt(shape: Shape, base: number): CagedGrip {
  const s = SHAPES[shape];
  const frets = s.frets.map((f, i) => (f === null || (shape === "G" && base > 0 && i === 5) ? null : f + base));
  return { shape, base, rootPc: (s.pc + base) % 12, frets, roots: s.roots.filter((r) => frets[r] !== null) };
}

/** One major chord in all five shapes up the neck, then the first shape again an octave higher. */
export function positions(rootPc: number): CagedGrip[] {
  const five = NECK_ORDER.map((sh) => shapeAt(sh, (rootPc - SHAPES[sh].pc + 12) % 12)).sort((a, b) => a.base - b.base);
  return [...five, shapeAt(five[0].shape, five[0].base + 12)];
}

export interface Pivot {
  /** String of the shared root (0 = low E). */
  string: number;
  fret: number;
  /** Every string where both grips use the same fret, the root included. */
  shared: number[];
}

/** The root two neighbouring positions have in common. */
export function pivot(a: CagedGrip, b: CagedGrip): Pivot {
  const shared = a.frets.flatMap((f, s) => (f !== null && f === b.frets[s] ? [s] : []));
  const string = shared.find((s) => a.roots.includes(s) && b.roots.includes(s));
  if (string === undefined) throw new Error(`No shared root between the ${a.shape} and ${b.shape} shapes`);
  return { string, fret: a.frets[string]!, shared };
}

/**
 * Up in 4ths from a grip without leaving its four frets. Each next chord uses the next shape in
 * FOURTHS_ORDER at the same base fret; from the C shape the cycle goes on one fret higher, because
 * the B string is tuned a 3rd above the G string instead of a 4th. Stops at the first chord that
 * would need a fifth fret.
 */
export function fourthsInPosition(start: CagedGrip): CagedGrip[] {
  const top = start.base + HAND - 1;
  const out = [start];
  for (;;) {
    const last = out[out.length - 1];
    const i = FOURTHS_ORDER.indexOf(last.shape);
    const next = shapeAt(FOURTHS_ORDER[(i + 1) % 5], last.base + (last.shape === "C" ? 1 : 0));
    if (Math.max(...next.frets.map((f) => f ?? 0)) > top) return out;
    out.push(next);
  }
}

const NAMES = ["C", "Db", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];

/** Chord names for a run of 4ths, keeping flats after flats (D♭ → G♭, but B → … F♯ in sharp keys). */
export function fourthsNames(grips: CagedGrip[]): string[] {
  const out: string[] = [];
  for (const g of grips) out.push(g.rootPc === 6 && out.at(-1)?.endsWith("b") ? "Gb" : NAMES[g.rootPc]);
  return out;
}

/** Chord tone of a sounding string: 0 root, 4 major 3rd, 7 5th. */
export function toneAt(rootPc: number, string: number, fret: number): number {
  return (STANDARD_TUNING[string] + fret - rootPc + 120) % 12;
}
