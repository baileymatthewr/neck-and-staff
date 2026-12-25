/**
 * Upper structures: a plain triad on the top three strings over a chord's 3rd and 7th. Starting
 * from a shell grip (root, 3rd, 7th), the 3rd and 7th stay where they are and a triad is completed
 * above them. The same triad over a single bass note is a slash chord.
 */
import { type Fingering, STANDARD_TUNING, planFingering, playabilityWarnings } from "./music.ts";
import { MAJOR_KEYS, MINOR_KEYS, keyPcNames, keyScale } from "./triads.ts";

export type ChordQuality = "dom7" | "maj7" | "m7";
export type TriadKind = "major" | "minor";
export type ShellId = "654" | "543" | "643";

/** Strings the triad sits on (G, B, high e), low → high. */
export const TRIAD_STRINGS = [3, 4, 5];

export const QUALITIES: Record<ChordQuality, { label: string; suffix: string; third: number; seventh: number }> = {
  dom7: { label: "Dominant 7th", suffix: "7", third: 4, seventh: 10 },
  maj7: { label: "Major 7th", suffix: "maj7", third: 4, seventh: 11 },
  m7: { label: "Minor 7th", suffix: "m7", third: 3, seventh: 10 },
};

/** Root, 3rd and 7th shells, by the strings they use. */
export const SHELLS: Record<ShellId, { label: string; root: number; third: number; seventh: number }> = {
  "654": { label: "Strings 6-5-4 (root, 3rd, 7th)", root: 0, third: 1, seventh: 2 },
  "543": { label: "Strings 5-4-3 (root, 3rd, 7th)", root: 1, third: 2, seventh: 3 },
  "643": { label: "Strings 6-4-3 (root, 7th, 3rd)", root: 0, third: 3, seventh: 2 },
};

export interface Structure {
  id: string;
  /** Triad root in semitones above the chord root, and in letter names (C → E♭ is 2). */
  semis: number;
  letters: number;
  kind: TriadKind;
  /** Roman-numeral name of the triad against the chord, e.g. "♭III". */
  roman: string;
  /** What the triad's root, 3rd and 5th are against the chord. */
  tones: [string, string, string];
  /** The full chord, after the root name. */
  symbol: string;
  /** What the slash chord sounds like by itself. {R} is the chord's root, {T} the triad's name. */
  alone: string;
}

/** Only triads that add a tension and avoid the clashing notes (the natural 11th over a major 3rd). */
export const STRUCTURES: Record<ChordQuality, Structure[]> = {
  dom7: [
    { id: "II", semis: 2, letters: 1, kind: "major", roman: "II", tones: ["9", "♯11", "13"], symbol: "13♯11", alone: "a bright Lydian colour, or {T}7 with its 7th in the bass" },
    { id: "bIII", semis: 3, letters: 2, kind: "major", roman: "♭III", tones: ["♯9", "5", "♭7"], symbol: "7♯9", alone: "{R}m7, because the ♯9 now sounds like a minor 3rd" },
    { id: "bV", semis: 6, letters: 4, kind: "major", roman: "♭V", tones: ["♯11", "♭7", "♭9"], symbol: "7♭9♯11", alone: "an altered dominant, because the ♭7 is in the triad" },
    { id: "bVI", semis: 8, letters: 5, kind: "major", roman: "♭VI", tones: ["♭13", "R", "♯9"], symbol: "7♯9♭13", alone: "just the triad in 1st inversion, since the bass is its 3rd" },
    { id: "VI", semis: 9, letters: 5, kind: "major", roman: "VI", tones: ["13", "♭9", "3"], symbol: "13♭9", alone: "a 13♭9 with no 7th, tense and close to diminished" },
    { id: "bii", semis: 1, letters: 1, kind: "minor", roman: "♭ii", tones: ["♭9", "3", "♭13"], symbol: "7♭9♭13", alone: "an altered dominant with no 7th" },
    { id: "biii", semis: 3, letters: 2, kind: "minor", roman: "♭iii", tones: ["♯9", "♯11", "♭7"], symbol: "7♯9♯11", alone: "{R}m7♭5, because the ♯9 now sounds like a minor 3rd" },
    { id: "v", semis: 7, letters: 4, kind: "minor", roman: "v", tones: ["5", "♭7", "9"], symbol: "9", alone: "{R}9 with no 3rd" },
    { id: "vi", semis: 9, letters: 5, kind: "minor", roman: "vi", tones: ["13", "R", "3"], symbol: "13", alone: "{R}6" },
  ],
  maj7: [
    { id: "II", semis: 2, letters: 1, kind: "major", roman: "II", tones: ["9", "♯11", "13"], symbol: "maj13♯11", alone: "a bright Lydian colour, or {T}7 with its 7th in the bass" },
    { id: "V", semis: 7, letters: 4, kind: "major", roman: "V", tones: ["5", "7", "9"], symbol: "maj9", alone: "{R}maj9 with no 3rd, open and clear" },
    { id: "III", semis: 4, letters: 2, kind: "major", roman: "III", tones: ["3", "♯5", "7"], symbol: "maj7♯5", alone: "{R}maj7♯5, complete as it is" },
    { id: "vi", semis: 9, letters: 5, kind: "minor", roman: "vi", tones: ["13", "R", "3"], symbol: "maj13", alone: "{R}6" },
    { id: "vii", semis: 11, letters: 6, kind: "minor", roman: "vii", tones: ["7", "9", "♯11"], symbol: "maj9♯11", alone: "{R}maj9♯11 with no 3rd" },
  ],
  m7: [
    { id: "IV", semis: 5, letters: 3, kind: "major", roman: "IV", tones: ["11", "13", "R"], symbol: "m13", alone: "just the triad in 2nd inversion, since the bass is its 5th" },
    { id: "bVII", semis: 10, letters: 6, kind: "major", roman: "♭VII", tones: ["♭7", "9", "11"], symbol: "m11", alone: "{R}9sus4" },
    { id: "ii", semis: 2, letters: 1, kind: "minor", roman: "ii", tones: ["9", "11", "13"], symbol: "m13", alone: "{T}7 with its 7th in the bass" },
    { id: "v", semis: 7, letters: 4, kind: "minor", roman: "v", tones: ["5", "♭7", "9"], symbol: "m9", alone: "{R}9 with no 3rd" },
  ],
};

