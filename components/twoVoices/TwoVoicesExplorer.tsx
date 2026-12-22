"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { chordPcNames } from "@/lib/chordName";
import { chordBoxHref } from "@/lib/barryHarris";
import { formatFingering } from "@/lib/music";
import { type LeadSheetEvent, type StaffNote, renderLeadSheetSvg } from "@/lib/staff";
import { DEMOS, DEMO_LEAD_SHEET, PAIRS, type VoicedEvent, pairById, parseLeadSheet, voiceLeadSheet } from "@/lib/twoVoices";
import GripCard, { display } from "@/components/barry/GripCard";
import { useUrlState } from "@/components/barry/useUrlState";
import { ACCENT } from "@/lib/palette";

const INK = "#1a1a1a";
const VOICE = ACCENT;
const STORE_KEY = "fretboard-tools:lead-sheet";
/** Most melody notes on one line of staff before starting a new line (at a barline). */
const PER_LINE = 9;

const noteName = (nt: StaffNote) => display(`${nt.letter}${nt.accidental}${nt.octave}`);

/** Split the song into lines of whole bars. */
function lines(events: VoicedEvent[]): VoicedEvent[][] {
  const out: VoicedEvent[][] = [];
  let cur: VoicedEvent[] = [];
  let bar: VoicedEvent[] = [];
  const flushBar = () => {
    if (cur.length && cur.length + bar.length > PER_LINE) {
      out.push(cur);
      cur = [];
    }
    cur.push(...bar);
    bar = [];
  };
  for (const e of events) {
    if (e.barStart && bar.length) flushBar();
    bar.push(e);
  }
  flushBar();
  if (cur.length) out.push(cur);
  return out;
}

