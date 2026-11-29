/**
 * Renders a chord box as a standalone SVG string. The same string is used for the
 * on-screen preview and for downloads, so what you see is exactly what you export.
 */
import {
  type Barre,
  type Fingering,
  type Fingers,
  DOUBLE_INLAYS,
  SINGLE_INLAYS,
  STRING_COUNT,
  fretWindow,
  intervalName,
  type Tuning,
  midiAt,
  pitchClassName,
} from "./music.ts";
import { STANDARD, tuningLetters } from "./tuning.ts";

export type DotLabel = "none" | "finger" | "note" | "interval";

export interface DiagramColors {
  /** Lines, markers and text. */
  ink: string;
  /** Background, or null for transparent. */
  background: string | null;
  dot: string;
  dotText: string;
  /** Fill for root-note dots when highlightRoot is on. */
  root: string;
}

export interface DiagramOptions {
  title: string;
  /** Smallest number of fret rows to draw; grows automatically to fit the shape. */
  minRows: number;
  dotLabel: DotLabel;
  bottomLabel: DotLabel;
  barre: Barre | null;
  leftHanded: boolean;
  /** Clockwise turn of the whole box; text stays upright. Upright (0) if omitted. */
  rotation?: Rotation;
  highlightRoot: boolean;
  /** Small fret-marker dots (3, 5, 7, 9, double 12…) as on a real neck. */
  inlays: boolean;
  /** Root pitch class for intervals / highlighting, or null if unknown. */
  root: number | null;
  preferFlats: boolean;
  /** Optional spelling per pitch class (index 0–11); overrides preferFlats. */
  pcNames?: string[];
  /** Open-string notes, low → high (standard if omitted). Always printed above the strings. */
  tuning?: Tuning;
  colors: DiagramColors;
  fontFamily: string;
}

export const THEMES: Record<string, DiagramColors> = {
  classic: { ink: "#1a1a1a", background: "#ffffff", dot: "#1a1a1a", dotText: "#ffffff", root: "#c2410c" },
  transparent: { ink: "#1a1a1a", background: null, dot: "#1a1a1a", dotText: "#ffffff", root: "#c2410c" },
  dark: { ink: "#f2efe8", background: "#17171a", dot: "#f2efe8", dotText: "#17171a", root: "#fb923c" },
  darkTransparent: { ink: "#f2efe8", background: null, dot: "#f2efe8", dotText: "#17171a", root: "#fb923c" },
  ink: { ink: "#1e2a44", background: "#f7f3ea", dot: "#1e2a44", dotText: "#f7f3ea", root: "#b4442c" },
};

export const DEFAULT_OPTIONS: DiagramOptions = {
  title: "",
  minRows: 4,
  dotLabel: "finger",
  bottomLabel: "none",
  barre: null,
  leftHanded: false,
  inlays: true,
  highlightRoot: false,
  root: null,
  preferFlats: false,
  colors: THEMES.classic,
  fontFamily: "Helvetica, Arial, sans-serif",
};

// Geometry, in SVG user units.
const STRING_GAP = 22;
const FRET_GAP = 28;
const DOT_R = 9;
const SIDE_PAD = 42; // room for the "12fr" label clear of a dot on the outer string
const MARKER_H = 22;
const TUNING_H = 14;
const NUT_H = 5;

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function n(v: number): string {
  return Number(v.toFixed(2)).toString();
}

export interface RenderedDiagram {
  svg: string;
  width: number;
  height: number;
}

export interface DiagramBody {
  content: string;
  width: number;
  height: number;
}

export function renderChordSvg(
  frets: Fingering,
  fingers: Fingers,
  opts: DiagramOptions,
  scale = 1,
): RenderedDiagram {
  const body = renderChordBody(frets, fingers, opts);
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${n(body.width * scale)}" height="${n(body.height * scale)}" viewBox="0 0 ${body.width} ${body.height}">` +
    (opts.title.trim() ? `<title>${esc(opts.title.trim())}</title>` : "") +
    body.content +
    `</svg>`;
  return { svg, width: body.width * scale, height: body.height * scale };
}

/** Clockwise turn of the chord box, in degrees. 0 is the usual upright box with the nut on top. */
export type Rotation = 0 | 90 | 180 | 270;

export const ROTATION_LABELS: Record<Rotation, string> = {
  0: "Upright (nut on top)",
  90: "Nut on the right, low E on top",
  180: "Upside down (nut at the bottom)",
  270: "Nut on the left, high e on top",
};

