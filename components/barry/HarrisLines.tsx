"use client";

import Link from "next/link";
import { useMemo } from "react";
import { SCALES, type ScaleType, chordBoxHref, scaleNotes, scalePcNames } from "@/lib/barryHarris";
import { harrisPosition, isDim, scaleSteps, thirdSteps, thirdsTogether } from "@/lib/harrisLines";
import { ACCENT, INK } from "@/lib/palette";
import { toStaff } from "@/lib/pianoLines";
import { renderLeadSheetSvg } from "@/lib/staff";
import { LineStaff, LineToggles, PositionNeck, validToggle } from "@/components/piano/LineView";
import GripCard, { display } from "./GripCard";
import KeyScalePicker, { validKeyScale } from "./KeyScalePicker";
import { useUrlState } from "./useUrlState";

const STRING = ["low E", "A", "D", "G", "B", "high E"];

/** The scale as a line, then in 3rds one note at a time, then in 3rds together. */
export default function HarrisLines() {
  const [s, set] = useUrlState({ key: "C", scale: "major6", oct: "1", low: "1", dir: "up", show: "fingers", staff: "0" }, (k, v) =>
    k === "key" || k === "scale" ? validKeyScale(k, v) : k === "oct" ? v === "1" || v === "2" : k === "low" ? /^[0-4]$/.test(v) : k === "staff" ? v === "0" || v === "1" : validToggle(k, v),
  );
  const type = s.scale as ScaleType;
  const octaves = s.oct === "2" ? 2 : 1;
  const low = Number(s.low);
  const down = s.dir === "down";
  const fingers = s.show === "fingers";
  const withStaff = s.staff === "1";

  const pcNames = useMemo(() => scalePcNames(s.key, type), [s.key, type]);
  const scale = useMemo(() => scaleNotes(s.key, type), [s.key, type]);
  const { from, to, notes } = useMemo(() => harrisPosition(s.key, type), [s.key, type]);
  // Coming down is the same line played backwards.
  const line = (steps: number[]) => (down ? steps.reverse() : steps).map((k) => notes[k]);
  const single = line(scaleSteps(octaves));
  const thirds = line(thirdSteps(octaves));
  const row = useMemo(() => {
    const up = thirdsTogether(s.key, type, low);
    return down ? up.reverse() : up;
  }, [s.key, type, low, down]);
  const together = useMemo(
    () =>
      renderLeadSheetSvg(
        row.map((d) => ({ notes: [d.low, d.high].map((nt) => ({ note: toStaff(nt), color: isDim(nt) ? ACCENT : INK })) })),
        { ink: INK, background: "#ffffff", root: ACCENT },
        1.5,
      ).svg,
    [row],
  );

  const home = `${scale[0].name}${SCALES[type].suffix}`;
  const dim = `${scale[1].name}°7`;
  // The one pair that is only a whole step apart.
  const narrow = row.find((d) => d.size === "major 2nd");
  const first = row.find((d) => d.low.step === 0)!;
  const second = row.find((d) => d.low.step === 1)!;
  const first0 = down ? row[row.length - 1] : row[0];
  const position =
    from === 0
      ? "Open position: finger 1 plays fret 1, and 0 is an open string."
      : `Stay in frets ${from} to ${to}. The extra note needs a stretch, so on some strings the 4th finger reaches one fret further.`;

  return (
    <div className="bh pl">
      <section className="panel bh-controls" aria-label="Settings">
        <KeyScalePicker keyName={s.key} type={type} onKey={(k) => set("key", k)} onType={(t) => set("scale", t)} />
        <div className="field">
          <span className="tr-label" id="hl-oct-label">
            Octaves
          </span>
          <div className="segmented" role="group" aria-labelledby="hl-oct-label">
            {["1", "2"].map((o) => (
              <button key={o} type="button" className={s.oct === o ? "on" : ""} aria-pressed={s.oct === o} onClick={() => set("oct", o)}>
                {o === "1" ? "One" : "Two"}
              </button>
            ))}
          </div>
        </div>
        <LineToggles dir={s.dir} show={s.show} set={set} />
      </section>

      <section className="panel" aria-label="Single notes">
        <h2 className="tr-h">1. Single notes</h2>
        <p className="pl-about">
          Eight notes, so the scale fills a bar of eighth notes and the root lands on the next downbeat. Dark notes belong to{" "}
          <strong>{display(home)}</strong> and copper notes to <strong className="bh-dim-text">{display(dim)}</strong>. Start on
          the root and the {display(home)} notes fall on the beat, {down ? "coming down as well as going up" : "going up and coming down"}.
        </p>
        <LineStaff notes={single} copper={isDim} />
        <PositionNeck scale={notes} used={single} from={from} to={to} fingers={fingers} copper={isDim} />
        <p className="hint">
          {position} {fingers && "The numbers are fingers. "}
          {octaves === 1 && "Pale notes are the second octave. "}High e is on top, as in tab.
        </p>
      </section>

      <section className="panel" aria-label="3rds, one note at a time">
        <h2 className="tr-h">2. In 3rds, one note at a time</h2>
        <p className="pl-about">
          Play a note, skip one, play the next. In this scale, skipping a note keeps you in the same chord:{" "}
          {display(first.low.name)}–{display(first.high.name)} is from {display(home)}, {display(second.low.name)}–
          {display(second.high.name)} is from {display(dim)}, and they keep taking turns.
          {narrow && (
            <>
              {" "}
              One pair, {display(narrow.low.name)}–{display(narrow.high.name)}, is only a whole step apart. Leave it that way, because
              both notes belong to {display(home)}.
            </>
          )}
        </p>
        <LineStaff notes={thirds} copper={isDim} perLine={octaves === 1 ? 18 : 16} />
        <PositionNeck scale={notes} used={thirds} from={from} to={to} fingers={fingers} copper={isDim} />
        <p className="hint">The same position as the single notes{down ? ", from the top pair down" : ""}.</p>
      </section>

      <section className="panel" aria-label="3rds, both notes together">
        <h2 className="tr-h">3. In 3rds, both notes together</h2>
        <p className="pl-about">
          Now stay on two strings and move {down ? "down" : "up"} the neck. Each pair is half of a chord, so this is the last step
          before the full grips.
          {first0.low.step !== 0 && (
            <>
              {" "}
              On these strings an octave up from {display(s.key)} runs too high, so this runs from {display(first0.low.name)} to{" "}
              {display(first0.low.name)} instead.
            </>
          )}
        </p>
        <div className="bh-controls hl-pick">
          <div className="field">
            <label htmlFor="hl-low">Strings</label>
            <select id="hl-low" value={s.low} onChange={(e) => set("low", e.target.value)}>
              {[0, 1, 2, 3, 4].map((l) => (
                <option key={l} value={String(l)}>
                  {6 - l} and {5 - l} ({STRING[l]} and {STRING[l + 1]})
                </option>
              ))}
            </select>
          </div>
          <label className="bh-check">
            <input type="checkbox" checked={withStaff} onChange={(e) => set("staff", e.target.checked ? "1" : "0")} />
            Show notation under each grip
          </label>
        </div>
        <div className="pl-staves" dangerouslySetInnerHTML={{ __html: together }} />
        <div className="pe-row">
          {row.map((d) => {
            const name = `${display(d.low.name)}–${display(d.high.name)}`;
            return (
              <Link key={d.low.fret} href={chordBoxHref(d.frets, name)} className="bh-link pe-card">
                <GripCard frets={d.frets} name={name} sub={d.size} pcNames={pcNames} dim={isDim(d.low)} withStaff={withStaff} />
              </Link>
            );
          })}
        </div>
        <p className="hint cg-foot">Click any pair to open it in the Chord Box Maker.</p>
      </section>

      <section className="bh-next" aria-label="Next">
        <Link href={`/barry-harris/scale-grips?key=${encodeURIComponent(s.key)}&scale=${type}`} className="module-card">
          <h2>Scale grips →</h2>
          <p>Stack two more notes on each pair and the 3rds become chords, moving through their inversions up the neck.</p>
        </Link>
      </section>
    </div>
  );
}
