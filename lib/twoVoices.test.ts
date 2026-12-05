import { test } from "node:test";
import assert from "node:assert/strict";
import { formatFingering } from "./music.ts";
import { parseChordName } from "./chordName.ts";
import { CANON_LEAD_SHEET, DEMO_LEAD_SHEET, PAIRS, melodyRole, pairById, parseLeadSheet, slotTone, spellAt, voiceLeadSheet } from "./twoVoices.ts";

const chord = (s: string) => {
  const r = parseChordName(s);
  if (!r.ok) throw new Error(r.error);
  return r.chord;
};

test("slots pick the chord's own tones, with stand-ins", () => {
  assert.equal(slotTone(chord("Dm7"), 2)!.name, "F");
  assert.equal(slotTone(chord("Dm7"), 6)!.name, "C");
  assert.equal(slotTone(chord("A7"), 2)!.name, "C#");
  assert.equal(slotTone(chord("C6"), 6)!.name, "A"); // the 6th stands in for the 7th
  assert.equal(slotTone(chord("G7sus4"), 2)!.name, "C"); // the 4th stands in for the 3rd
  assert.equal(slotTone(chord("C"), 6), null);
  assert.equal(slotTone(chord("Bbmaj7"), 6)!.name, "A");
});

test("the melody's role against the chord", () => {
  assert.equal(melodyRole(chord("Cmaj7"), 64), "3");
  assert.equal(melodyRole(chord("Dm7"), 64), "9");
  assert.equal(melodyRole(chord("G7"), 65), "b7");
  assert.equal(melodyRole(chord("C6"), 60), "R");
});

test("spelling keeps the letter", () => {
  assert.equal(spellAt("C#", 61).octave, 4);
  assert.equal(spellAt("Cb", 59).letter, "C");
  assert.equal(spellAt("Cb", 59).octave, 4);
  assert.equal(spellAt("B#", 60).octave, 3);
  assert.equal(spellAt("Bbb", 57).letter, "A");
  assert.equal(spellAt("F##", 67).accidental, "x");
});

test("lead sheets parse chords, notes and bars", () => {
  const { events, errors } = parseLeadSheet(DEMO_LEAD_SHEET);
  assert.deepEqual(errors, []);
  assert.equal(events.length, 29);
  assert.equal(events[0].chordText, "Cmaj7");
  assert.equal(events[4].chordText, "A7");
  assert.equal(events[4].barStart, true);
  assert.equal(events[4].melody.accidental, "#");
  assert.equal(events.at(-1)!.bar, 8);
  const bad = parseLeadSheet("E4 [Xyz] [C] H4");
  assert.equal(bad.errors.length, 3);
});

test("every pair voices the whole demo below the melody, mostly playable", () => {
  const { events } = parseLeadSheet(DEMO_LEAD_SHEET);
  for (const pair of PAIRS) {
    const v = voiceLeadSheet(events, pair);
    const voiced = v.filter((e) => e.voices.length === 2);
    assert.ok(voiced.length >= events.length - 1, `${pair.id}: ${voiced.length}`);
    for (const e of voiced) {
      assert.ok(e.voices[1].midi < e.melody.midi);
      assert.ok(e.voices[0].midi < e.voices[1].midi);
    }
    const playable = v.filter((e) => e.grip).length;
    assert.ok(playable >= events.length * 0.8, `${pair.id}: ${playable}/${events.length} playable`);
  }
});

test("3rds and 7ths move by step through ii–V–I", () => {
  const { events } = parseLeadSheet("[Dm7] A4 | [G7] G4 | [Cmaj7] G4");
  const v = voiceLeadSheet(events, pairById("37"));
  const moves = [1, 2].map((i) => v[i].voices.map((x, k) => Math.abs(x.midi - v[i - 1].voices[k].midi)));
  for (const m of moves) for (const d of m) assert.ok(d <= 2, String(moves));
  assert.deepEqual(v.map((e) => e.voices.map((x) => x.label).sort().join(" ")), ["b3 b7", "3 b7", "3 7"]);
  assert.ok(v.every((e) => e.grip), v.map((e) => (e.grip ? formatFingering(e.grip) : "-")).join(" "));
});

test("Pachelbel's Canon voices with every pair", () => {
  const { events, errors } = parseLeadSheet(CANON_LEAD_SHEET);
  assert.deepEqual(errors, []);
  assert.equal(events.length, 16);
  for (const pair of PAIRS) {
    const v = voiceLeadSheet(events, pair);
    assert.ok(v.every((e) => e.voices.length === 2), pair.id);
    assert.ok(v.filter((e) => e.grip).length >= 14, `${pair.id}: ${v.filter((e) => e.grip).length}/16`);
  }
});
