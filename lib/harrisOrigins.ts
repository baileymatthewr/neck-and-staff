/**
 * Barry Harris's creation story as note sets, spelled in C: the chromatic scale splits into two
 * whole-tone scales, whose "children" are the three diminished 7th chords. Moving notes of a
 * diminished chord by a half step gives the four home chords of his diminished scales.
 */
import { SCALES, type ScaleType, scaleNotes } from "./barryHarris.ts";

export const CHROMATIC = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];

/** The two parents: every other note, from C and from D♭. */
export const WHOLE_TONE = [CHROMATIC.filter((_, i) => i % 2 === 0), CHROMATIC.filter((_, i) => i % 2 === 1)];

/** Which whole-tone scale a note belongs to (0 or 1). */
export const parentOf = (note: string): number => CHROMATIC.indexOf(note) % 2;

/** The three children: every third note, from C, D♭ and D. */
export const DIMINISHED = [0, 1, 2].map((start) => ({
  name: `${CHROMATIC[start]}°7`,
  notes: [0, 3, 6, 9].map((k) => CHROMATIC[start + k]),
}));

export interface Origin {
  type: ScaleType;
  /** Index into DIMINISHED of the chord whose notes move. */
  from: number;
  /** The notes that move, before and after. */
  moves: [string, string][];
  how: string;
}

export const ORIGINS: Origin[] = [
  { type: "major6", from: 0, moves: [["Eb", "E"], ["Gb", "G"]], how: "Raise two neighbouring notes" },
  { type: "minor6", from: 0, moves: [["Gb", "G"]], how: "Raise one note" },
  { type: "dom7", from: 1, moves: [["Db", "C"]], how: "Lower one note" },
  { type: "dom7b5", from: 0, moves: [["Eb", "E"], ["A", "Bb"]], how: "Raise two opposite notes" },
];

/** Home chord name and notes, and the full scale, for one origin in C. */
export function originChord(type: ScaleType) {
  const notes = scaleNotes("C", type);
  return {
    name: `C${SCALES[type].suffix}`,
    chord: notes.filter((n) => n.home).map((n) => n.name),
    scale: notes.map((n) => n.name),
  };
}
