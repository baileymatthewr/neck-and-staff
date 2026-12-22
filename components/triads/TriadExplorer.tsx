"use client";

import Link from "next/link";
import { useMemo } from "react";
import { formatFingering } from "@/lib/music";
import { chordBoxHref } from "@/lib/barryHarris";
import { renderSequenceSvg, spelledNote, type Accidental } from "@/lib/staff";
import {
  INVERSION_NAMES,
  MODE_LABELS,
  type Mode,
  type Spacing,
  TRIAD_STRING_SETS,
  type TriadGrip,
  diatonicTriads,
  inversionCycle,
  keyPcNames,
  keyScale,
  keysFor,
  scaleWalk,
} from "@/lib/triads";
import GripCard, { display } from "@/components/barry/GripCard";
import { useUrlState } from "@/components/barry/useUrlState";
import { ACCENT } from "@/lib/palette";

const MODES = Object.keys(MODE_LABELS) as Mode[];
const DEFAULT_SET: Record<Spacing, string> = { close: "432", open: "643" };
const QUALITY_WORD = { major: "major", minor: "minor", diminished: "diminished", augmented: "augmented" } as const;

/** Chord tones low → high, e.g. "R · 5 · 3". */
function voicesLabel(g: TriadGrip): string {
  return g.voices.join(" · ");
}

/** One spelled scale note at a given octave, for the staff. */
function scaleStaffNote(name: string, octave: number) {
  return spelledNote(name[0], (name.slice(1) as Accidental) || "", octave);
}

