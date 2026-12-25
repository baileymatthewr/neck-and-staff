"use client";

import Link from "next/link";
import { Fragment, useMemo } from "react";
import { KEYS, chordBoxHref } from "@/lib/barryHarris";
import { type CagedGrip, HAND, fourthsInPosition, fourthsNames, pivot, positions, toneAt } from "@/lib/caged";
import { renderNeckMap } from "@/lib/neckMap";
import { ACCENT, INK } from "@/lib/palette";
import { keyPcNames } from "@/lib/triads";
import GripCard, { display } from "@/components/barry/GripCard";
import { useUrlState } from "@/components/barry/useUrlState";

const ORDINAL = ["6th", "5th", "4th", "3rd", "2nd", "1st"];
const SHADE = "#f3e4d8";
const FAINT = "#e4dfd9";
/** High enough for every key's last position. */
const MAP_FRETS = 17;

const place = (g: CagedGrip) => (g.base === 0 ? "open position" : `fret ${g.base}`);
const handFrets = (g: CagedGrip) => `${Math.max(1, g.base)}–${g.base + HAND - 1}`;

/** One chord through the five shapes, and the chords a 4th apart inside the chosen position. */
export default function CagedExplorer() {
  const [s, set] = useUrlState({ key: "C", pos: "0", staff: "0" }, (k, v) =>
    k === "key" ? (KEYS as readonly string[]).includes(v) : k === "pos" ? /^[0-5]$/.test(v) : v === "0" || v === "1",
  );
  const key = s.key;
  const at = Number(s.pos);
  const withStaff = s.staff === "1";

  const pcNames = useMemo(() => keyPcNames(key, "major"), [key]);
  const grips = useMemo(() => positions((KEYS as readonly string[]).indexOf(key)), [key]);
  const pivots = useMemo(() => grips.slice(0, -1).map((g, i) => pivot(g, grips[i + 1])), [grips]);
  const grip = grips[at];
  const next = grips[at + 1];
  const toNext = pivots[at];

  const neck = useMemo(() => {
    const isPivot = (string: number, fret: number) => toNext?.string === string && toNext.fret === fret;
    return renderNeckMap({
      maxFret: MAP_FRETS,
      background: "#ffffff",
      shade: { from: grip.base, to: grip.base + HAND - 1, fill: SHADE },
      markAt: (string, fret) => {
        const pc = grip.rootPc;
        if (![0, 4, 7].includes(toneAt(pc, string, fret))) return null;
        const label = display(pcNames[(pc + toneAt(pc, string, fret)) % 12]);
        if (isPivot(string, fret)) return { label, fill: ACCENT, text: "#ffffff" };
        return grip.frets[string] === fret ? { label, fill: INK, text: "#ffffff" } : { label, fill: FAINT, text: "#6b6560" };
      },
    });
  }, [grip, toNext, pcNames]);

  const run = useMemo(() => fourthsInPosition(grip), [grip]);
  const names = useMemo(() => fourthsNames(run).map((n, i) => (i === 0 ? key : n)), [run, key]);

  return (
    <div className="bh cg">
      <section className="panel bh-controls" aria-label="Settings">
        <div className="field">
          <label htmlFor="cg-key">Chord</label>
          <select id="cg-key" value={key} onChange={(e) => set("key", e.target.value)}>
            {KEYS.map((k) => (
              <option key={k} value={k}>
                {display(k)} major
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="cg-pos">Position</label>
          <select id="cg-pos" value={s.pos} onChange={(e) => set("pos", e.target.value)}>
            {grips.map((g, i) => (
              <option key={i} value={String(i)}>
                {g.shape} shape, {place(g)}
              </option>
            ))}
          </select>
        </div>
        <label className="bh-check">
          <input type="checkbox" checked={withStaff} onChange={(e) => set("staff", e.target.checked ? "1" : "0")} />
          Show notation under each grip
        </label>
      </section>

      <section className="panel" aria-label="Pivot up the neck">
        <h2 className="section-title">1. Pivot up the neck: {display(key)} major in five shapes</h2>
        <div className="cg-step">
          <button type="button" disabled={at === 0} onClick={() => set("pos", String(at - 1))}>
            ← Shape below
          </button>
          <button type="button" disabled={!next} onClick={() => set("pos", String(at + 1))}>
            Pivot to next shape →
          </button>
          <p aria-live="polite">
            <strong>{grip.shape} shape</strong>, {place(grip)}.{" "}
            {next ? (
              <>
                Hold the copper <strong className="bh-dim-text">{display(key)}</strong> on the {ORDINAL[toNext.string]} string,{" "}
                {toNext.fret === 0 ? "open" : `fret ${toNext.fret}`}, and build the <strong>{next.shape} shape</strong> from it.
              </>
            ) : (
              <>You&rsquo;re back at the first shape, an octave higher. From here the order repeats.</>
            )}
          </p>
        </div>
        <div className="bh-neck" dangerouslySetInnerHTML={{ __html: neck.svg.replace(/ width="[^"]+" height="[^"]+"/, ' width="100%"') }} />
        <p className="hint">
          High e is on top, as in tab. Dark notes are the shape you&rsquo;re in, copper is the pivot, pale notes are the
          rest of the chord, and the shaded frets are where your hand sits.
        </p>
        <div className="pe-row">
          {grips.map((g, i) => (
            <Fragment key={i}>
              {i > 0 && (
                <div className="cg-pivot">
                  <strong>→</strong>
                  {ORDINAL[pivots[i - 1].string]} string
                  <br />
                  fret {pivots[i - 1].fret}
                </div>
              )}
              <div className="pe-card">
                <GripCard
                  frets={g.frets}
                  name={`${g.shape} shape`}
                  sub={place(g)}
                  pcNames={pcNames}
                  dim={false}
                  withStaff={withStaff}
                  selected={i === at}
                  onClick={() => set("pos", String(i))}
                />
              </div>
            </Fragment>
          ))}
        </div>
      </section>

      <section className="panel" aria-label="Up in 4ths">
        <h2 className="section-title">
          2. Up in 4ths from the {grip.shape} shape, frets {handFrets(grip)}
        </h2>
        <p className="hint">
          Each chord is a 4th above the last, and none of them needs a fret outside the shaded area. After the last one,
          come back to {display(key)}{next ? " and pivot to the next shape" : " and work back down the neck"}.
        </p>
        <div className="pe-row">
          {run.map((g, i) => (
            <Fragment key={i}>
              {i > 0 && (
                <span className="bh-arrow" aria-hidden="true">
                  →
                </span>
              )}
              <Link href={chordBoxHref(g.frets, display(names[i]))} className="bh-link pe-card">
                <GripCard
                  frets={g.frets}
                  name={names[i]}
                  sub={`${g.shape} shape`}
                  pcNames={keyPcNames(names[i], "major")}
                  dim={false}
                  withStaff={withStaff}
                />
              </Link>
            </Fragment>
          ))}
        </div>
        <p className="hint cg-foot">Click any of these grips to open it in the Chord Box Maker.</p>
      </section>
    </div>
  );
}
