"use client";

import { useEffect, useRef } from "react";
import { type LineNote, toStaff } from "@/lib/pianoLines";
import { renderNeckMap } from "@/lib/neckMap";
import { ACCENT, INK } from "@/lib/palette";
import { renderSequenceSvg } from "@/lib/staff";
import { display } from "@/components/barry/GripCard";

const FAINT = { fill: "#e4dfd9", text: "#6b6560" };

const isTonic = (nt: LineNote) => nt.step % 7 === 0;

/** A line of single notes on the staff, a new system every 16 notes. Tonics are copper unless `copper` says otherwise. */
export function LineStaff({ notes, copper = isTonic, perLine = 16 }: { notes: LineNote[]; copper?: (nt: LineNote) => boolean; perLine?: number }) {
  const rows = Array.from({ length: Math.ceil(notes.length / perLine) }, (_, i) => notes.slice(i * perLine, (i + 1) * perLine));
  // Don't leave the last note alone on a line of its own.
  if (rows.length > 1 && rows[rows.length - 1].length === 1) rows[rows.length - 2].push(...rows.pop()!);
  return (
    <div className="pl-staves">
      {rows.map((row, i) => {
        const { svg } = renderSequenceSvg(
          row.map(toStaff),
          (k) => (copper(row[k]) ? ACCENT : INK),
          { ink: INK, background: "#ffffff", root: ACCENT },
          1.5,
        );
        return <div key={i} dangerouslySetInnerHTML={{ __html: svg }} />;
      })}
    </div>
  );
}

/** The position on the neck: notes the exercise uses are solid, the rest of the scale is pale. */
export function PositionNeck({
  scale,
  used,
  from,
  to,
  fingers,
  copper = isTonic,
}: {
  scale: LineNote[];
  used: LineNote[];
  from: number;
  to: number;
  fingers: boolean;
  copper?: (nt: LineNote) => boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  // On a narrow screen the neck scrolls sideways; bring the hand's position into view.
  useEffect(() => {
    const el = box.current;
    if (el) el.scrollLeft = (Math.max(0, from - 1) / 15) * el.scrollWidth - 20;
  }, [from]);
  const { svg } = renderNeckMap({
    maxFret: 15,
    background: "#ffffff",
    shade: { from, to, fill: "#f3e4d8" },
    markAt: (string, fret) => {
      const nt = scale.find((x) => x.string === string && x.fret === fret);
      if (!nt) return null;
      const label = fingers ? String(nt.finger) : display(nt.name);
      if (!used.includes(nt)) return { label, ...FAINT };
      return { label, fill: copper(nt) ? ACCENT : INK, text: "#ffffff" };
    },
  });
  return <div ref={box} className="bh-neck" dangerouslySetInnerHTML={{ __html: svg.replace(/ width="[^"]+" height="[^"]+"/, ' width="100%"') }} />;
}

/** Direction and neck labels: the same two switches on every line exercise. */
export function LineToggles({ dir, show, set }: { dir: string; show: string; set: (k: "dir" | "show", v: string) => void }) {
  const toggle = (k: "dir" | "show", title: string, value: string, options: [string, string][]) => (
    <div className="field">
      <span className="tr-label" id={`pl-${k}-label`}>
        {title}
      </span>
      <div className="segmented" role="group" aria-labelledby={`pl-${k}-label`}>
        {options.map(([v, label]) => (
          <button key={v} type="button" className={value === v ? "on" : ""} aria-pressed={value === v} onClick={() => set(k, v)}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
  return (
    <>
      {toggle("dir", "Direction", dir, [["up", "Up"], ["down", "Down"]])}
      {toggle("show", "On the neck", show, [["fingers", "Fingers"], ["notes", "Note names"]])}
    </>
  );
}

export const validToggle = (k: string, v: string) =>
  k === "dir" ? v === "up" || v === "down" : k === "show" ? v === "fingers" || v === "notes" : false;
