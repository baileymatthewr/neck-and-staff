/**
 * "Really knowing the song": play a standard's melody with the same two chord tones under it
 * the whole way through (root and 3rd, 3rd and 7th, and so on), voice-led from chord to chord.
 *
 * A lead sheet is typed as chord symbols in square brackets followed by melody notes, with
 * optional barlines:  [Dm7] F4 A4 | [G7] B4 D5 | [Cmaj7] E5
 */
import { type Fingering, STANDARD_TUNING } from "./music.ts";
import { type ParsedChord, parseChordName } from "./chordName.ts";
import { exactVoicings } from "./notation.ts";
import { type Accidental, type StaffNote, spelledNote } from "./staff.ts";

/** Chord-tone slots, by scale degree above the root (0 root, 2 third, 4 fifth, 6 seventh). */
export type Slot = 0 | 2 | 4 | 6;
const SLOT_LABEL: Record<Slot, string> = { 0: "Root", 2: "3rd", 4: "5th", 6: "7th" };

export interface Pair {
  id: string;
  label: string;
  slots: [Slot, Slot];
}

export const PAIRS: Pair[] = [
  { id: "r3", label: "Root & 3rd", slots: [0, 2] },
  { id: "35", label: "3rd & 5th", slots: [2, 4] },
  { id: "37", label: "3rd & 7th", slots: [2, 6] },
  { id: "r7", label: "Root & 7th", slots: [0, 6] },
  { id: "57", label: "5th & 7th", slots: [4, 6] },
  { id: "r5", label: "Root & 5th", slots: [0, 4] },
];

export function pairById(id: string): Pair {
  return PAIRS.find((p) => p.id === id) ?? PAIRS[2];
}

/** Lowest note we'll put under the melody: the open low E. */
const LOWEST = STANDARD_TUNING[0];
/** Keep the upper voice within reach of the melody. */
const MAX_BELOW_MELODY = 14;
/** And the two voices within a tenth of each other. */
const MAX_PAIR_SPAN = 16;

const LETTER_PC: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const LETTERS = ["C", "D", "E", "F", "G", "A", "B"];

/** A spelled note name ("F#", "Bb", "C##") at the octave that gives `midi`. */
export function spellAt(name: string, midi: number): StaffNote {
  const pc = ((midi % 12) + 12) % 12;
  let letter = name[0];
  // The staff draws sharps, flats and double sharps; a double flat is respelled on the letter below.
  if (name.slice(1) === "bb") letter = LETTERS[(LETTERS.indexOf(letter) + 6) % 7];
  let diff = (((pc - LETTER_PC[letter]) % 12) + 12) % 12;
  if (diff > 6) diff -= 12;
  const accidental: Accidental = diff === 2 ? "x" : diff === 1 ? "#" : diff === -1 ? "b" : "";
  if (diff < -1 || diff > 2) {
    // Can't spell it on this letter: fall back to a plain sharp name.
    const sharpNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    return spellAt(sharpNames[pc], midi);
  }
  const offset = diff;
  const octave = Math.round((midi - offset - LETTER_PC[letter]) / 12) - 1;
  return spelledNote(letter, accidental, octave);
}

export interface SlotTone {
  pc: number;
  name: string;
  /** Interval label as the chord has it: "3", "b3", "b7", "6", "4"… */
  label: string;
}

/**
 * The chord tone filling a slot. A 6th chord's 6th stands in for the 7th, a sus chord's 4th
 * (or 2nd) for the 3rd; a chord with no such tone (a plain triad's 7th) gives null.
 */
export function slotTone(chord: ParsedChord, slot: Slot): SlotTone | null {
  const pick = (deg: number) => {
    const i = chord.tones.findIndex((t) => t.degree === deg);
    return i < 0 ? null : { pc: (chord.root + chord.tones[i].semi) % 12, name: chord.noteNames[i], label: chord.tones[i].label };
  };
  if (slot === 0) return { pc: chord.root, name: chord.rootName, label: "R" };
  if (slot === 2) return pick(2) ?? pick(3) ?? pick(1);
  if (slot === 4) return pick(4);
  return pick(6) ?? pick(5);
}

const TENSION_NAMES = ["R", "b9", "9", "b3", "3", "11", "#11", "5", "b13", "13", "b7", "7"];