const TRIAD_SEMIS: Record<TriadKind, number[]> = { major: [0, 4, 7], minor: [0, 3, 7] };
const LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
const LETTER_PC = [0, 2, 4, 5, 7, 9, 11];
const mod = (n: number) => ((n % 12) + 12) % 12;

const MAJOR_NAMES = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const MINOR_NAMES = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "G#", "A", "Bb", "B"];

/** The chord root as it's usually written for that quality (D♭7 but C♯m7). */
export function rootName(pc: number, quality: ChordQuality): string {
  return (quality === "m7" ? MINOR_NAMES : MAJOR_NAMES)[mod(pc)];
}

/** A note `letters` letter names and `semis` semitones above `root`, or null past one sharp or flat. */
function spell(root: string, letters: number, semis: number): string | null {
  const li = LETTERS.indexOf(root[0]);
  const pc = mod(LETTER_PC[li] + (root[1] === "#" ? 1 : root[1] === "b" ? -1 : 0) + semis);
  const l = (li + letters) % 7;
  const diff = mod(pc - LETTER_PC[l] + 6) - 6;
  return Math.abs(diff) > 1 ? null : LETTERS[l] + (diff === 1 ? "#" : diff === -1 ? "b" : "");
}

/** The triad's root name, spelled from the chord unless that key signature doesn't exist. */
export function triadRoot(root: string, s: Structure): string {
  const name = spell(root, s.letters, s.semis);
  const usual: readonly string[] = s.kind === "major" ? MAJOR_KEYS : MINOR_KEYS;
  if (name && usual.includes(name)) return name;
  const base = LETTER_PC[LETTERS.indexOf(root[0])] + (root[1] === "#" ? 1 : root[1] === "b" ? -1 : 0);
  return (s.kind === "major" ? MAJOR_NAMES : MINOR_NAMES)[mod(base + s.semis)];
}

export const triadName = (root: string, kind: TriadKind) => root + (kind === "minor" ? "m" : "");

export const triadPcs = (rootPc: number, kind: TriadKind) => TRIAD_SEMIS[kind].map((x) => mod(rootPc + x));

/** Note names for the staff: the triad spelled as itself, then the chord's own root, 3rd and 7th. */
export function gripNames(root: string, rootPc: number, quality: ChordQuality, triad?: { root: string; kind: TriadKind }): string[] {
  const names = keyPcNames(triad?.root ?? root, triad ? triad.kind : quality === "m7" ? "minor" : "major");
  const inTriad = new Set(triad ? [0, 2, 4].map((i) => keyScale(triad.root, triad.kind)[i].pc) : []);
  const q = QUALITIES[quality];
  for (const [letters, semis] of [[0, 0], [2, q.third], [6, q.seventh]]) {
    const pc = mod(rootPc + semis);
    const name = spell(root, letters, semis);
    if (name && !inTriad.has(pc)) names[pc] = name;
  }
  return names;
}