export default function TriadExplorer() {
  const [s, set] = useUrlState(
    { key: "C", mode: "major", spacing: "close", set: "432", view: "chords", inv: "0", staff: "" },
    (k, v) =>
      k === "mode"
        ? v in MODE_LABELS
        : k === "spacing"
          ? v === "close" || v === "open"
          : k === "set"
            ? TRIAD_STRING_SETS.some((x) => x.id === v)
            : k === "view"
              ? v === "chords" || v === "scale"
              : k === "inv"
                ? ["0", "1", "2"].includes(v)
                : true,
  );
  const mode = s.mode as Mode;
  const keys = keysFor(mode);
  const key = keys.includes(s.key) ? s.key : mode === "major" ? "C" : "A";
  const spacing = s.spacing as Spacing;
  const sets = TRIAD_STRING_SETS.filter((x) => x.spacing === spacing);
  const stringSet = sets.find((x) => x.id === s.set) ?? sets.find((x) => x.id === DEFAULT_SET[spacing])!;
  const inv = Number(s.inv) as 0 | 1 | 2;
  const withStaff = s.staff === "1";

  const triads = useMemo(() => diatonicTriads(key, mode), [key, mode]);
  const pcNames = useMemo(() => keyPcNames(key, mode), [key, mode]);
  const scale = keyScale(key, mode);

  // The scale on the staff, tonic to tonic, starting around the bottom of the treble staff.
  const scaleSvg = useMemo(() => {
    const letters = "CDEFGAB";
    // On the treble staff, from the tonic in octave 4.
    let octave = 4;
    let prev = -1;
    const notes = [...scale, scale[0]].map((d) => {
      // The octave number goes up each time the letters pass B → C.
      const li = letters.indexOf(d.name[0]);
      if (prev >= 0 && li <= prev) octave++;
      prev = li;
      return scaleStaffNote(d.name, octave);
    });
    return renderSequenceSvg(notes, () => "#1a1a1a", { ink: "#1a1a1a", background: "#ffffff", root: ACCENT }, 1).svg;
  }, [scale, key]);

  const card = (g: TriadGrip, name: string, sub: string) => (
    <Link key={`${name}-${formatFingering(g.frets)}`} href={chordBoxHref(g.frets, display(g.name))} className="bh-link">
      <GripCard frets={g.frets} name={name} sub={sub} pcNames={pcNames} dim={false} withStaff={withStaff} />
    </Link>
  );

  const walk = useMemo(() => (s.view === "scale" ? scaleWalk(key, mode, stringSet, inv) : []), [s.view, key, mode, stringSet, inv]);

  return (
    <div className="bh tr">
      <section className="panel bh-controls" aria-label="Settings">
        <div className="field">
          <label htmlFor="tr-mode">Kind of key</label>
          <select id="tr-mode" value={mode} onChange={(e) => set("mode", e.target.value)}>
            {MODES.map((m) => (
              <option key={m} value={m}>
                {MODE_LABELS[m]}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="tr-key">Key</label>
          <select id="tr-key" value={key} onChange={(e) => set("key", e.target.value)}>
            {keys.map((k) => (
              <option key={k} value={k}>
                {display(k)} {mode === "major" ? "major" : "minor"}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <span className="tr-label" id="tr-spacing-label">
            Voicing
          </span>
          <div className="segmented" role="group" aria-labelledby="tr-spacing-label">
            {(["close", "open"] as Spacing[]).map((sp) => (
              <button
                key={sp}
                type="button"
                className={spacing === sp ? "on" : ""}
                aria-pressed={spacing === sp}
                onClick={() => {
                  set("spacing", sp);
                  set("set", DEFAULT_SET[sp]);
                }}
              >
                {sp === "close" ? "Close" : "Open"}
              </button>
            ))}
          </div>
        </div>
        <div className="field">
          <label htmlFor="tr-set">Strings</label>
          <select id="tr-set" value={stringSet.id} onChange={(e) => set("set", e.target.value)}>
            {sets.map((x) => (
              <option key={x.id} value={x.id}>
                {x.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <span className="tr-label" id="tr-view-label">
            Show
          </span>
          <div className="segmented" role="group" aria-labelledby="tr-view-label">
            <button type="button" className={s.view === "chords" ? "on" : ""} aria-pressed={s.view === "chords"} onClick={() => set("view", "chords")}>
              Each chord&rsquo;s inversions
            </button>
            <button type="button" className={s.view === "scale" ? "on" : ""} aria-pressed={s.view === "scale"} onClick={() => set("view", "scale")}>
              Up the scale
            </button>
          </div>
        </div>
        {s.view === "scale" && (
          <div className="field">
            <label htmlFor="tr-inv">Inversion</label>
            <select id="tr-inv" value={s.inv} onChange={(e) => set("inv", e.target.value)}>
              {INVERSION_NAMES.map((n, i) => (
                <option key={n} value={String(i)}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        )}
        <label className="bh-check">
          <input type="checkbox" checked={withStaff} onChange={(e) => set("staff", e.target.checked ? "1" : "")} />
          Show notation
        </label>
      </section>

      <section className="panel" aria-label="The key">
        <h3 className="tr-h">
          {display(key)} {mode === "major" ? "major" : mode === "minor" ? "minor" : "harmonic minor"}
        </h3>
        <div className="tr-scale">
          <div className="tr-scale-staff" dangerouslySetInnerHTML={{ __html: scaleSvg }} />
          <ol className="tr-chips">
            {triads.map((t) => (
              <li key={t.degree} className={`tr-chip tr-${t.quality}`}>
                <span className="tr-roman">{t.roman}</span>
                <span className="tr-chip-name">{display(t.name)}</span>
                <span className="tr-chip-notes">{t.tones.map((n) => display(n.name)).join(" ")}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {s.view === "chords" ? (
        <section className="tr-rows" aria-label="Triads and inversions">
          {triads.map((t) => {
            const cyc = inversionCycle(t, stringSet);
            return (
              <div key={t.degree} className="panel tr-row">
                <div className="tr-row-head">
                  <span className="tr-roman big">{t.roman}</span>
                  <span>
                    <strong>
                      {display(t.tones[0].name)} {QUALITY_WORD[t.quality]}
                    </strong>{" "}
                    <span className="tr-muted">({t.tones.map((n) => display(n.name)).join(" – ")})</span>
                  </span>
                </div>
                {cyc.length ? (
                  <div className="bh-grid">
                    {cyc.map((g) => card(g, g.name, `${INVERSION_NAMES[g.inversion]} · ${voicesLabel(g)}`))}
                    {cyc.length < 3 && <p className="tr-muted tr-none">The other inversion{cyc.length === 1 ? "s don’t" : " doesn’t"} fit the hand on these strings.</p>}
                  </div>
                ) : (
                  <p className="tr-muted tr-none">No comfortable grip for this chord on these strings. Try another string set.</p>
                )}
              </div>
            );
          })}
        </section>
      ) : (
        <section className="panel" aria-label="Up the scale">
          <h3 className="tr-h">
            {INVERSION_NAMES[inv]} up the scale on {stringSet.label.replace(/ \(.*\)/, "").toLowerCase()}
          </h3>
          {walk.length > 0 && walk[0].triad.degree !== 0 && (
            <p className="tr-muted">
              The {triads[0].roman} chord sits too high on these strings to climb a whole octave, so this starts from the
              lowest chord, {walk[0].triad.roman}.
            </p>
          )}
          <div className="bh-grid">
            {walk.map((w, i) =>
              w.grip ? (
                card(w.grip, `${w.triad.roman} · ${w.grip.name}`, voicesLabel(w.grip))
              ) : (
                <div key={`gap-${i}`} className="bh-card tr-gap">
                  <span className="bh-card-name">
                    {w.triad.roman} · {display(w.triad.name)}
                  </span>
                  <span className="tr-muted">No comfortable grip in this inversion here</span>
                </div>
              ),
            )}
          </div>
        </section>
      )}
      <p className="tr-muted tr-foot">Click any grip to open it in the Chord Box Maker.</p>
    </div>
  );
}
