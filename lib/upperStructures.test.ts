import assert from "node:assert/strict";
import { test } from "node:test";
import { type Fingering, STANDARD_TUNING, formatFingering, planFingering } from "./music.ts";
import {
  CADENCE, type ChordQuality, QUALITIES, REBASS, SHELLS, STRUCTURES, type ShellId, buildOn, bassName, cadenceIn, shellGrip, shellsFor,
  slashGrip, triadPcs, triadRoot,
} from "./upperStructures.ts";

const ALL = Array.from({ length: 12 }, (_, pc) => pc);
const QS = Object.keys(QUALITIES) as ChordQuality[];
const IDS = Object.keys(SHELLS) as ShellId[];
const SEMIS: Record<string, number> = {
  R: 0, "♭9": 1, "9": 2, "♯9": 3, "♭3": 3, "3": 4, "11": 5, "♯11": 6, "♭5": 6, "5": 7, "♯5": 8, "♭13": 8, "13": 9, "♭7": 10, "7": 11,
};
const pcAt = (frets: Fingering, s: number) => (STANDARD_TUNING[s] + frets[s]!) % 12;
const sorted = (xs: number[]) => [...xs].sort((a, b) => a - b);
const handOk = (f: Fingering) => {
  const plan = planFingering(f);
  assert.ok(!plan.overflow && plan.thumbStrings.length === 0, formatFingering(f));
};

test("each triad's listed tones match its notes, and it adds at least one tension", () => {
  for (const q of QS) {
    const chord = [0, QUALITIES[q].third, 7, QUALITIES[q].seventh];
    for (const s of STRUCTURES[q]) {
      const pcs = triadPcs(s.semis, s.kind);
      assert.deepEqual(s.tones.map((t) => SEMIS[t]), pcs, `${q} ${s.id}`);
      assert.ok(pcs.some((pc) => !chord.includes(pc)), `${q} ${s.id}`);
    }
  }
});

test("built grips keep the 3rd and 7th still, with the triad on the top three strings", () => {
  for (const q of QS) for (const root of ALL) {
    const reached = new Set<string>();
    for (const id of IDS) {
      const shell = shellGrip(root, q, id);
      for (const s of STRUCTURES[q]) {
        const b = buildOn(shell, id, root, s);
        if (!b) continue;
        reached.add(s.id);
        for (const string of [SHELLS[id].third, SHELLS[id].seventh]) assert.equal(b.frets[string], shell[string]);
        assert.equal((pcAt(b.frets, SHELLS[id].third) - root + 12) % 12, QUALITIES[q].third);
        assert.equal((pcAt(b.frets, SHELLS[id].seventh) - root + 12) % 12, QUALITIES[q].seventh);
        assert.deepEqual(sorted([3, 4, 5].map((x) => pcAt(b.frets, x))), sorted(triadPcs(root + s.semis, s.kind)));
        handOk(b.frets);
      }
    }
    // Only II over a major 7th can be out of reach (it needs an open string); the page offers it as a slash chord.
    for (const s of STRUCTURES[q]) assert.ok(reached.has(s.id) || (q === "maj7" && s.id === "II"), `${q} ${s.id} ${root}`);
    assert.ok(shellsFor(root, q).includes("654"));
  }
});

test("C7: well-known grips turn out to be upper structures", () => {
  const on = (id: ShellId, s: string) => formatFingering(buildOn(shellGrip(0, "dom7", id), id, 0, STRUCTURES.dom7.find((x) => x.id === s)!)!.frets);
  assert.equal(on("543", "bIII"), "x32343");
  assert.equal(on("543", "v"), "x32333");
  assert.equal(on("654", "II"), "x78775");
  assert.equal(on("643", "VI"), "8-x-8-9-10-9");
});

test("every triad has a playable slash grip over its chord root and over each new bass note", () => {
  for (const root of ALL) {
    for (const q of QS) for (const s of STRUCTURES[q]) {
      const f = slashGrip(triadPcs(root + s.semis, s.kind), root, [7, 7, 7]);
      assert.ok(f, `${q} ${s.id} ${root}`);
      handOk(f);
    }
    for (const kind of ["major", "minor"] as const) for (const r of REBASS[kind]) {
      const f = slashGrip(triadPcs(root, kind), (root + r.semis) % 12, [7, 7, 7]);
      assert.ok(f, `${kind} ${r.semis} ${root}`);
      const low = f.findIndex((x) => x !== null);
      assert.equal(pcAt(f, low), (root + r.semis) % 12);
      assert.deepEqual(r.tones.split(" ").map((t) => SEMIS[t]), triadPcs(-r.semis, kind));
    }
  }
});

test("the slash-chord ii–V–I spells the right chords in every key", () => {
  for (const key of ALL) {
    cadenceIn(key).forEach((f, i) => {
      const c = CADENCE[i];
      const low = f.findIndex((x) => x !== null);
      assert.equal(pcAt(f, low), (key + c.bass) % 12);
      assert.deepEqual(sorted([3, 4, 5].map((x) => pcAt(f, x))), sorted(triadPcs(key + c.triad, "major")));
      for (const x of f) if (x !== null) assert.ok(x >= 1 && x <= 16);
      handOk(f);
    });
  }
});

test("triad names are spelled from the chord", () => {
  const name = (root: string, q: ChordQuality, id: string) => triadRoot(root, STRUCTURES[q].find((s) => s.id === id)!);
  assert.equal(name("C", "dom7", "bV"), "Gb");
  assert.equal(name("E", "dom7", "II"), "F#");
  assert.equal(name("C#", "m7", "IV"), "F#");
  assert.equal(name("Db", "dom7", "bVI"), "A");
  assert.equal(bassName("C#", "minor", 6, "dom7"), "F#");
  assert.equal(bassName("E", "major", 6, "dom7"), "F#");
  assert.equal(bassName("D", "major", 10, "maj7"), "Bb");
  assert.equal(bassName("Gb", "major", 11, "maj7"), "B");
});
