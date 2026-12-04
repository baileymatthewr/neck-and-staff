import { test } from "node:test";
import assert from "node:assert/strict";
import { formatFingering } from "./music.ts";
import { TRIAD_STRING_SETS, diatonicTriads, inversionCycle, keyPcNames, keyScale, scaleWalk, triadGrips } from "./triads.ts";

const set = (id: string) => TRIAD_STRING_SETS.find((s) => s.id === id)!;

test("scales are spelled one letter each", () => {
  assert.deepEqual(keyScale("Ab", "major").map((d) => d.name), ["Ab", "Bb", "C", "Db", "Eb", "F", "G"]);
  assert.deepEqual(keyScale("A", "minor").map((d) => d.name), ["A", "B", "C", "D", "E", "F", "G"]);
  assert.deepEqual(keyScale("G#", "harmonic").map((d) => d.name), ["G#", "A#", "B", "C#", "D#", "E", "Fx"]);
  assert.deepEqual(keyScale("Cb", "major").map((d) => d.name), ["Cb", "Db", "Eb", "Fb", "Gb", "Ab", "Bb"]);
  assert.equal(keyPcNames("Ab", "major")[1], "Db");
});

test("diatonic triads and their numerals", () => {
  const major = diatonicTriads("D", "major");
  assert.deepEqual(major.map((t) => t.roman), ["I", "ii", "iii", "IV", "V", "vi", "vii°"]);
  assert.deepEqual(major.map((t) => t.name), ["D", "Em", "F#m", "G", "A", "Bm", "C#°"]);
  const minor = diatonicTriads("A", "minor");
  assert.deepEqual(minor.map((t) => t.roman), ["i", "ii°", "III", "iv", "v", "VI", "VII"]);
  const harm = diatonicTriads("A", "harmonic");
  assert.deepEqual(harm.map((t) => t.roman), ["i", "ii°", "III+", "iv", "V", "VI", "vii°"]);
  assert.deepEqual(harm.map((t) => t.name), ["Am", "B°", "C+", "Dm", "E", "F", "G#°"]);
});

test("close C major triads on strings 3-2-1", () => {
  const c = diatonicTriads("C", "major")[0];
  const cyc = inversionCycle(c, set("321"));
  assert.deepEqual(cyc.map((g) => g.name), ["C/G", "C", "C/E"]);
  assert.deepEqual(cyc.map((g) => formatFingering(g.frets)), ["xxx010", "xxx553", "xxx988"]);
  assert.deepEqual(cyc.map((g) => g.voices.join("")), ["5R3", "R35", "35R"]);
});

test("open triads spread over more than an octave", () => {
  const c = diatonicTriads("C", "major")[0];
  const [g] = triadGrips(c, set("643"), 0);
  // C on the low E string, then G and E above it: root, 5th, 3rd.
  assert.deepEqual(g.voices, ["R", "5", "3"]);
  assert.ok(g.midis[2] - g.midis[0] > 12);
  for (const inv of [0, 1, 2] as const) {
    for (const grip of triadGrips(c, set("643"), inv)) assert.ok(grip.midis[2] - grip.midis[0] > 12);
  }
});

test("a scale walk climbs the neck chord by chord", () => {
  const walk = scaleWalk("G", "major", set("432"), 0);
  assert.equal(walk.length, 8);
  assert.deepEqual(walk.map((w) => w.triad.name), ["G", "Am", "Bm", "C", "D", "Em", "F#°", "G"]);
  for (let i = 1; i < walk.length; i++) assert.ok(walk[i].grip!.midis[0] > walk[i - 1].grip!.midis[0]);
});

test("a walk that can't reach the octave starts from the lowest chord instead", () => {
  // Root-position C on strings 4-3-2 is at the 10th fret, too high to climb an octave.
  const walk = scaleWalk("C", "major", set("432"), 0);
  assert.equal(walk.length, 8);
  assert.notEqual(walk[0].triad.roman, "I");
  for (let i = 1; i < walk.length; i++) assert.ok(walk[i].grip!.midis[0] > walk[i - 1].grip!.midis[0]);
});

test("a chord that never fits is skipped, not the end of the walk", () => {
  const walk = scaleWalk("C", "major", set("543"), 0);
  assert.equal(walk.length, 8);
  const dim = walk.find((w) => w.triad.roman === "vii°")!;
  assert.equal(dim.grip, null);
  assert.equal(walk[7].triad.roman, "I");
});
