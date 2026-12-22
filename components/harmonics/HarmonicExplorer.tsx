"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useUrlState } from "@/components/barry/useUrlState";
import { HIGHEST_STEP, renderSequenceSvg } from "@/lib/staff";
import {
  MAX_HARMONIC,
  STRING_CHOICES,
  describeFret,
  formatCents,
  harmonic,
  midiFrequency,
  nodes,
} from "@/lib/harmonics";
import StringWave from "./StringWave";
import { ACCENT } from "@/lib/palette";

const INK = "#1a1a1a";
const HARMONICS = Array.from({ length: MAX_HARMONIC }, (_, i) => i + 1);

/** A short plucked-sounding sine tone. */
function playTone(ctx: AudioContext, freq: number, when = 0, length = 2.4) {
  const t = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.3, t + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

/** Pick a string and a harmonic; see it swing, see where to touch, see it on the staff, hear it. */
export default function HarmonicExplorer() {
  const [s, set] = useUrlState({ string: "6", h: "2" }, (k, v) =>
    k === "string" ? STRING_CHOICES.some((c) => c.id === v) : Number.isInteger(Number(v)) && Number(v) >= 1 && Number(v) <= MAX_HARMONIC,
  );
  const n = Number(s.h);
  const string = STRING_CHOICES.find((c) => c.id === s.string) ?? STRING_CHOICES[0];
  const open = string.midi;
  const h = harmonic(n, open);
  const series = useMemo(() => HARMONICS.map((k) => harmonic(k, open)), [open]);
  const onStaff = series.filter((x) => x.note.step <= HIGHEST_STEP);

  // ---- Animation ----
  const [animate, setAnimate] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [swing, setSwing] = useState(1);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const moving = animate && !reduced;
  useEffect(() => {
    if (!moving) {
      setSwing(1);
      return;
    }
    let raf = 0;
    const start = performance.now();
    // Slowed right down: n loops swing n times as fast as one loop.
    const hz = 0.35 * n;
    const tick = (now: number) => {
      setSwing(Math.cos(((now - start) / 1000) * 2 * Math.PI * hz));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [moving, n]);

  // ---- Sound ----
  const audio = useRef<AudioContext | null>(null);
  const ctx = () => {
    if (!audio.current) audio.current = new AudioContext();
    void audio.current.resume();
    return audio.current;
  };

  const staffSvg = useMemo(
    () =>
      renderSequenceSvg(
        onStaff.map((x) => x.note),
        (i) => (onStaff[i].n === n ? ACCENT : INK),
        { ink: INK, background: "#ffffff", root: ACCENT },
        1.25,
      ).svg,
    [onStaff, n],
  );

  const touch = nodes(n).filter((nd) => nd.playable);

  return (
    <div className="hs-explorer">
      <section className="panel hs-controls" aria-label="Settings">
        <div className="field">
          <label htmlFor="hs-string">String</label>
          <select id="hs-string" value={s.string} onChange={(e) => set("string", e.target.value)}>
            {STRING_CHOICES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field hs-pick">
          <span className="hs-pick-label" id="hs-h-label">
            Harmonic (number of loops)
          </span>
          <div className="hs-numbers" role="group" aria-labelledby="hs-h-label">
            {HARMONICS.map((k) => (
              <button key={k} type="button" className={k === n ? "on" : ""} aria-pressed={k === n} onClick={() => set("h", String(k))}>
                {k}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="panel hs-stage" aria-label="The vibrating string">
        <div className="hs-stage-head">
          <h3>
            Harmonic {n}: <span className="hs-note">{h.name}</span>
          </h3>
          <div className="hs-buttons">
            <button type="button" onClick={() => playTone(ctx(), h.frequency)}>
              ▶ Harmonic
            </button>
            <button type="button" onClick={() => playTone(ctx(), midiFrequency(h.midi))} title="The same note fretted, in equal temperament">
              ▶ Fretted {h.name}
            </button>
            <button type="button" onClick={() => playTone(ctx(), midiFrequency(open), 0, 3)}>
              ▶ Open string
            </button>
            {!reduced && (
              <button type="button" className="link" onClick={() => setAnimate((a) => !a)}>
                {animate ? "Pause" : "Animate"}
              </button>
            )}
          </div>
        </div>
        <StringWave n={n} swing={swing} onPickNode={(g) => set("h", String(g))} />
        <dl className="hs-facts">
          <div>
            <dt>Loops</dt>
            <dd>{n}</dd>
          </div>
          <div>
            <dt>Frequency</dt>
            <dd>
              {h.ratio} · {h.frequency.toFixed(1)} Hz
            </dd>
          </div>
          <div>
            <dt>Above the open string</dt>
            <dd>{h.interval}</dd>
          </div>
          <div>
            <dt>Against the frets</dt>
            <dd>
              {formatCents(h.cents)}
              {Math.abs(h.cents) >= 10 ? (h.cents < 0 ? " (flat)" : " (sharp)") : ""}
            </dd>
          </div>
        </dl>
        <div className="hs-touch">
          <strong>{n === 1 ? "Just pluck the open string." : "Touch lightly (don't press) at:"}</strong>
          {n > 1 && (
            <ul>
              {touch.map((nd) => (
                <li key={nd.k}>
                  <span className="mono">
                    {nd.k}/{n}
                  </span>{" "}
                  of the way along, {describeFret(nd.fret)}
                </li>
              ))}
            </ul>
          )}
          {n > 3 && nodes(n).some((nd) => !nd.playable) && (
            <p className="hs-note-small">
              The open dots are still points too, but a lower harmonic shares them, and that one wins. Click one to see
              which.
            </p>
          )}
        </div>
      </section>

      <section className="panel hs-series" aria-label="The series on the grand staff">
        <h3>
          The series on the {string.label.replace(/^.*\((.*)\)$/, "$1")} string
        </h3>
        <div className="hs-staff" dangerouslySetInnerHTML={{ __html: staffSvg }} />
        {onStaff.length < series.length && (
          <p className="hs-note-small">Harmonics above {onStaff[onStaff.length - 1].name} are past the top of the staff and only listed below.</p>
        )}
        <div className="hs-table-wrap">
          <table className="hs-table">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Note</th>
                <th scope="col">Above the open string</th>
                <th scope="col">vs. frets</th>
                <th scope="col">First place to touch</th>
              </tr>
            </thead>
            <tbody>
              {series.map((x) => {
                const first = nodes(x.n).find((nd) => nd.playable);
                return (
                  <tr key={x.n} className={x.n === n ? "on" : ""} onClick={() => set("h", String(x.n))}>
                    <td>
                      <button type="button" className="link" onClick={() => set("h", String(x.n))} aria-label={`Show harmonic ${x.n}`}>
                        {x.n}
                      </button>
                    </td>
                    <td className="mono">{x.name}</td>
                    <td>{x.interval}</td>
                    <td className={Math.abs(x.cents) >= 10 ? "hs-off" : ""}>{formatCents(x.cents)}</td>
                    <td>{first ? describeFret(first.fret) : "open string"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
