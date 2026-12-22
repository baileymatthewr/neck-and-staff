/**
 * Colours the interactive pages draw with (SVG grips, staves, the harmonic string).
 * Keep in step with the CSS variables in app/globals.css. Exported chord-box
 * images use the themes in lib/diagram.ts instead.
 */
export const ACCENT = "#a0552a"; // --accent: copper brown, 3.2:1 against INK so the two dot colours stay apart
export const INK = "#1a1a1a";
export const NECK = "#f8f6f3"; // the fretted part of the drawn string
export const NECK_BODY = "#eee9e3"; // past the last fret, over the body
export const FRET_LINE = "#b0a89f";
export const CHART_GRID = "#dfdad4";
export const CHART_TRACK = "#efebe7";
