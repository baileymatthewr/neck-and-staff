/**
 * Barry Harris's "brothers and sisters": lower any note of a diminished 7th chord by a half step and
 * it becomes the root of a dominant 7th. The four dominants from one diminished chord can stand in
 * for each other. Also his borrowing: swapping a chord's note for a neighbour from its diminished chord.
 */
import { KEYS, type ScaleChord, type ScaleType, type StringSet, diminishedFamily, harmonize, scaleNotes, scalePcNames } from "./barryHarris.ts";
import { type Fingering, STANDARD_TUNING, planFingering, playabilityWarnings } from "./music.ts";

export interface Brother {
  /** Root, e.g. "Bb". */
  root: string;
  pc: number;
  /** The diminished note that is lowered to make the root. */
  from: string;
  /** Root, 3rd, 5th, 7th, each with what it is over the key's own V7. */
  tones: { name: string; over: string }[];
  /** Spelling per pitch class. */
  pcNames: string[];
}

const OVER = ["root", "♭9", "9", "♯9", "3", "11", "♭5", "5", "♭13", "13", "♭7", "7"];

/** The four dominants from the key's diminished chord, the key's own V7 first, then up in minor 3rds. */
export function brothers(key: string): Brother[] {
  const major = scaleNotes(key, "major6");
  const names = scalePcNames(key, "major6");
  const five = major[4];
  return [0, 3, 6, 9].map((up) => {
    const pc = (five.pc + up) % 12;
    const root = up === 0 ? five.name : KEYS[pc];
    return {
      root,
      pc,
      from: names[(pc + 1) % 12],
      tones: scaleNotes(root, "dom7")
        .filter((x) => x.home)
        .map((x) => ({ name: x.name, over: OVER[(x.pc - five.pc + 12) % 12] })),
      pcNames: scalePcNames(root, "dom7"),
    };
  });
}

/** Diminished grips on one string set where every note has room to move down a fret. */
export function familyGrips(key: string, type: ScaleType, set: StringSet): ScaleChord[] {
  return harmonize(key, type, set).filter((c) => !c.home && diminishedFamily(c.frets, key, type).dominants.length === 4);
}

export interface FamilyMove {
  brother: Brother;
  /** The dominant, one fret away from the diminished grip. */
  frets: Fingering;
  /** The closest home chord on the same strings. */
  home: ScaleChord;
}

const pitch = (f: Fingering, s: number) => STANDARD_TUNING[s] + f[s]!;
const strings = (f: Fingering) => f.flatMap((x, s) => (x === null ? [] : [s]));

/** Each brother as a grip next to one diminished grip, and the home chord it moves to. */
export function familyMoves(key: string, type: ScaleType, set: StringSet, dim: Fingering): FamilyMove[] {
  const homes = harmonize(key, type, set).filter((c) => c.home);
  return brothers(key).map((brother) => {
    const s = strings(dim).find((x) => pitch(dim, x) % 12 === (brother.pc + 1) % 12)!;
    const frets = [...dim];
    frets[s] = dim[s]! - 1;
    const distance = (c: ScaleChord) => strings(frets).reduce((sum, x) => sum + Math.abs(c.frets[x]! - frets[x]!), 0);
    return { brother, frets, home: homes.reduce((a, b) => (distance(b) < distance(a) ? b : a)) };
  });
}

export interface Borrowed {
  frets: Fingering;
  /** The chord note that leaves, and the diminished note that replaces it. */
  from: string;
  to: string;
  toPc: number;
  dir: "up" | "down";
}

/** Swap one note of a home-chord grip for the diminished note just above or below it in the scale. */
export function borrowNotes(key: string, type: ScaleType, grip: Fingering): Borrowed[] {
  const scale = scaleNotes(key, type);
  return (["up", "down"] as const).flatMap((dir) =>
    strings(grip).flatMap((s) => {
      const i = scale.findIndex((x) => x.pc === pitch(grip, s) % 12);
      const to = scale[(i + (dir === "up" ? 1 : 7)) % 8];
      const move = dir === "up" ? (to.pc - scale[i].pc + 12) % 12 : -((scale[i].pc - to.pc + 12) % 12);
      const fret = grip[s]! + move;
      if (fret < 0) return [];
      const frets = [...grip];
      frets[s] = fret;
      if (playabilityWarnings(frets, planFingering(frets)).some((w) => w.level === "warn")) return [];
      return [{ frets, from: scale[i].name, to: to.name, toPc: to.pc, dir }];
    }),
  );
}