const span = (frets: Fingering) => {
  const f = frets.filter((x): x is number => x !== null && x > 0);
  return f.length ? Math.max(...f) - Math.min(...f) : 0;
};

/** Four fingers, no thumb tricks, and at most `maxSpan` frets from lowest to highest. */
function comfortable(frets: Fingering, maxSpan: number): boolean {
  if (span(frets) > maxSpan) return false;
  const plan = planFingering(frets);
  return !plan.overflow && plan.thumbStrings.length === 0 && !playabilityWarnings(frets, plan).some((w) => w.level === "warn");
}

/** The root-3rd-7th grip with its root at `f` on the shell's root string, or null if it needs open strings. */
function shellAt(rootPc: number, quality: ChordQuality, id: ShellId, f: number): Fingering | null {
  const s = SHELLS[id];
  const q = QUALITIES[quality];
  const near = (string: number, semis: number) => {
    for (let g = f - 3; g <= f + 3; g++) if (g >= 1 && mod(STANDARD_TUNING[string] + g - rootPc) === semis) return g;
    return null;
  };
  const third = near(s.third, q.third);
  const seventh = near(s.seventh, q.seventh);
  if (third === null || seventh === null) return null;
  const frets: Fingering = [null, null, null, null, null, null];
  frets[s.root] = f;
  frets[s.third] = third;
  frets[s.seventh] = seventh;
  return frets;
}

/**
 * The root-3rd-7th grip, as low on the neck as it goes. Right by the nut some triads would need
 * frets that aren't there, so it moves up an octave when that lets more of them fit.
 */
export function shellGrip(rootPc: number, quality: ChordQuality, id: ShellId): Fingering {
  const low = mod(rootPc - STANDARD_TUNING[SHELLS[id].root]);
  const places = [low, low + 12].filter((f) => f >= 1 && f <= 14);
  const grips = places.map((f) => shellAt(rootPc, quality, id, f)).filter((g): g is Fingering => g !== null);
  const fits = (g: Fingering) => STRUCTURES[quality].filter((s) => buildOn(g, id, rootPc, s)).length;
  return grips.reduce((best, g) => (fits(g) > fits(best) ? g : best));
}

/** Shells that at least one upper structure can be built on for this kind of chord. */
export function shellsFor(rootPc: number, quality: ChordQuality): ShellId[] {
  return (["654", "543", "643"] as ShellId[]).filter((id) => {
    const g = shellGrip(rootPc, quality, id);
    return STRUCTURES[quality].some((s) => buildOn(g, id, rootPc, s));
  });
}

/** Every close triad on the top three strings up to `maxFret`, as [G, B, e] frets. */
export function topTriads(pcs: number[], maxFret = 17): [number, number, number][] {
  const out: [number, number, number][] = [];
  for (let g = 0; g <= maxFret; g++) {
    const i = pcs.indexOf(mod(STANDARD_TUNING[3] + g));
    if (i < 0) continue;
    const low = STANDARD_TUNING[3] + g;
    const mid = low + mod(pcs[(i + 1) % 3] - pcs[i]);
    const high = mid + mod(pcs[(i + 2) % 3] - pcs[(i + 1) % 3]);
    const b = mid - STANDARD_TUNING[4];
    const e = high - STANDARD_TUNING[5];
    if (b >= 0 && e >= 0 && b <= maxFret && e <= maxFret) out.push([g, b, e]);
  }
  return out;
}

export interface Built {
  structure: Structure;
  frets: Fingering;
  /** False when the root had to be left for the bassist. */
  hasRoot: boolean;
}

/**
 * Complete `structure`'s triad above a shell without moving its 3rd and 7th. Keeps the root if
 * the hand can, and returns null when the triad can't be reached from this grip.
 */
export function buildOn(shell: Fingering, id: ShellId, rootPc: number, structure: Structure): Built | null {
  const held = shell[TRIAD_STRINGS[0]];
  const best: { built: Built; score: number }[] = [];
  for (const [g, b, e] of topTriads(triadPcs(rootPc + structure.semis, structure.kind))) {
    if (held !== null && g !== held) continue;
    for (const hasRoot of [true, false]) {
      const frets = [...shell];
      frets[3] = g;
      frets[4] = b;
      frets[5] = e;
      if (!hasRoot) frets[SHELLS[id].root] = null;
      if (!comfortable(frets, 4)) continue;
      best.push({ built: { structure, frets, hasRoot }, score: span(frets) + (hasRoot ? 0 : 2) });
    }
  }
  best.sort((a, b) => a.score - b.score);
  return best[0]?.built ?? null;
}

