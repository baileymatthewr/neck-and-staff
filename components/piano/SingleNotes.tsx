"use client";

import { useMemo } from "react";
import { KEYS } from "@/lib/barryHarris";
import { LINE_PATTERNS, positionScale } from "@/lib/pianoLines";
import { display } from "@/components/barry/GripCard";
import { useUrlState } from "@/components/barry/useUrlState";
import { LineStaff, LineToggles, PositionNeck, validToggle } from "./LineView";

/** Single-note exercises in one four-fret position. */
export default function SingleNotes() {
  const [s, set] = useUrlState({ key: "G", ex: "five", dir: "up", show: "fingers" }, (k, v) =>
    k === "key"
      ? (KEYS as readonly string[]).includes(v)
      : k === "ex"
        ? LINE_PATTERNS.some((p) => p.id === v)
        : validToggle(k, v),
  );
  const { from, to, notes } = useMemo(() => positionScale(s.key), [s.key]);
  const index = LINE_PATTERNS.findIndex((p) => p.id === s.ex);
  const pattern = LINE_PATTERNS[index];
  const line = (s.dir === "up" ? pattern.up : pattern.down).map((k) => notes[k]);

  return (
    <div className="bh pl">
      <section className="panel bh-controls" aria-label="Settings">
        <div className="field">
          <label htmlFor="pl-ex">Exercise</label>
          <select id="pl-ex" value={s.ex} onChange={(e) => set("ex", e.target.value)}>
            {LINE_PATTERNS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="pl-key">Key</label>
          <select id="pl-key" value={s.key} onChange={(e) => set("key", e.target.value)}>
            {KEYS.map((k) => (
              <option key={k} value={k}>
                {display(k)} major
              </option>
            ))}
          </select>
        </div>
        <LineToggles dir={s.dir} show={s.show} set={set} />
      </section>

      <section className="panel" aria-label={pattern.label}>
        <h2 className="tr-h">{pattern.label}</h2>
        <p className="pl-about">{pattern.about}</p>
        <LineStaff notes={line} />
        <PositionNeck scale={notes} used={line} from={from} to={to} fingers={s.show === "fingers"} />
        <p className="hint">
          {from === 0 ? "Open position: finger 1 plays fret 1, and 0 is an open string." : `Your hand covers frets ${from} to ${to}, one finger for each fret.`}{" "}
          Copper notes are {display(s.key)}. Pale notes are in the scale but not in this exercise. High e is on top, as in tab.
        </p>
        <div className="cg-step">
          <button type="button" disabled={index === 0} onClick={() => set("ex", LINE_PATTERNS[index - 1].id)}>
            ← Easier
          </button>
          <button type="button" disabled={index === LINE_PATTERNS.length - 1} onClick={() => set("ex", LINE_PATTERNS[index + 1].id)}>
            Harder →
          </button>
        </div>
      </section>
    </div>
  );
}
