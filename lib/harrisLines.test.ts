import { test } from "node:test";
import assert from "node:assert/strict";
import { KEYS, SCALES, STRING_SETS, type ScaleType, harmonize } from "./barryHarris.ts";
import { harrisPosition, scaleSteps, thirdSteps, thirdsTogether } from "./harrisLines.ts";
import { borrowNotes, brothers, familyGrips, familyMoves } from "./harrisFamily.ts";
import { STANDARD_TUNING, formatFingering, identifyChord, parseFingering, type Fingering } from "./music.ts";

const TYPES = Object.keys(SCALES) as ScaleType[];

test("every scale fits two octaves in one five-fret position, with a finger for each note", () => {
  for (const key of KEYS) {
    for (const type of TYPES) {
      const { from, to, notes } = harrisPosition(key, type);
      notes.forEach((nt, i) => {
        assert.ok(nt.string >= 0 && nt.fret >= from && nt.fret <= to, `${key} ${type} ${i}`);
        assert.ok(nt.finger <= 4 && (nt.finger > 0 || nt.fret === 0), `${key} ${type} finger`);
        const prev = notes[i - 1];
        if (prev) assert.ok(nt.midi > prev.midi && nt.string >= prev.string);
        if (prev && prev.string === nt.string) assert.ok(nt.finger > prev.finger, `${key} ${type} fingers cross at ${i}`);
      });
    }
  }
});

test("single notes and 3rds run over one or two octaves", () => {
  const at = (steps: number[]) => steps.map((k) => harrisPosition("C", "major6").notes[k].name).join(" ");
  assert.equal(at(scaleSteps(1)), "C D E F G Ab A B C");
  assert.equal(at(thirdSteps(1)), "C E D F E G F Ab G A Ab B A C B D C E");
  assert.equal(Math.max(...thirdSteps(2)), 16);
});

test("3rds together: nine pairs, both notes from one chord", () => {
  for (const key of KEYS) for (const type of TYPES) for (let low = 0; low < 5; low++) {
    const row = thirdsTogether(key, type, low);
    assert.equal(row.length, 9, `${key} ${type} ${low}`);
    for (const d of row) {
      assert.ok(d.size, `${key} ${type} ${low}`);
      assert.equal(d.low.step % 2, d.high.step % 2);
    }
  }
  assert.deepEqual(thirdsTogether("C", "major6", 1).slice(0, 5).map((d) => formatFingering(d.frets)), ["x32xxx", "x53xxx", "x75xxx", "x86xxx", "x-10-7-x-x-x"]);
});

test("the brothers and sisters of G7", () => {
  const four = brothers("C");
  assert.deepEqual(four.map((b) => b.root), ["G", "Bb", "Db", "E"]);
  assert.deepEqual(four.map((b) => b.from), ["Ab", "B", "D", "F"]);
  assert.deepEqual(four[2].tones.map((t) => `${t.name} ${t.over}`), ["Db ♭5", "F ♭7", "Ab ♭9", "Cb 3"]);
  assert.deepEqual(four[3].tones.map((t) => `${t.name} ${t.over}`), ["E 13", "G# ♭9", "B 3", "D 5"]);
  assert.equal(brothers("F#")[0].root, "C#");
});

test("each brother is one fret from the diminished grip and really is that dominant", () => {
  for (const key of KEYS) for (const type of TYPES) for (const set of STRING_SETS) {
    const grips = familyGrips(key, type, set);
    assert.ok(grips.length > 0, `${key} ${type} ${set.id}`);
    for (const g of grips) for (const m of familyMoves(key, type, set, g.frets)) {
      const pcs = m.frets.flatMap((f, s) => (f === null ? [] : [(STANDARD_TUNING[s] + f) % 12])).sort((a, b) => a - b);
      assert.deepEqual(pcs, [0, 4, 7, 10].map((x) => (m.brother.pc + x) % 12).sort((a, b) => a - b));
      assert.ok(m.home.home);
    }
  }
});

test("borrowing swaps one note for its diminished neighbour", () => {
  const got = borrowNotes("C", "major6", parseFingering("xx5555") as Fingering);
  assert.ok(got.some((b) => b.from === "A" && b.to === "B" && b.dir === "up" && formatFingering(b.frets) === "xx5557"));
  // C6 with B in place of A is Cmaj7.
  assert.ok(identifyChord(parseFingering("xx5557") as Fingering).some((m) => m.name.startsWith("Cmaj7")));
  for (const key of KEYS) for (const type of TYPES) for (const set of STRING_SETS)
    for (const c of harmonize(key, type, set).filter((x) => x.home)) assert.ok(borrowNotes(key, type, c.frets).length >= 2, `${key} ${type} ${formatFingering(c.frets)}`);
});