/**
 * A triad on the top three strings over one bass note. Stays on the given triad grip if a bass
 * note is in reach, otherwise uses the nearest inversion that has one.
 */
export function slashGrip(pcs: number[], bassPc: number, near: [number, number, number]): Fingering | null {
  const options: { frets: Fingering; score: number }[] = [];
  for (const [g, b, e] of topTriads(pcs)) {
    const moved = Math.abs(g - near[0]) + Math.abs(b - near[1]) + Math.abs(e - near[2]);
    for (const string of [0, 1, 2]) {
      for (let f = 0; f <= 17; f++) {
        if (mod(STANDARD_TUNING[string] + f - bassPc) !== 0) continue;
        const frets: Fingering = [null, null, null, g, b, e];
        frets[string] = f;
        if (comfortable(frets, 4)) options.push({ frets, score: moved * 10 + span(frets) + (f === 0 ? 3 : 0) });
      }
    }
  }
  options.sort((a, b) => a.score - b.score);
  return options[0]?.frets ?? null;
}

/** What one triad becomes over different bass notes (semitones above the triad's root). */
export const REBASS: Record<TriadKind, { semis: number; symbol: string; tones: string }[]> = {
  major: [
    { semis: 10, symbol: "13♯11", tones: "9 ♯11 13" },
    { semis: 2, symbol: "9sus4", tones: "♭7 9 11" },
    { semis: 3, symbol: "13♭9", tones: "13 ♭9 3" },
    { semis: 5, symbol: "maj9", tones: "5 7 9" },
    { semis: 6, symbol: "7♭9♯11", tones: "♯11 ♭7 ♭9" },
    { semis: 8, symbol: "maj7♯5", tones: "3 ♯5 7" },
    { semis: 9, symbol: "m7", tones: "♭3 5 ♭7" },
  ],
  minor: [
    { semis: 1, symbol: "maj9♯11", tones: "7 9 ♯11" },
    { semis: 2, symbol: "7sus4♭9", tones: "♭7 ♭9 11" },
    { semis: 3, symbol: "6", tones: "13 R 3" },
    { semis: 5, symbol: "9", tones: "5 ♭7 9" },
    { semis: 6, symbol: "13♭9♯11", tones: "♯11 13 ♭9" },
    { semis: 8, symbol: "maj7", tones: "3 5 7" },
    { semis: 9, symbol: "m7♭5", tones: "♭3 ♭5 ♭7" },
    { semis: 11, symbol: "7♭9♭13", tones: "♭9 3 ♭13" },
  ],
};

/** A bass note's name under a triad: as the triad's own scale spells it, avoiding C♭, F♭ and the like. */
export function bassName(triad: string, kind: TriadKind, pc: number, quality: ChordQuality): string {
  const inScale = keyScale(triad, kind).find((d) => d.pc === mod(pc))?.name;
  const plain = (n: string) => !["Cb", "Fb", "E#", "B#"].includes(n) && n.length <= 2 && !n.endsWith("x");
  if (inScale && plain(inScale)) return inScale;
  const sharp = keyPcNames(triad, kind)[mod(pc)];
  return triad.includes("#") && plain(sharp) ? sharp : rootName(pc, quality);
}

export interface CadenceStep {
  degree: string;
  /** Triad root and bass, in semitones above the key. */
  triad: number;
  bass: number;
  /** What it stands for, after the chord root (the bass note). */
  symbol: string;
  /** Frets for the key of C. */
  frets: Fingering;
}

/** ii–V–I as major triads over the bass, with every bass note at the same fret (10 in C). */
export const CADENCE: CadenceStep[] = [
  { degree: "ii", triad: 5, bass: 2, symbol: "m7", frets: [10, null, null, 10, 10, 8] },
  { degree: "V", triad: 5, bass: 7, symbol: "9sus4", frets: [null, 10, null, 10, 10, 8] },
  { degree: "V", triad: 1, bass: 7, symbol: "7♭9♯11", frets: [null, 10, null, 10, 9, 9] },
  { degree: "I", triad: 7, bass: 0, symbol: "maj9", frets: [null, null, 10, 12, 12, 10] },
];

/** The cadence moved to another key, staying between frets 1 and 16. */
export function cadenceIn(keyPc: number): Fingering[] {
  const shift = keyPc <= 4 ? keyPc : keyPc - 12;
  return CADENCE.map((c) => c.frets.map((f) => (f === null ? null : f + shift)));
}