/** What the melody note is to the chord: its label if it's a chord tone, otherwise a tension. */
export function melodyRole(chord: ParsedChord, midi: number): string {
  const semi = (((midi - chord.root) % 12) + 12) % 12;
  const t = chord.tones.find((x) => x.semi === semi);
  if (t) return t.label === "1" ? "R" : t.label;
  return TENSION_NAMES[semi];
}

// ---------------------------------------------------------------------------
// Lead sheet
// ---------------------------------------------------------------------------

export interface LeadEvent {
  chordText: string;
  chord: ParsedChord;
  melody: StaffNote;
  /** First melody note after a barline (or the first of all). */
  barStart: boolean;
  /** First note under a new chord symbol. */
  chordStart: boolean;
  bar: number;
}

const NOTE_RE = /^([A-Ga-g])(##|x|#|bb|b)?(-?\d)$/;

export function parseLeadSheet(text: string): { events: LeadEvent[]; errors: string[] } {
  const tokens = text.replace(/\|/g, " | ").replace(/\]/g, "] ").split(/\s+/).filter(Boolean);
  const events: LeadEvent[] = [];
  const errors: string[] = [];
  let chord: ParsedChord | null = null;
  let chordText = "";
  let newBar = true;
  let newChord = false;
  let bar = 1;
  for (const tok of tokens) {
    if (tok === "|") {
      if (events.length) {
        newBar = true;
        bar++;
      }
      continue;
    }
    if (tok.startsWith("[")) {
      const inner = tok.replace(/^\[|\]$/g, "");
      const r = parseChordName(inner);
      if (r.ok) {
        chord = r.chord;
        chordText = inner;
        newChord = true;
      } else errors.push(`Couldn't read the chord “${inner}”.`);
      continue;
    }
    const m = NOTE_RE.exec(tok);
    if (!m) {
      errors.push(`“${tok}” isn't a note (like E4, Bb3, F#5) or a chord in brackets (like [Dm7]).`);
      continue;
    }
    if (!chord) {
      errors.push(`The note ${tok} comes before any chord.`);
      continue;
    }
    const letter = m[1].toUpperCase();
    const acc = m[2] ?? "";
    const octave = Number(m[3]);
    const offset = acc === "#" ? 1 : acc === "##" || acc === "x" ? 2 : acc === "b" ? -1 : acc === "bb" ? -2 : 0;
    const midi = (octave + 1) * 12 + LETTER_PC[letter] + offset;
    events.push({
      chordText,
      chord,
      melody: spellAt(letter + (acc === "x" ? "##" : acc), midi),
      barStart: newBar,
      chordStart: newChord || newBar,
      bar,
    });
    newBar = false;
    newChord = false;
  }
  return { events, errors };
}

// ---------------------------------------------------------------------------
// Voicing the two voices under the melody
// ---------------------------------------------------------------------------

export interface Voice {
  midi: number;
  note: StaffNote;
  /** Which chord tone: "3", "b7"… */
  label: string;
}

export interface VoicedEvent extends LeadEvent {
  role: string;
  /** Low → high, below the melody. Empty when nothing fits. */
  voices: Voice[];
  grip: Fingering | null;
  /** Why something couldn't be done, or a note about it. */
  note?: string;
}

function midisOf(pc: number, below: number): number[] {
  const out: number[] = [];
  for (let m = LOWEST; m < below; m++) if (m % 12 === pc) out.push(m);
  return out;
}

const avgFret = (f: Fingering) => {
  const fr = f.filter((x): x is number => x !== null && x > 0);
  return fr.length ? fr.reduce((a, b) => a + b, 0) / fr.length : 0;
};

/** Lower is better: near the last grip, compact, and no open strings far from the hand. */
function gripCost(frets: Fingering, score: number, prevPos: number | null): number {
  const fretted = frets.filter((x): x is number => x !== null && x > 0);
  const high = fretted.length ? Math.max(...fretted) : 0;
  const opens = frets.some((x) => x === 0);
  return (prevPos === null ? avgFret(frets) * 0.3 : Math.abs(avgFret(frets) - prevPos) * 1.5) + (opens && high > 7 ? 8 : 0) - score * 0.3;
}

/**
 * Put the pair's two chord tones under every melody note, each voice moving as little as it can
 * from the chord before, and find a grip for the three notes that stays near the last one.
 */
