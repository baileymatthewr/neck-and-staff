import assert from "node:assert/strict";
import { test } from "node:test";
import { HAND, NECK_ORDER, fourthsInPosition, fourthsNames, pivot, positions, shapeAt, toneAt } from "./caged.ts";
import { formatFingering, playabilityWarnings } from "./music.ts";

const ALL = Array.from({ length: 12 }, (_, pc) => pc);

test("every position is a complete major chord, in CAGED order, and playable", () => {
  for (const pc of ALL) {
    const ps = positions(pc);
    assert.equal(ps.length, 6);
    ps.forEach((p, i) => {
      assert.equal(p.rootPc, pc);
      const tones = p.frets.flatMap((f, s) => (f === null ? [] : [toneAt(pc, s, f)]));
      assert.deepEqual([...new Set(tones)].sort((a, b) => a - b), [0, 4, 7]);
      for (const r of p.roots) assert.equal(toneAt(pc, r, p.frets[r]!), 0);
      assert.ok(!playabilityWarnings(p.frets).some((w) => w.level === "warn"), formatFingering(p.frets));
      if (i) assert.equal(p.shape, NECK_ORDER[(NECK_ORDER.indexOf(ps[i - 1].shape) + 1) % 5]);
    });
    assert.equal(ps[5].base, ps[0].base + 12);
  }
});

test("neighbouring shapes pivot on a shared root, always on the same string", () => {
  const STRING = { C: 1, A: 3, G: 0, E: 2, D: 4 };
  for (const pc of ALL) {
    const ps = positions(pc);
    for (let i = 0; i < 5; i++) {
      const p = pivot(ps[i], ps[i + 1]);
      assert.equal(p.string, STRING[ps[i].shape]);
      assert.equal(toneAt(pc, p.string, p.fret), 0);
    }
  }
});

test("C major: the five positions and their pivots", () => {
  const ps = positions(0);
  assert.deepEqual(ps.map((p) => p.shape).join(""), "CAGEDC");
  assert.deepEqual(ps.map((p) => p.base), [0, 3, 5, 8, 10, 12]);
  assert.deepEqual(ps.slice(0, 5).map((p, i) => pivot(p, ps[i + 1]).fret), [3, 5, 8, 10, 13]);
});

test("4ths in position: each root is a 4th up and every grip stays inside four frets", () => {
  for (const pc of ALL) {
    for (const start of positions(pc)) {
      const run = fourthsInPosition(start);
      assert.equal(run.length, { C: 3, A: 6, G: 4, E: 7, D: 5 }[start.shape]);
      run.forEach((g, i) => {
        if (i) assert.equal((g.rootPc - run[i - 1].rootPc + 12) % 12, 5);
        for (const f of g.frets) if (f !== null) assert.ok(f >= start.base && f < start.base + HAND);
        assert.ok(!playabilityWarnings(g.frets).some((w) => w.level === "warn"), formatFingering(g.frets));
      });
    }
  }
});

test("4ths from the E shape at the 5th fret", () => {
  const run = fourthsInPosition(shapeAt("E", 5));
  assert.equal(run.map((g) => g.shape).join(""), "EADGCEA");
  assert.deepEqual(fourthsNames(run), ["A", "D", "G", "C", "F", "Bb", "Eb"]);
  assert.deepEqual(fourthsNames(fourthsInPosition(shapeAt("E", 9))), ["Db", "Gb", "B", "E", "A", "D", "G"]);
});
