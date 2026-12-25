"use client";

import Link from "next/link";
import { useMemo } from "react";
import { KEYS, chordBoxHref } from "@/lib/barryHarris";
import { ACCENT, INK } from "@/lib/palette";
import { INTERVALS, type IntervalId, brokenSteps, dyadsUp, lowStrings, positionScale, toStaff } from "@/lib/pianoLines";
import { renderLeadSheetSvg } from "@/lib/staff";
import { keyPcNames } from "@/lib/triads";
import GripCard, { display } from "@/components/barry/GripCard";
import { useUrlState } from "@/components/barry/useUrlState";
import { LineStaff, LineToggles, PositionNeck, validToggle } from "./LineView";

/** Object keys that look like numbers sort by size, which is also easiest first. */
const IDS = Object.keys(INTERVALS) as IntervalId[];
const STRING = ["low E", "A", "D", "G", "B", "high E"];

/** One interval up the scale: a note at a time in position, then both together up two strings. */
export default function IntervalExplorer() {
  const [s, set] = useUrlState({ key: "G", iv: "3", low: "2", dir: "up", show: "fingers", staff: "0" }, (k, v) =>
    k === "key" ? (KEYS as readonly string[]).includes(v) : k === "iv" ? v in INTERVALS : k === "low" ? /^[0-4]$/.test(v) : k === "staff" ? v === "0" || v === "1" : validToggle(k, v),
  );
  const id = s.iv as IntervalId;
  const info = INTERVALS[id];
  const lows = lowStrings(id);
  const low = lows.includes(Number(s.low)) ? Number(s.low) : 2;
  const withStaff = s.staff === "1";
  const pcNames = useMemo(() => keyPcNames(s.key, "major"), [s.key]);
  const { from, to, notes } = useMemo(() => positionScale(s.key), [s.key]);
  const down = s.dir === "down";
  // Coming down is the same exercise played backwards.
  const steps = brokenSteps(id);
  const broken = (down ? steps.reverse() : steps).map((k) => notes[k]);
  const row = useMemo(() => {
    const up = dyadsUp(s.key, id, low);
    return down ? up.reverse() : up;
  }, [s.key, id, low, down]);
  const together = useMemo(
    () =>
      renderLeadSheetSvg(
        row.map((d) => ({
          notes: [
            { note: toStaff(d.low), color: INK },
            { note: toStaff(d.high), color: ACCENT },
          ],
        })),
        { ink: INK, background: "#ffffff", root: ACCENT },
        1.5,
      ).svg,
    [row],
  );

  return (
    <div className="bh pl">
      <section className="panel bh-controls" aria-label="Settings">
        <div className="field">
          <span className="tr-label" id="iv-label">
            Interval
          </span>
          <div className="segmented" role="group" aria-labelledby="iv-label">
            {IDS.map((i) => (
              <button key={i} type="button" className={id === i ? "on" : ""} aria-pressed={id === i} onClick={() => set("iv", i)}>
                {INTERVALS[i].label}
              </button>
            ))}
          </div>
        </div>
        <div className="field">
          <label htmlFor="iv-key">Key</label>
          <select id="iv-key" value={s.key} onChange={(e) => set("key", e.target.value)}>
            {KEYS.map((k) => (
              <option key={k} value={k}>
                {display(k)} major
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="iv-low">Strings for playing together</label>
          <select id="iv-low" value={String(low)} onChange={(e) => set("low", e.target.value)}>
            {lows.map((l) => (
              <option key={l} value={String(l)}>
                {6 - l} and {6 - l - info.gap} ({STRING[l]} and {STRING[l + info.gap]})
              </option>
            ))}
          </select>
        </div>
        <LineToggles dir={s.dir} show={s.show} set={set} />
        <label className="bh-check">
          <input type="checkbox" checked={withStaff} onChange={(e) => set("staff", e.target.checked ? "1" : "0")} />
          Show notation under each grip
        </label>
      </section>

      <section className="panel" aria-label="One note at a time">
        <h2 className="tr-h">1. {info.label}, one note at a time</h2>
        <p className="pl-about">{info.about}</p>
        <LineStaff notes={broken} />
        <PositionNeck scale={notes} used={broken} from={from} to={to} fingers={s.show === "fingers"} />
        <p className="hint">
          {from === 0 ? "Open position: finger 1 plays fret 1, and 0 is an open string." : `Stay in frets ${from} to ${to}, one finger for each fret.`}{" "}
          {s.show === "fingers" && "The numbers are fingers. "}Copper notes are {display(s.key)}. Pale notes are in the scale but
          not in this exercise. High e is on top, as in tab.
        </p>
      </section>

      <section className="panel" aria-label="Both notes together">
        <h2 className="tr-h">2. {info.label}, both notes together</h2>
        <p className="pl-about">
          Now stay on two strings and move your hand {down ? "down" : "up"} the neck, one scale step at a time. Dark is the lower voice and copper
          is the upper one.
          {row[0].low.step !== 0 && (
            <>
              {" "}
              On these strings an octave up from {display(s.key)} runs too high, so this runs from {display(row[0].low.name)} to{" "}
              {display(row[0].low.name)} instead.
            </>
          )}
        </p>
        <div className="pl-staves" dangerouslySetInnerHTML={{ __html: together }} />
        <div className="pe-row">
          {row.map((d) => {
            const name = `${display(d.low.name)}–${display(d.high.name)}`;
            return (
              <Link key={d.low.fret} href={chordBoxHref(d.frets, name)} className="bh-link pe-card">
                <GripCard frets={d.frets} name={name} sub={d.size} pcNames={pcNames} dim={false} withStaff={withStaff} />
              </Link>
            );
          })}
        </div>
        <p className="hint cg-foot">Click any grip to open it in the Chord Box Maker.</p>
      </section>
    </div>
  );
}