export function voiceLeadSheet(events: LeadEvent[], pair: Pair, octaveShift = 0): VoicedEvent[] {
  let prev: [number, number] | null = null;
  let prevPos: number | null = null;
  return events.map((ev) => {
    const mel = ev.melody.midi + octaveShift * 12;
    const melody = octaveShift ? spellAt(ev.melody.letter + (ev.melody.accidental === "x" ? "##" : ev.melody.accidental), mel) : ev.melody;
    const base = { ...ev, melody, role: melodyRole(ev.chord, mel) };
    const a = slotTone(ev.chord, pair.slots[0]);
    const b = slotTone(ev.chord, pair.slots[1]);
    if (!a || !b) {
      const missing = !a ? pair.slots[0] : pair.slots[1];
      return { ...base, voices: [], grip: null, note: `${ev.chordText} has no ${SLOT_LABEL[missing].toLowerCase()}.` };
    }
    const cands: { lo: number; hi: number; cost: number; la: SlotTone; ha: SlotTone }[] = [];
    for (const x of midisOf(a.pc, mel)) {
      for (const y of midisOf(b.pc, mel)) {
        if (x === y) continue;
        const lo = Math.min(x, y);
        const hi = Math.max(x, y);
        if (hi - lo > MAX_PAIR_SPAN || mel - hi > MAX_BELOW_MELODY) continue;
        const cost = prev
          ? Math.abs(lo - prev[0]) + Math.abs(hi - prev[1])
          : Math.abs(mel - hi - 5) + (hi - lo) * 0.2;
        cands.push({ lo, hi, cost, la: x < y ? a : b, ha: x < y ? b : a });
      }
    }
    if (!cands.length) {
      return { ...base, voices: [], grip: null, note: "The melody is too low to fit both voices underneath. Try it an octave up." };
    }
    cands.sort((p, q) => p.cost - q.cost);
    for (const c of cands.slice(0, 12)) {
      const grips = exactVoicings([c.lo, c.hi, mel], 8);
      if (!grips.length) continue;
      const best = [...grips].sort((g, h) => gripCost(g.frets, g.score, prevPos) - gripCost(h.frets, h.score, prevPos))[0];
      prev = [c.lo, c.hi];
      prevPos = avgFret(best.frets);
      const voices: Voice[] = [
        { midi: c.lo, note: spellAt(c.la.name, c.lo), label: c.la.label },
        { midi: c.hi, note: spellAt(c.ha.name, c.hi), label: c.ha.label },
      ];
      const doubled = (mel % 12 === a.pc || mel % 12 === b.pc) ? "The melody is one of the two voices here, so it's doubled an octave below." : undefined;
      return { ...base, voices, grip: best.frets, note: doubled };
    }
    // Nothing playable: still show the voices on the staff.
    const c = cands[0];
    prev = [c.lo, c.hi];
    return {
      ...base,
      voices: [
        { midi: c.lo, note: spellAt(c.la.name, c.lo), label: c.la.label },
        { midi: c.hi, note: spellAt(c.ha.name, c.hi), label: c.ha.label },
      ],
      grip: null,
      note: "No comfortable grip for these three notes.",
    };
  });
}

/**
 * A short original tune for trying it out: eight bars over a I–VI–ii–V turnaround and a
 * iii–VI–ii–V back home.
 */
export const DEMO_LEAD_SHEET = `[Cmaj7] E4 G4 A4 B4 | [A7] C#5 B4 A4 G4 | [Dm7] F4 A4 C5 E5 | [G7] D5 B4 G4 F4 |
[Em7] G4 B4 D5 F#5 | [A7] E5 C#5 A4 G4 | [Dm7] F4 E4 [G7] D4 B3 | [C6] C4`;

/**
 * Pachelbel's Canon in D (public domain): the eight-chord ground with the first violin's
 * opening two phrases, one note per chord. Pachelbel's chords are triads; diatonic sevenths are
 * added so the pairs with a 7th have something to play.
 */
export const CANON_LEAD_SHEET = `[Dmaj7] F#5 | [A7] E5 | [Bm7] D5 | [F#m7] C#5 | [Gmaj7] B4 | [Dmaj7] A4 | [Gmaj7] B4 | [A7] C#5 |
[Dmaj7] D5 | [A7] C#5 | [Bm7] B4 | [F#m7] A4 | [Gmaj7] G4 | [Dmaj7] F#4 | [Gmaj7] G4 | [A7] E4`;

export const DEMOS = [
  { id: "original", name: "Original demo tune", text: DEMO_LEAD_SHEET },
  { id: "canon", name: "Pachelbel’s Canon (with 7ths)", text: CANON_LEAD_SHEET },
];
