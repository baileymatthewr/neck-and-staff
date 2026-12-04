/**
 * Triads in a key: the seven chords built in thirds on each note of a major or minor scale,
 * in root position and both inversions, as close triads (on three adjacent strings) or as open
 * triads (spread over more than an octave, on string sets that skip a string).
 */
import { type Fingering, STANDARD_TUNING } from "./music.ts";
import { LETTERS } from "./staff.ts";

export type Mode = "major" | "minor" | "harmonic";

export const MODE_LABELS: Record<Mode, string> = {
  major: "Major",
  minor: "Minor (natural)",
  harmonic: "Minor (harmonic, raised 7th)",
};

/** The fifteen key signatures for each kind of key, in circle-of-fifths order. */
export const MAJOR_KEYS = ["Cb", "Gb", "Db", "Ab", "Eb", "Bb", "F", "C", "G", "D", "A", "E", "B", "F#", "C#"] as const;
export const MINOR_KEYS = ["Ab", "Eb", "Bb", "F", "C", "G", "D", "A", "E", "B", "F#", "C#", "G#", "D#", "A#"] as const;

export function keysFor(mode: Mode): readonly string[] {
  return mode === "major" ? MAJOR_KEYS : MINOR_KEYS;
}

const STEPS: Record<Mode, number[]> = {
  major: [0, 2, 4, 5, 7, 9, 11],
  minor: [0, 2, 3, 5, 7, 8, 10],
  harmonic: [0, 2, 3, 5, 7, 8, 11],
};
const NATURAL_PC: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const ACC_OFFSET: Record<string, number> = { "": 0, "#": 1, x: 2, b: -1, bb: -2 };

export interface ScaleDegree {
  /** Spelled name: "F#", "Bb", "Fx" (double sharp). */
  name: string;
  pc: number;
}

/** The seven spelled scale notes, one per letter. */
export function keyScale(key: string, mode: Mode): ScaleDegree[] {
  const letter = key[0];
  const tonicPc = (NATURAL_PC[letter] + ACC_OFFSET[key.slice(1)] + 12) % 12;
  const li = LETTERS.indexOf(letter as (typeof LETTERS)[number]);
  return STEPS[mode].map((step, i) => {
    const l = LETTERS[(li + i) % 7];
    const pc = (tonicPc + step) % 12;
    let diff = pc - NATURAL_PC[l];
    if (diff > 6) diff -= 12;
    if (diff < -6) diff += 12;
    const acc = diff === 2 ? "x" : diff === 1 ? "#" : diff === -1 ? "b" : diff === -2 ? "bb" : "";
    return { name: l + acc, pc };
  });
}

/** Names for all twelve pitch classes: the key's own spellings first, then plain fallbacks. */
export function keyPcNames(key: string, mode: Mode): string[] {
  const flats = key.includes("b") || (mode === "major" && key === "F") || (mode !== "major" && ["D", "G", "C", "F"].includes(key));
  const names = flats
    ? ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"]
    : ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  for (const d of keyScale(key, mode)) names[d.pc] = d.name;
  return names;
}

export type Quality = "major" | "minor" | "diminished" | "augmented";
const QUALITY_SUFFIX: Record<Quality, string> = { major: "", minor: "m", diminished: "°", augmented: "+" };
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];

export interface DiatonicTriad {
  degree: number; // 0–6
  /** "ii", "V", "vii°", "III+" */
  roman: string;
  /** "Dm", "G", "B°" */
  name: string;
  quality: Quality;
  /** Root, 3rd, 5th as spelled scale notes. */
  tones: ScaleDegree[];
}

