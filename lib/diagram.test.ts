import { test } from "node:test";
import assert from "node:assert/strict";
import { type Fingering, parseFingering, planFingering } from "./music.ts";
import { DEFAULT_OPTIONS, type Rotation, parseRotation, renderChordSvg, rotate } from "./diagram.ts";

const p = (s: string) => parseFingering(s) as Fingering;
const render = (shape: string, rotation: Rotation, extra = {}) =>
  renderChordSvg(p(shape), planFingering(p(shape)).fingers, { ...DEFAULT_OPTIONS, rotation, ...extra });

/** Tuning letters in drawing order, with their positions. */
function tuningLabels(svg: string) {
  return [...svg.matchAll(/<text x="([\d.]+)" y="([\d.]+)"[^>]*fill-opacity="0.65">([^<]+)<\/text>/g)].map((m) => ({
    x: Number(m[1]),
    y: Number(m[2]),
    name: m[3],
  }));
}

test("rotate steps a quarter turn either way and wraps around", () => {
  assert.equal(rotate(0, 1), 90);
  assert.equal(rotate(90, 1), 180);
  assert.equal(rotate(270, 1), 0);
  assert.equal(rotate(0, -1), 270);
  assert.equal(rotate(180, -1), 90);
  assert.equal(parseRotation("90"), 90);
  assert.equal(parseRotation("45"), 0);
  assert.equal(parseRotation(null), 0);
});

test("a sideways box swaps width and height", () => {
  const long = { minRows: 7 };
  const up = render("x32010", 0, long);
  const cw = render("x32010", 90, long);
  const ccw = render("x32010", 270, long);
  assert.ok(up.height > up.width);
  assert.ok(cw.width > cw.height);
  assert.equal(cw.width, ccw.width);
  assert.equal(cw.height, ccw.height);
  // Upside down keeps the upright size.
  const flip = render("x32010", 180, long);
  assert.equal(flip.width, up.width);
  assert.equal(flip.height, up.height);
});

test("text is never turned, whichever way the box faces", () => {
  for (const r of [0, 90, 180, 270] as Rotation[]) {
    const { svg } = render("x-10-12-12-12-x", r, { title: "D", bottomLabel: "note" });
    assert.ok(!/rotate\(|transform=/.test(svg), `rotation ${r}`);
  }
});

test("tuning letters follow the strings around", () => {
  const order = (r: Rotation) => tuningLabels(render("000000", r).svg);
  // Upright: low E on the left, in one row.
  const up = order(0);
  assert.deepEqual(up.map((l) => l.name).join(" "), "E A D G B E");
  assert.ok(up[0].x < up[5].x && up[0].y === up[5].y);
  // Clockwise: nut on the right, so the letters stand in a column right of the grid, low E on top.
  const cw = order(90);
  assert.ok(cw[0].x === cw[5].x && cw[0].y < cw[5].y);
  // Counter-clockwise: nut on the left, high e on top (like tab).
  const ccw = order(270);
  assert.ok(ccw[0].x === ccw[5].x && ccw[0].y > ccw[5].y);
  assert.ok(ccw[0].x < cw[0].x);
});

test("everything stays inside the picture when sideways", () => {
  for (const r of [90, 180, 270] as Rotation[]) {
    const { svg, width, height } = render("x-10-12-12-12-x", r, { title: "D", bottomLabel: "interval", root: 2 });
    for (const m of svg.matchAll(/<(?:text|circle) (?:x|cx)="(-?[\d.]+)" (?:y|cy)="(-?[\d.]+)"/g)) {
      const x = Number(m[1]);
      const y = Number(m[2]);
      assert.ok(x >= 0 && x <= width && y >= 0 && y <= height, `rotation ${r}: ${m[0]}`);
    }
  }
});
