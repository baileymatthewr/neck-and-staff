/**
 * Barry Harris's eight-note scales as lines: single notes and 3rds in one hand position, then the
 * same 3rds as two notes together up a pair of strings. A "3rd" here skips one scale note, so
 * both of its notes always belong to the same chord, home or diminished.
 */
import { type ScaleType, SCALES, scaleNotes, scalePcNames } from "./barryHarris.ts";
import { type Fingering, STANDARD_TUNING } from "./music.ts";
import type { Dyad, LineNote } from "./pianoLines.ts";

/** Steps in an octave: these scales have eight notes, not seven. */
export const OCTAVE = 8;

/** True for notes of the diminished chord. */
export const isDim = (nt: Pick<LineNote, "step">): boolean => nt.step % 2 === 1;

/**
 * Two octaves from the root on the low E string. The hand covers four frets, one below the root and
 * two above, and the little finger stretches one more fret for the extra note.
 */
export function harrisPosition(key: string, type: ScaleType): { from: number; to: number; notes: LineNote[] } {
  const names = scalePcNames(key, type);
  const root = (scaleNotes(key, type)[0].pc - STANDARD_TUNING[0] + 144) % 12 || 12; // frets 1–12
  const from = root - 1;
  const to = root + 3;
  const semis = SCALES[type].semis;
  const placed = Array.from({ length: 2 * OCTAVE + 1 }, (_, step) => {
    const midi = STANDARD_TUNING[0] + root + semis[step % OCTAVE] + 12 * Math.floor(step / OCTAVE);
    const on = (last: number) => STANDARD_TUNING.findIndex((open) => midi - open >= from && midi - open <= last);
    const string = on(to - 1) >= 0 ? on(to - 1) : on(to);
    return { string, fret: midi - STANDARD_TUNING[string], midi, name: names[midi % 12], step };
  });
  const notes = placed.map((nt) => {
    // In open position each finger has its own fret. Elsewhere, a stretch moves the 3rd finger over.
    const stretched = placed.some((x) => x.string === nt.string && x.fret === to);
    const at = nt.fret - from + 1;
    const finger = from === 0 ? nt.fret : at === 5 ? 4 : at === 4 && stretched ? 3 : at;
    return { ...nt, finger };
  });
  return { from, to, notes };
}

/** Every note in turn, going up. */
export function scaleSteps(octaves: 1 | 2): number[] {
  return Array.from({ length: octaves * OCTAVE + 1 }, (_, i) => i);
}

/** The scale in 3rds, a note at a time, going up: 1–3, 2–4, 3–5… */
export function thirdSteps(octaves: 1 | 2): number[] {
  // Two octaves stop at the pair that reaches the top root, where the position ends.
  const last = octaves === 1 ? OCTAVE : 2 * OCTAVE - 2;
  return Array.from({ length: last + 1 }, (_, i) => i).flatMap((k) => [k, k + 2]);
}

const SIZES: Record<number, string> = { 2: "major 2nd", 3: "minor 3rd", 4: "major 3rd" };
const HIGHEST_FRET = 17;

/** Both notes of each 3rd together, an octave up two neighbouring strings (`low` 0 = low E). */
export function thirdsTogether(key: string, type: ScaleType, low: number): Dyad[] {
  const scale = scaleNotes(key, type);
  const all: Dyad[] = [];
  for (let fret = 0; fret <= HIGHEST_FRET; fret++) {
    const midi = STANDARD_TUNING[low] + fret;
    const step = scale.findIndex((x) => x.pc === midi % 12);
    if (step < 0) continue;
    const upper = scale[(step + 2) % OCTAVE];
    const top = midi + ((upper.pc - scale[step].pc + 12) % 12);
    const topFret = top - STANDARD_TUNING[low + 1];
    if (topFret < 0 || topFret > HIGHEST_FRET) continue;
    const frets: Fingering = [null, null, null, null, null, null];
    frets[low] = fret;
    frets[low + 1] = topFret;
    all.push({
      frets,
      low: { string: low, fret, midi, name: scale[step].name, step, finger: 0 },
      high: { string: low + 1, fret: topFret, midi: top, name: upper.name, step: step + 2, finger: 0 },
      size: SIZES[top - midi],
    });
  }
  const root = all.findIndex((d) => d.low.step === 0);
  const start = root >= 0 && root + OCTAVE < all.length ? root : 0;
  return all.slice(start, start + OCTAVE + 1);
}