/** Turn a rotation one quarter clockwise (+1) or counter-clockwise (−1). */
export function rotate(r: Rotation, quarterTurns: number): Rotation {
  return ((((r + quarterTurns * 90) % 360) + 360) % 360) as Rotation;
}

export function parseRotation(s: string | null | undefined): Rotation {
  const v = Number(s);
  return v === 90 || v === 180 || v === 270 ? v : 0;
}

/**
 * Inner SVG markup for the chord box (no outer <svg>), in its own coordinate space.
 *
 * The box is laid out upright in "box" coordinates (u across the strings, v down the neck) and
 * every point is then mapped through the rotation. Text is placed at the mapped point but never
 * turned, so the box can lie on its side and still read normally.
 */
export function renderChordBody(frets: Fingering, fingers: Fingers, opts: DiagramOptions): DiagramBody {
  const { colors, fontFamily } = opts;
  const rotation: Rotation = opts.rotation ?? 0;
  const sideways = rotation === 90 || rotation === 270;
  const win = fretWindow(frets, opts.minRows);
  const showNut = win.start === 1;

  // On its side, the strings run left–right, so the padding across them is vertical and can be
  // tighter, while note names beside the nut and past the last fret need more width.
  const sidePad = sideways ? 26 : SIDE_PAD;
  const tuningH = sideways ? 20 : TUNING_H;
  const gridW = (STRING_COUNT - 1) * STRING_GAP;
  const gridH = win.count * FRET_GAP;
  const titleH = opts.title.trim() ? 36 : 8;
  const bottomH = opts.bottomLabel !== "none" ? (sideways ? 34 : 24) : 10;

  // Upright box, without the title.
  const boxW = sidePad * 2 + gridW;
  const gridTop = tuningH + MARKER_H;
  const boxH = gridTop + gridH + bottomH;
  const tuning = opts.tuning ?? STANDARD;

  const outW = sideways ? boxH : boxW;
  const outH = sideways ? boxW : boxH;
  const width = outW;
  const height = titleH + outH;

  /** Box coordinates → output coordinates. */
  const P = (u: number, v: number): [number, number] => {
    const [x, y] =
      rotation === 90 ? [boxH - v, u] : rotation === 180 ? [boxW - u, boxH - v] : rotation === 270 ? [v, boxW - u] : [u, v];
    return [x, y + titleH];
  };
  /** Box direction → output direction. */
  const D = (du: number, dv: number): [number, number] =>
    rotation === 90 ? [-dv, du] : rotation === 180 ? [-du, -dv] : rotation === 270 ? [dv, -du] : [du, dv];

  const uOf = (s: number) => sidePad + (opts.leftHanded ? STRING_COUNT - 1 - s : s) * STRING_GAP;
  const vOfFret = (f: number) => gridTop + (f - win.start + 0.5) * FRET_GAP;

  const labelFor = (s: number, kind: DotLabel): string => {
    const f = frets[s];
    if (f === null || kind === "none") return "";
    const pc = midiAt(s, f, tuning) % 12;
    if (kind === "finger") return fingers[s] ? String(fingers[s]) : "";
    if (kind === "note") return opts.pcNames?.[pc] ?? pitchClassName(pc, opts.preferFlats);
    if (kind === "interval") return opts.root === null ? "" : intervalName(pc, opts.root);
    return "";
  };
  const isRoot = (s: number) => {
    const f = frets[s];
    return opts.highlightRoot && opts.root !== null && f !== null && midiAt(s, f, tuning) % 12 === opts.root;
  };

  const parts: string[] = [];
  const font = `font-family="${esc(fontFamily)}"`;

  const line = (u1: number, v1: number, u2: number, v2: number, attrs: string) => {
    const [x1, y1] = P(u1, v1);
    const [x2, y2] = P(u2, v2);
    parts.push(`<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" ${attrs}/>`);
  };
  const rect = (u1: number, v1: number, u2: number, v2: number, attrs: string) => {
    const [xa, ya] = P(u1, v1);
    const [xb, yb] = P(u2, v2);
    const x = Math.min(xa, xb);
    const y = Math.min(ya, yb);
    parts.push(`<rect x="${n(x)}" y="${n(y)}" width="${n(Math.abs(xb - xa))}" height="${n(Math.abs(yb - ya))}" ${attrs}/>`);
  };
  /** Upright text centred on a box point. */
  const centredText = (u: number, v: number, size: number, label: string, attrs: string) => {
    const [x, y] = P(u, v);
    return `<text x="${n(x)}" y="${n(y + size * 0.35)}" text-anchor="middle" ${font} font-size="${size}" ${attrs}>${esc(label)}</text>`;
  };
  /**
   * Upright text just outside a box point, pushed away along a box direction. Whichever way that
   * direction ends up pointing on screen, the text's near edge sits `gap` from the point.
   */
  const outsideText = (u: number, v: number, du: number, dv: number, gap: number, size: number, label: string, attrs: string) => {
    const [x0, y0] = P(u, v);
    const [dx, dy] = D(du, dv);
    let x = x0 + dx * gap;
    let y = y0 + dy * gap;
    let anchor = "middle";
    if (dx < 0) anchor = "end";
    else if (dx > 0) anchor = "start";
    if (dy === 0) y += size * 0.35;
    else if (dy > 0) y += size * 0.72;
    return `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" ${font} font-size="${size}" ${attrs}>${esc(label)}</text>`;
  };

  if (colors.background) {
    parts.push(`<rect width="${n(width)}" height="${n(height)}" fill="${colors.background}"/>`);
  }

  // Title: always across the top, whichever way the box faces.
  if (opts.title.trim()) {
    parts.push(
      `<text x="${n(width / 2)}" y="26" text-anchor="middle" ${font} font-size="21" font-weight="700" fill="${colors.ink}">${esc(opts.title.trim())}</text>`,
    );
  }

  // Frets (across the strings)
  for (let i = 0; i <= win.count; i++) {
    const v = gridTop + i * FRET_GAP;
    line(sidePad, v, sidePad + gridW, v, `stroke="${colors.ink}" stroke-width="1.5" stroke-linecap="square"`);
  }
  // Nut
  if (showNut) {
    rect(sidePad - 0.75, gridTop - NUT_H, sidePad + gridW + 0.75, gridTop + 0.75, `fill="${colors.ink}"`);
  } else {
    // Starting fret label beside the first row, outside the bass string (treble side if left-handed).
    const edgeU = opts.leftHanded ? sidePad + gridW : sidePad;
    parts.push(
      outsideText(edgeU, vOfFret(win.start), opts.leftHanded ? 1 : -1, 0, DOT_R + 3, 13, `${win.start}fr`, `font-weight="600" fill="${colors.ink}"`),
    );
  }
  // Fret markers, drawn under everything else: single dots between the D and G strings,
  // double dots between A–D and G–B, like the inlays on a real neck.
  if (opts.inlays) {
    for (let f = win.start; f < win.start + win.count; f++) {
      const v = vOfFret(f);
      const us = DOUBLE_INLAYS.has(f)
        ? [sidePad + 1.5 * STRING_GAP, sidePad + 3.5 * STRING_GAP]
        : SINGLE_INLAYS.has(f)
          ? [sidePad + 2.5 * STRING_GAP]
          : [];
      for (const u of us) {
        // Like a fingertip on a real neck, a note dot right beside the marker hides it.
        const hidden = frets.some((fr, st) => fr === f && Math.abs(uOf(st) - u) < DOT_R + 4);
        if (!hidden) {
          const [cx, cy] = P(u, v);
          parts.push(`<circle cx="${n(cx)}" cy="${n(cy)}" r="2.6" fill="${colors.ink}" fill-opacity="0.28"/>`);
        }
      }
    }
  }

  // Strings, bass strings slightly heavier.
  for (let s = 0; s < STRING_COUNT; s++) {
    const u = uOf(s);
    const w = 1.1 + (STRING_COUNT - 1 - s) * 0.18;
    line(u, gridTop, u, gridTop + gridH, `stroke="${colors.ink}" stroke-width="${n(w)}"`);
  }

  // Tuning: the open-string note names, always shown, beyond the open/muted markers.
  tuningLetters(tuning).forEach((name, s) => {
    const label = name.replace("#", "♯").replace(/(?<=[A-G])b/, "♭");
    parts.push(centredText(uOf(s), tuningH / 2 + 0.5, 10.5, label, `font-weight="600" fill="${colors.ink}" fill-opacity="0.65"`));
  });

  // Open / muted markers
  const markerV = gridTop - (showNut ? NUT_H : 0) - MARKER_H / 2 + 1;
  for (let s = 0; s < STRING_COUNT; s++) {
    const [x, y] = P(uOf(s), markerV);
    const f = frets[s];
    if (f === null) {
      const d = 5;
      parts.push(
        `<path d="M${n(x - d)} ${n(y - d)}L${n(x + d)} ${n(y + d)}M${n(x + d)} ${n(y - d)}L${n(x - d)} ${n(y + d)}" stroke="${colors.ink}" stroke-width="1.8" stroke-linecap="round"/>`,
      );
    } else if (f === 0) {
      const stroke = isRoot(s) ? colors.root : colors.ink;
      parts.push(
        `<circle cx="${n(x)}" cy="${n(y)}" r="5.5" fill="none" stroke="${stroke}" stroke-width="${isRoot(s) ? 2.4 : 1.8}"/>`,
      );
    }
  }

  const dotText = (u: number, v: number, label: string, fill: string) =>
    label ? centredText(u, v, label.length > 1 ? 10.5 : 12, label, `font-weight="700" fill="${fill}"`) : "";
  /** A rounded bar covering several strings on one fret (finger or thumb barre). */
  const bar = (fromString: number, toString: number, fret: number) => {
    const ua = uOf(fromString);
    const ub = uOf(toString);
    const u1 = Math.min(ua, ub) - DOT_R;
    const u2 = Math.max(ua, ub) + DOT_R;
    const v = vOfFret(fret);
    rect(u1, v - DOT_R, u2, v + DOT_R, `rx="${DOT_R}" fill="${colors.dot}"`);
    return { u: (u1 + u2) / 2, v };
  };

  // Barre
  const barre = opts.barre;
  const onBarre = (s: number) =>
    !!barre && s >= barre.fromString && s <= barre.toString && frets[s] === barre.fret;
  if (barre) {
    const mid = bar(barre.fromString, barre.toString, barre.fret);
    if (opts.dotLabel === "finger") {
      const f = fingers[barre.fromString] ?? fingers[barre.toString];
      if (f) parts.push(dotText(mid.u, mid.v, String(f), colors.dotText));
    }
  }

  // Thumb barre: adjacent strings both fretted by the thumb on the same fret.
  let thumbRun: number[] = [];
  for (let st = 0; st < STRING_COUNT && thumbRun.length < 2; st++) {
    const f = frets[st];
    const isThumb = fingers[st] === "T" && f !== null && f > 0;
    const continues = isThumb && thumbRun.length > 0 && frets[thumbRun[0]] === f;
    thumbRun = continues ? [...thumbRun, st] : isThumb ? [st] : [];
  }
  // Extend the run as far as it goes.
  for (let st = (thumbRun[thumbRun.length - 1] ?? STRING_COUNT) + 1; thumbRun.length >= 2 && st < STRING_COUNT; st++) {
    if (fingers[st] === "T" && frets[st] === frets[thumbRun[0]]) thumbRun.push(st);
    else break;
  }
  const onThumbBarre = (st: number) => thumbRun.length >= 2 && thumbRun.includes(st);
  if (thumbRun.length >= 2) {
    const mid = bar(thumbRun[0], thumbRun[thumbRun.length - 1], frets[thumbRun[0]] as number);
    if (opts.dotLabel === "finger") parts.push(dotText(mid.u, mid.v, "T", colors.dotText));
  }

  // Fretted dots
  for (let s = 0; s < STRING_COUNT; s++) {
    const f = frets[s];
    if (f === null || f === 0) continue;
    const u = uOf(s);
    const v = vOfFret(f);
    const root = isRoot(s);
    const covered = onBarre(s) || onThumbBarre(s);
    if (!covered || root) {
      const [cx, cy] = P(u, v);
      parts.push(`<circle cx="${n(cx)}" cy="${n(cy)}" r="${DOT_R}" fill="${root ? colors.root : colors.dot}"/>`);
    }
    if (!(covered && opts.dotLabel === "finger")) {
      parts.push(dotText(u, v, labelFor(s, opts.dotLabel), colors.dotText));
    }
  }

  // Labels past the last fret
  if (opts.bottomLabel !== "none") {
    for (let s = 0; s < STRING_COUNT; s++) {
      const label = labelFor(s, opts.bottomLabel);
      if (!label) continue;
      parts.push(outsideText(uOf(s), gridTop + gridH, 0, 1, 8.5, 11.5, label, `font-weight="500" fill="${colors.ink}"`));
    }
  }

  return { content: parts.join(""), width, height };
}