export function diatonicTriads(key: string, mode: Mode): DiatonicTriad[] {
  const sc = keyScale(key, mode);
  return sc.map((root, i) => {
    const third = sc[(i + 2) % 7];
    const fifth = sc[(i + 4) % 7];
    const t = (third.pc - root.pc + 12) % 12;
    const f = (fifth.pc - root.pc + 12) % 12;
    const quality: Quality = t === 4 ? (f === 8 ? "augmented" : "major") : f === 6 ? "diminished" : "minor";
    const upper = quality === "major" || quality === "augmented";
    const roman = (upper ? ROMAN[i] : ROMAN[i].toLowerCase()) + (quality === "diminished" ? "°" : quality === "augmented" ? "+" : "");
    return { degree: i, roman, name: root.name + QUALITY_SUFFIX[quality], quality, tones: [root, third, fifth] };
  });
}

// ---------------------------------------------------------------------------
// Grips
// ---------------------------------------------------------------------------

export type Spacing = "close" | "open";

export interface TriadStringSet {
  id: string;
  label: string;
  spacing: Spacing;
  /** String indices low → high (0 = low E). */
  strings: [number, number, number];
}

export const TRIAD_STRING_SETS: TriadStringSet[] = [
  { id: "321", label: "Strings 3-2-1 (G B E)", spacing: "close", strings: [3, 4, 5] },
  { id: "432", label: "Strings 4-3-2 (D G B)", spacing: "close", strings: [2, 3, 4] },
  { id: "543", label: "Strings 5-4-3 (A D G)", spacing: "close", strings: [1, 2, 3] },
  { id: "654", label: "Strings 6-5-4 (E A D)", spacing: "close", strings: [0, 1, 2] },
  { id: "421", label: "Strings 4-2-1 (D B E)", spacing: "open", strings: [2, 4, 5] },
  { id: "643", label: "Strings 6-4-3 (E D G)", spacing: "open", strings: [0, 2, 3] },
  { id: "431", label: "Strings 4-3-1 (D G E)", spacing: "open", strings: [2, 3, 5] },
  { id: "542", label: "Strings 5-4-2 (A D B)", spacing: "open", strings: [1, 2, 4] },
  { id: "653", label: "Strings 6-5-3 (E A G)", spacing: "open", strings: [0, 1, 3] },
];

export const INVERSION_NAMES = ["Root position", "1st inversion", "2nd inversion"] as const;
/** Chord tone (0 root, 1 third, 2 fifth) in the bass for each inversion. */
const BASS_TONE = [0, 1, 2];

export interface TriadGrip {
  frets: Fingering;
  /** Sounding pitches low → high. */
  midis: number[];
  inversion: 0 | 1 | 2;
  /** Chord tone on each string low → high: "R", "3", "5". */
  voices: string[];
  /** Spelled notes low → high. */
  notes: string[];
  /** "C/E" for inversions. */
  name: string;
  /** Lowest fretted fret (0 if all open). */
  position: number;
}

const TONE_LABEL = ["R", "3", "5"];

/**
 * Every grip of a triad on a string set up to `maxFret`, in the given inversion.
 * Close: the three notes as close together as possible (within an octave).
 * Open: the close voicing with its middle note moved up an octave, so it spans more than an octave.
 */
export function triadGrips(triad: DiatonicTriad, set: TriadStringSet, inversion: 0 | 1 | 2, maxFret = 15): TriadGrip[] {
  // Frets covered by the hand: close triads fit in four, open ones may need five.
  const maxSpan = set.spacing === "close" ? 4 : 5;
  const order = [0, 1, 2].map((k) => (BASS_TONE[inversion] + k) % 3); // close: bass, next tone up, next
  const toneOrder = set.spacing === "close" ? order : [order[0], order[2], order[1]];
  const opens = set.strings.map((s) => STANDARD_TUNING[s]);
  const out: TriadGrip[] = [];
  for (let base = 0; base <= maxFret; base++) {
    const bassMidi = opens[0] + base;
    if (bassMidi % 12 !== triad.tones[toneOrder[0]].pc) continue;
    // Build the close voicing, then spread it if open.
    const close = [bassMidi];
    for (let k = 1; k < 3; k++) {
      let m = close[k - 1] + 1;
      while (m % 12 !== triad.tones[order[k]].pc) m++;
      close.push(m);
    }
    const midis = set.spacing === "close" ? close : [close[0], close[2], close[1] + 12];
    const frets: Fingering = [null, null, null, null, null, null];
    let ok = true;
    midis.forEach((m, k) => {
      const f = m - opens[k];
      if (f < 0 || f > maxFret) ok = false;
      frets[set.strings[k]] = f;
    });
    if (!ok) continue;
    const fretted = set.strings.map((s) => frets[s] as number).filter((f) => f > 0);
    if (fretted.length && Math.max(...fretted) - Math.min(...fretted) > maxSpan - 1) continue;
    const notes = toneOrder.map((t) => triad.tones[t].name);
    out.push({
      frets,
      midis,
      inversion,
      voices: toneOrder.map((t) => TONE_LABEL[t]),
      notes,
      name: inversion === 0 ? triad.name : `${triad.name}/${notes[0]}`,
      position: fretted.length ? Math.min(...fretted) : 0,
    });
  }
  return out;
}

