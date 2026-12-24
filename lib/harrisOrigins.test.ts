import assert from "node:assert/strict";
import { test } from "node:test";
import { CHROMATIC, DIMINISHED, ORIGINS, WHOLE_TONE, originChord, parentOf } from "./harrisOrigins.ts";

const pc = (n: string) => CHROMATIC.indexOf(n);
const sorted = (names: string[]) => names.map(pc).sort((a, b) => a - b);

test("the whole-tone scales and the diminished chords each use all twelve notes once", () => {
  assert.deepEqual(sorted(WHOLE_TONE.flat()), [...CHROMATIC.keys()]);
  assert.deepEqual(sorted(DIMINISHED.flatMap((d) => d.notes)), [...CHROMATIC.keys()]);
});

test("each diminished chord takes one tritone from each whole-tone scale", () => {
  for (const d of DIMINISHED) {
    for (const parent of [0, 1]) {
      const pair = d.notes.filter((n) => parentOf(n) === parent);
      assert.equal(pair.length, 2);
      assert.equal(pc(pair[1]) - pc(pair[0]), 6);
    }
  }
});

test("moving the listed notes a half step gives each home chord, and D°7 completes the scale", () => {
  for (const o of ORIGINS) {
    const moved = DIMINISHED[o.from].notes.map((n) => {
      const move = o.moves.find(([before]) => before === n);
      if (!move) return n;
      assert.equal(Math.abs(pc(move[1]) - pc(move[0])), 1);
      return move[1];
    });
    const { chord, scale } = originChord(o.type);
    assert.deepEqual(sorted(moved), sorted(chord), o.type);
    assert.deepEqual(sorted([...chord, ...DIMINISHED[2].notes]), sorted(scale), o.type);
  }
});