export default function TwoVoicesExplorer() {
  const [s, set] = useUrlState({ pair: "37", oct: "0", grips: "1" }, (k, v) =>
    k === "pair" ? PAIRS.some((p) => p.id === v) : k === "oct" ? ["-1", "0", "1"].includes(v) : ["", "1"].includes(v),
  );
  const pair = pairById(s.pair);

  // The lead sheet lives in this browser (it can be long), starting from the demo.
  const [text, setText] = useState(DEMO_LEAD_SHEET);
  const [draft, setDraft] = useState(DEMO_LEAD_SHEET);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORE_KEY);
      if (saved) {
        setText(saved);
        setDraft(saved);
      }
    } catch {
      /* storage unavailable: keep the demo */
    }
  }, []);
  const apply = (t: string) => {
    setText(t);
    setDraft(t);
    try {
      if (DEMOS.some((d) => d.text === t)) window.localStorage.removeItem(STORE_KEY);
      else window.localStorage.setItem(STORE_KEY, t);
    } catch {
      /* ignore */
    }
  };

  const parsed = useMemo(() => parseLeadSheet(text), [text]);
  const voiced = useMemo(() => voiceLeadSheet(parsed.events, pair, Number(s.oct)), [parsed, pair, s.oct]);
  const rows = useMemo(() => lines(voiced), [voiced]);
  const demo = DEMOS.find((d) => d.text === text);

  return (
    <div className="tv">
      <section className="panel tv-controls" aria-label="Settings">
        <div className="field">
          <span className="tr-label" id="tv-pair-label">
            Two voices under the melody
          </span>
          <div className="segmented tv-pairs" role="group" aria-labelledby="tv-pair-label">
            {PAIRS.map((p) => (
              <button key={p.id} type="button" className={p.id === pair.id ? "on" : ""} aria-pressed={p.id === pair.id} onClick={() => set("pair", p.id)}>
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div className="tv-controls-row">
          <div className="field">
            <label htmlFor="tv-oct">Melody</label>
            <select id="tv-oct" value={s.oct} onChange={(e) => set("oct", e.target.value)}>
              <option value="-1">An octave down</option>
              <option value="0">As written</option>
              <option value="1">An octave up</option>
            </select>
          </div>
          <label className="bh-check">
            <input type="checkbox" checked={s.grips === "1"} onChange={(e) => set("grips", e.target.checked ? "1" : "")} />
            Show grips
          </label>
        </div>
      </section>

      <section className="panel" aria-label="The song">
        <div className="tv-head">
          <div className="tv-title">
            <h3 className="tr-h">{demo ? demo.name : "Your tune"}</h3>
            <div className="segmented" role="group" aria-label="Built-in tunes">
              {DEMOS.map((d) => (
                <button key={d.id} type="button" className={demo?.id === d.id ? "on" : ""} aria-pressed={demo?.id === d.id} onClick={() => apply(d.text)}>
                  {d.name}
                </button>
              ))}
            </div>
          </div>
          <p className="tr-muted">
            Melody in black, the {pair.label.toLowerCase()} in copper. Under each note: the melody note, what it is to the
            chord, and the two voices.
          </p>
        </div>
        {voiced.length === 0 && <p className="tr-muted">Type a tune below to see it here.</p>}
        {rows.map((row, i) => {
          const evs: LeadSheetEvent[] = row.map((e) => ({
            label: e.chordStart ? display(e.chordText) : undefined,
            bar: e.barStart,
            notes: [{ note: e.melody, color: INK }, ...e.voices.map((v) => ({ note: v.note, color: VOICE }))],
          }));
          const svg = renderLeadSheetSvg(evs, { ink: INK, background: "#ffffff", root: VOICE }, 1).svg;
          return (
            <div key={i} className="tv-line">
              <div className="tv-staff" dangerouslySetInnerHTML={{ __html: svg }} />
              {s.grips === "1" && (
                <div className="tv-grips">
                  {row.map((e, k) => {
                    const sub = `${noteName(e.melody)} is the ${e.role} · ${e.voices.map((v) => v.label).join(" & ") || "—"}`;
                    return e.grip ? (
                      <Link key={k} href={chordBoxHref(e.grip, display(e.chordText))} className={`bh-link${e.barStart && k > 0 ? " tv-bar" : ""}`} title={e.note}>
                        <GripCard frets={e.grip} name={e.chordText} sub={sub} pcNames={chordPcNames(e.chord)} dim={false} withStaff={false} />
                      </Link>
                    ) : (
                      <div key={k} className={`bh-card tr-gap${e.barStart && k > 0 ? " tv-bar" : ""}`}>
                        <span className="bh-card-name">{display(e.chordText)}</span>
                        <span className="tr-muted">{e.note ?? "No grip"}</span>
                        <span className="bh-card-sub">{sub}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
        {voiced.length > 0 && <p className="tr-muted tr-foot">Click a grip to open it in the Chord Box Maker. Grips use standard tuning.</p>}
      </section>

      <section className="panel tv-input" aria-label="Type a tune">
        <h3 className="tr-h">Type a tune</h3>
        <p className="tr-muted">
          Chords in square brackets, then the melody notes that sound over them, with <span className="mono">|</span> for
          barlines. Notes are letter, accidental and octave (middle C is C4): <span className="mono">E4 Bb3 F#5</span>.
          Rhythm is left out: one entry per melody note. Your tune is kept in this browser.
        </p>
        <textarea
          className="tv-text mono"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={6}
          spellCheck={false}
          aria-label="Lead sheet"
        />
        {parsed.errors.length > 0 && (
          <ul className="tv-errors">
            {parsed.errors.slice(0, 6).map((er, i) => (
              <li key={i}>{er}</li>
            ))}
          </ul>
        )}
        <div className="tv-buttons">
          <button type="button" className="primary" onClick={() => apply(draft)} disabled={draft === text}>
            Use this tune
          </button>
          {!demo && (
            <button type="button" onClick={() => apply(DEMO_LEAD_SHEET)}>
              Back to the demo
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