/**
 * Root position, 1st and 2nd inversion of one chord, walking up the neck: starting from the
 * lowest grip of any inversion, each next inversion is the nearest one above it.
 */
export function inversionCycle(triad: DiatonicTriad, set: TriadStringSet, maxFret = 15): TriadGrip[] {
  const all = ([0, 1, 2] as const).flatMap((inv) => triadGrips(triad, set, inv, maxFret));
  if (!all.length) return [];
  all.sort((a, b) => a.midis[0] - b.midis[0]);
  const out = [all[0]];
  while (out.length < 3) {
    const prev = out[out.length - 1];
    const next = all.find((g) => g.midis[0] > prev.midis[0] && g.inversion === ((prev.inversion + 1) % 3));
    if (!next) break;
    out.push(next);
  }
  // Fall back to the lowest grip of any inversion still missing.
  for (const inv of [0, 1, 2] as const) {
    if (!out.some((g) => g.inversion === inv)) {
      const g = all.find((x) => x.inversion === inv);
      if (g) out.push(g);
    }
  }
  return out.sort((a, b) => a.midis[0] - b.midis[0]);
}

export interface WalkStep {
  triad: DiatonicTriad;
  /** Null when this chord has no comfortable grip here in this inversion (it is skipped). */
  grip: TriadGrip | null;
}

/**
 * Eight chords of the key in one inversion, walking up the neck on one string set, each the
 * nearest grip above the one before. It goes from the tonic to the tonic an octave up when that
 * fits on the neck; otherwise it starts from the lowest chord on these strings and climbs eight
 * chords from there (so it may start on, say, iii).
 */
export function scaleWalk(key: string, mode: Mode, set: TriadStringSet, inversion: 0 | 1 | 2, maxFret = 17): WalkStep[] {
  const triads = diatonicTriads(key, mode);
  const walkFrom = (start: number, floor: number): WalkStep[] => {
    const out: WalkStep[] = [];
    for (let i = 0; i < 8; i++) {
      const triad = triads[(start + i) % 7];
      const all = triadGrips(triad, set, inversion, maxFret);
      const g = all.find((x) => x.midis[0] > floor);
      if (!g) {
        // A chord that never fits these strings is skipped; one that just ran out of neck ends the walk.
        if (all.length === 0) {
          out.push({ triad, grip: null });
          continue;
        }
        break;
      }
      out.push({ triad, grip: g });
      floor = g.midis[0];
    }
    return out;
  };
  const fromTonic = walkFrom(0, -1);
  if (fromTonic.length === 8) return fromTonic;
  // Start from whichever chord sits lowest, skipping any with no grip at all here.
  let lowest: { degree: number; midi: number } | null = null;
  triads.forEach((t, d) => {
    const g = triadGrips(t, set, inversion, maxFret)[0];
    if (g && (!lowest || g.midis[0] < lowest.midi)) lowest = { degree: d, midi: g.midis[0] };
  });
  if (!lowest) return fromTonic;
  const fromLowest = walkFrom((lowest as { degree: number }).degree, -1);
  return fromLowest.length > fromTonic.length ? fromLowest : fromTonic;
}
