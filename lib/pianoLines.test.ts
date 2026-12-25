import assert from "node:assert/strict";
import { test } from "node:test";
import { KEYS } from "./barryHarris.ts";
import { STANDARD_TUNING, formatFingering } from "./music.ts";
import { INTERVALS, type IntervalId, LINE_PATTERNS, TOP_STEP, brokenSteps, dyadsUp, lowStrings, positionScale, toStaff } from "./pianoLines.ts";
import { keyScale } from "./triads.ts";

const IDS = Object.keys(INTERVALS) as IntervalId[];

test("two octaves of every major scale fit in four frets, one finger per fret", () => {
  for (const key of KEYS) {
    const { from, to, notes } = positionScale(key);
    assert.equal(to - from, 3);
    const scale = keyScale(key, "major");
    notes.forEach((n, i) => {
      assert.ok(n.string >= 0 && n.fret >= from && n.fret <= to, `${key} ${i}`);
      assert.equal(STANDARD_TUNING[n.string] + n.fret, n.midi);
      assert.equal(n.midi % 12, scale[i % 7].pc);
      assert.equal(n.name, scale[i % 7].name);
      assert.ok(n.finger >= (n.fret === 0 ? 0 : 1) && n.finger <= 4);
      assert.equal(toStaff(n).midi, n.midi);
      if (i) assert.ok(n.midi > notes[i - 1].midi);
    });
    assert.equal(notes[14].midi - notes[0].midi, 24);
  }
});

test("line patterns stay in the position and end on the tonic coming down", () => {
  for (const p of LINE_PATTERNS) {
    for (const s of [...p.up, ...p.down]) assert.ok(s >= 0 && s <= TOP_STEP, p.id);
    assert.equal(p.up[0], 0);
    assert.equal(p.down.at(-1), 0);
  }
  const { notes } = positionScale("C");
  const hanon = LINE_PATTERNS.find((p) => p.id === "hanon")!;
  assert.equal(hanon.up.slice(0, 16).map((s) => notes[s].name).join(""), "CEFGAGFEDFGABAGF");
});

test("broken intervals alternate a scale note with the one that far above it", () => {
  assert.deepEqual(brokenSteps("3").slice(0, 6), [0, 2, 1, 3, 2, 4]);
  for (const id of IDS) {
    const s = brokenSteps(id);
    assert.ok(Math.max(...s) <= TOP_STEP);
    for (let i = 0; i < s.length; i += 2) assert.equal(s[i + 1] - s[i], INTERVALS[id].steps);
  }
});

test("both together: eight in a row in every key, on every pair of strings, easy to hold", () => {
  for (const key of KEYS) for (const id of IDS) for (const low of lowStrings(id)) {
    const row = dyadsUp(key, id, low);
    assert.equal(row.length, 8, `${key} ${id} ${low}`);
    row.forEach((d, i) => {
      assert.ok(d.size, `${key} ${id}: ${d.high.midi - d.low.midi}`);
      assert.ok(Math.abs(d.low.fret - d.high.fret) <= 3);
      if (i) assert.equal((d.low.step - row[i - 1].low.step + 7) % 7, 1);
    });
    assert.equal(row[7].low.midi - row[0].low.midi, 12);
  }
  assert.deepEqual(dyadsUp("C", "3", 3).map((d) => formatFingering(d.frets)).slice(0, 3), ["xxx55x", "xxx76x", "xxx98x"]);
});
