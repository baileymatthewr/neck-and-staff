"use client";

import Link from "next/link";
import { useMemo } from "react";
import { SCALES, STRING_SETS, type ScaleType, chordBoxHref, harmonize, scaleNotes, scalePcNames } from "@/lib/barryHarris";
import { borrowNotes, brothers, familyGrips, familyMoves } from "@/lib/harrisFamily";
import { type Fingering, formatFingering } from "@/lib/music";
import GripCard, { display } from "./GripCard";
import KeyScalePicker, { validKeyScale } from "./KeyScalePicker";
import { useUrlState } from "./useUrlState";

const span = (f: Fingering) => {
  const fr = f.filter((x): x is number => x !== null);
  const [a, b] = [Math.min(...fr), Math.max(...fr)];
  return a === b ? `fret ${a}` : `frets ${a}–${b}`;
};

/** Brothers and sisters: the four dominants of one diminished chord, and notes borrowed from it. */
export default function FamilyExplorer() {
  const [s, set] = useUrlState({ key: "C", scale: "major6", set: "d2-top", dim: "0", home: "1", staff: "0" }, (k, v) =>
    k === "key" || k === "scale" ? validKeyScale(k, v) : k === "set" ? STRING_SETS.some((x) => x.id === v) : k === "staff" ? v === "0" || v === "1" : /^\d$/.test(v),
  );
  const type = s.scale as ScaleType;
  const strings = STRING_SETS.find((x) => x.id === s.set)!;
  const withStaff = s.staff === "1";

  const pcNames = useMemo(() => scalePcNames(s.key, type), [s.key, type]);
  const scale = useMemo(() => scaleNotes(s.key, type), [s.key, type]);
  const homeName = `${scale[0].name}${SCALES[type].suffix}`;
  const dimNotes = scale.filter((n) => !n.home);
  const dimName = `${dimNotes[0].name}°7`;

  const four = useMemo(() => brothers(s.key), [s.key]);
  const five = `${four[0].root}7`;
  const dims = useMemo(() => familyGrips(s.key, type, strings), [s.key, type, strings]);
  const dimAt = Math.min(Number(s.dim), dims.length - 1);
  const dim = dims[dimAt];
  const moves = useMemo(() => familyMoves(s.key, type, strings, dim.frets), [s.key, type, strings, dim]);

  const homes = useMemo(() => harmonize(s.key, type, strings).filter((c) => c.home), [s.key, type, strings]);
  const homeAt = Math.min(Number(s.home), homes.length - 1);
  const home = homes[homeAt];
  const borrowed = useMemo(() => borrowNotes(s.key, type, home.frets), [s.key, type, home]);

  const card = (frets: Fingering, name: string, sub: string, names: string[], opts: { dim?: boolean; accentPc?: number } = {}, title = name) => (
    <Link key={formatFingering(frets)} href={chordBoxHref(frets, display(title))} className="bh-link">
      <GripCard frets={frets} name={name} sub={display(sub)} pcNames={names} dim={!!opts.dim} accentPc={opts.accentPc} withStaff={withStaff} />
    </Link>
  );

  return (
    <div className="bh pl">
      <section className="panel bh-controls" aria-label="Settings">
        <KeyScalePicker keyName={s.key} type={type} onKey={(k) => set("key", k)} onType={(t) => set("scale", t)} />
        <div className="field">
          <label htmlFor="bs-set">Voicing and strings</label>
          <select id="bs-set" value={s.set} onChange={(e) => set("set", e.target.value)}>
            {STRING_SETS.map((x) => (
              <option key={x.id} value={x.id}>
                {x.label}
              </option>
            ))}
          </select>
        </div>
        <label className="bh-check">
          <input type="checkbox" checked={withStaff} onChange={(e) => set("staff", e.target.checked ? "1" : "0")} />
          Show notation under each grip
        </label>
      </section>

      <section className="panel" aria-label="Meet the family">
        <h2 className="tr-h">1. Meet the family</h2>
        <p className="pl-about">
          The diminished chord in this scale is <strong className="bh-dim-text">{display(dimName)}</strong> (
          {dimNotes.map((n) => display(n.name)).join(" ")}). Lower any one of its notes a half step and that note becomes the root
          of a dominant 7th. The four dominants you get are brothers and sisters, a minor 3rd apart. One of them is{" "}
          {display(five)}, the V7 that leads to {display(homeName)}.
        </p>
        <div className="bh-origin-wrap">
          <table className="hi-timeline bh-origin-table bs-table">
            <thead>
              <tr>
                <th scope="col">Lower</th>
                <th scope="col">Chord</th>
                <th scope="col">Its notes, heard over {display(four[0].root)} in the bass</th>
              </tr>
            </thead>
            <tbody>
              {four.map((b) => (
                <tr key={b.root}>
                  <td>
                    {display(b.from)} → {display(b.root)}
                  </td>
                  <td>
                    <strong>{display(`${b.root}7`)}</strong>
                  </td>
                  <td>{b.tones.map((t) => `${display(t.name)} (${t.over})`).join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="bh-controls bs-pick">
          <div className="field">
            <label htmlFor="bs-dim">Diminished grip</label>
            <select id="bs-dim" value={String(dimAt)} onChange={(e) => set("dim", e.target.value)}>
              {dims.map((c, i) => (
                <option key={i} value={String(i)}>
                  {display(c.name)}, {span(c.frets)}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="bh-motion">
          {card(dim.frets, dim.name, "all four notes", pcNames, { dim: true })}
          <span className="bh-arrow" aria-hidden>
            →
          </span>
          {moves.map((m) => card(m.frets, `${m.brother.root}7`, `${m.brother.from} → ${m.brother.root}`, m.brother.pcNames, { accentPc: m.brother.pc }))}
        </div>
        <p className="hint cg-foot">Each one is a single fret away from the diminished grip. The copper dot is the note that moved.
          {dim.name !== dimName && ` ${display(dim.name)} and ${display(dimName)} are the same four notes with a different one in the bass.`}
        </p>
      </section>

      <section className="panel" aria-label="Borrow a brother or sister">
        <h2 className="tr-h">2. Borrow a brother or sister</h2>
        <p className="pl-about">
          Where the music says {display(five)}, play {four.slice(1, 3).map((b) => display(`${b.root}7`)).join(", ")} or{" "}
          {display(`${four[3].root}7`)} instead, then go to {display(homeName)} as usual. {display(`${four[2].root}7`)} is the familiar
          tritone substitute. The other two are its less famous relatives. Here each one moves to the nearest{" "}
          {display(homeName)} on the same strings.
        </p>
        <div className="bs-pairs">
          {moves.map((m) => (
            <div key={m.brother.root} className="bh-motion">
              {card(m.frets, `${m.brother.root}7`, m === moves[0] ? "the V7 itself" : `for ${display(five)}`, m.brother.pcNames)}
              <span className="bh-arrow" aria-hidden>
                →
              </span>
              {card(m.home.frets, m.home.name, `top ${display(m.home.top)}`, pcNames)}
            </div>
          ))}
        </div>
        <p className="hint cg-foot">
          You can also mix them. Start a line or a run of chords on {display(five)} and finish it on one of the others.
        </p>
      </section>

      <section className="panel" aria-label="Borrow one note">
        <h2 className="tr-h">3. Borrow just one note</h2>
        <p className="pl-about">
          Borrowing also works a note at a time. Hold {display(homeName)} and swap one of its notes for the note next to it in the
          scale. That neighbour always belongs to {display(dimName)}, so it wants to move back. Play the borrowed note, then let it
          settle.
          {type === "major6" && (
            <>
              {" "}
              You know one of these already: put {display(scale[7].name)} in place of {display(scale[6].name)} and{" "}
              {display(homeName)} becomes {display(scale[0].name)}maj7.
            </>
          )}
        </p>
        <div className="bh-controls bs-pick">
          <div className="field">
            <label htmlFor="bs-home">Home chord grip</label>
            <select id="bs-home" value={String(homeAt)} onChange={(e) => set("home", e.target.value)}>
              {homes.map((c, i) => (
                <option key={i} value={String(i)}>
                  {display(c.name)}, {span(c.frets)}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="bh-motion">{card(home.frets, home.name, "start here", pcNames)}</div>
        {(["up", "down"] as const).map((dir) => {
          const list = borrowed.filter((b) => b.dir === dir);
          return list.length ? (
            <div key={dir}>
              <h3 className="section-title bs-h3">Borrow the note {dir === "up" ? "above" : "below"}</h3>
              <div className="bh-motion">
                {list.map((b) =>
                  card(b.frets, `${b.from} → ${b.to}`, `then back to ${display(b.from)}`, pcNames, { accentPc: b.toPc }, `${homeName} with ${b.to} for ${b.from}`),
                )}
              </div>
            </div>
          ) : null;
        })}
        <p className="hint cg-foot">
          The copper dot is the borrowed note.
          {borrowed.length < 8 && " Some swaps are left out because they can’t be played on this grip."} Borrow two at once
          and there&rsquo;s more pull. Borrow all four in the same direction and you have the whole diminished chord.
        </p>
      </section>
    </div>
  );
}
