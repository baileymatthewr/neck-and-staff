import { test } from "node:test";
import assert from "node:assert/strict";
import { describeFret, fretAt, harmonic, nodes } from "./harmonics.ts";

test("harmonics of the low E string, spelled from E", () => {
  const names = Array.from({ length: 16 }, (_, i) => harmonic(i + 1, 40).name);
  assert.deepEqual(names, ["E2", "E3", "B3", "E4", "G♯4", "B4", "D5", "E5", "F♯5", "G♯5", "A♯5", "B5", "C6", "D6", "D♯6", "E6"]);
});

test("cents away from equal temperament", () => {
  const c = (n: number) => harmonic(n, 40).cents;
  assert.equal(c(2), 0);
  assert.equal(c(3), 2);
  assert.equal(c(5), -14);
  assert.equal(c(7), -31);
  assert.equal(c(11), -49);
  assert.equal(c(13), 41);
});

test("intervals name the octaves and what's left over", () => {
  assert.equal(harmonic(1, 40).interval, "the open string");
  assert.equal(harmonic(2, 40).interval, "1 octave");
  assert.equal(harmonic(3, 40).interval, "1 octave + perfect 5th");
  assert.equal(harmonic(5, 40).interval, "2 octaves + major 3rd");
  assert.equal(harmonic(8, 40).interval, "3 octaves");
});

test("B string spells its augmented 4th as E♯", () => {
  assert.equal(harmonic(11, 59).name, "E♯7");
  assert.equal(harmonic(7, 59).name, "A6");
});

test("nodes fall on the familiar harmonic frets", () => {
  assert.equal(Math.round(fretAt(1 / 2) * 100) / 100, 12);
  assert.equal(Math.round(fretAt(1 / 3) * 100) / 100, 7.02);
  assert.equal(Math.round(fretAt(2 / 3) * 100) / 100, 19.02);
  assert.equal(Math.round(fretAt(1 / 4) * 100) / 100, 4.98);
  assert.equal(Math.round(fretAt(1 / 5) * 100) / 100, 3.86);
  const four = nodes(4);
  assert.deepEqual(four.map((nd) => nd.playable), [true, false, true]);
  assert.equal(four[1].gives, 2);
  assert.equal(describeFret(fretAt(1 / 2)), "over fret 12");
  assert.equal(describeFret(fretAt(1 / 5)), "just toward the nut from fret 4 (3.9)");
  assert.equal(nodes(5)[3].overBody, true);
});
