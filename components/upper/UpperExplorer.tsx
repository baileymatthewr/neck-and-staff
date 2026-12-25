"use client";

import Link from "next/link";
import { Fragment, useMemo } from "react";
import { KEYS, chordBoxHref } from "@/lib/barryHarris";
import { type Fingering, STANDARD_TUNING } from "@/lib/music";
import { renderNeckMap } from "@/lib/neckMap";
import { ACCENT, INK } from "@/lib/palette";
import { keyPcNames, keyScale } from "@/lib/triads";
import {
  type Built,
  CADENCE,
  type ChordQuality,
  QUALITIES,
  REBASS,
  SHELLS,
  STRUCTURES,
  type ShellId,
  TRIAD_STRINGS,
  type TriadKind,
  bassName,
  buildOn,
  cadenceIn,
  gripNames,
  rootName,
  shellGrip,
  shellsFor,
  slashGrip,
  triadName,
  triadPcs,
  triadRoot,
} from "@/lib/upperStructures";
import GripCard, { display } from "@/components/barry/GripCard";
import { useUrlState } from "@/components/barry/useUrlState";

const ROOTS = KEYS as readonly string[];
/** The key each chord belongs to, as V, I or ii: semitones from its root up to the key note. */
const TO_KEY: Record<ChordQuality, number> = { dom7: 5, maj7: 0, m7: 10 };

/** Note names for a triad over a bass note. */
function slashNames(triad: string, kind: TriadKind, triadPc: number, bass: string, bassPc: number): string[] {
  const names = keyPcNames(triad, kind);
  if (!triadPcs(triadPc, kind).includes(bassPc)) names[bassPc] = bass;
  return names;
}

const topThree = (f: Fingering) => TRIAD_STRINGS.map((s) => f[s]!) as [number, number, number];

/** Build triads on a shell grip, then use them as slash chords. */
export default function UpperExplorer() {
  const [s, set] = useUrlState({ key: "C", q: "dom7", grip: "654", tri: "II", staff: "0" }, (k, v) =>
    k === "key" ? ROOTS.includes(v) : k === "q" ? v in QUALITIES : k === "grip" ? v in SHELLS : k === "staff" ? v === "0" || v === "1" : true,
  );
  const quality = s.q as ChordQuality;
  const rootPc = ROOTS.indexOf(s.key);
  const root = rootName(rootPc, quality);
  const chord = `${root}${QUALITIES[quality].suffix}`;
  const withStaff = s.staff === "1";

  const shells = useMemo(() => shellsFor(rootPc, quality), [rootPc, quality]);
  const shellId = shells.includes(s.grip as ShellId) ? (s.grip as ShellId) : shells[0];
  const shell = useMemo(() => shellGrip(rootPc, quality, shellId), [rootPc, quality, shellId]);
  const all = STRUCTURES[quality];
  const built = useMemo(
    () => all.map((x) => buildOn(shell, shellId, rootPc, x)).filter((b): b is Built => b !== null),
    [all, shell, shellId, rootPc],
  );
  const missing = all.filter((x) => !built.some((b) => b.structure.id === x.id));

  // The chosen triad; when it isn't in this chord's list, the first one that fits the grip.
  const structure = all.find((x) => x.id === s.tri) ?? built[0].structure;
  const chosen = built.find((b) => b.structure.id === structure.id);
  const triRoot = triadRoot(root, structure);
  const triad = triadName(triRoot, structure.kind);
  const triPc = (rootPc + structure.semis) % 12;
  const names = gripNames(root, rootPc, quality, { root: triRoot, kind: structure.kind });

  const near = useMemo(() => {
    if (chosen) return topThree(chosen.frets);
    const f = shell.find((x) => x !== null)!;
    return [f, f, f] as [number, number, number];
  }, [chosen, shell]);
  const slash = useMemo(() => slashGrip(triadPcs(triPc, structure.kind), rootPc, near), [triPc, structure, rootPc, near]);

  const neck = chosen
    ? renderNeckMap({
        maxFret: 17,
        background: "#ffffff",
        markAt: (string, fret) =>
          chosen.frets[string] === fret
            ? { label: display(names[(STANDARD_TUNING[string] + fret) % 12]), fill: TRIAD_STRINGS.includes(string) ? ACCENT : INK, text: "#ffffff" }
            : null,
      })
    : null;

  const rebass = useMemo(
    () =>
      REBASS[structure.kind].map((r) => {
        const pc = (triPc + r.semis) % 12;
        const bass = bassName(triRoot, structure.kind, pc, /^m(?!aj)/.test(r.symbol) ? "m7" : "dom7");
        return { ...r, pc, bass, frets: slashGrip(triadPcs(triPc, structure.kind), pc, near) };
      }),
    [structure, triRoot, triPc, near],
  );

  const keyPc = (rootPc + TO_KEY[quality]) % 12;
  const keyName = rootName(keyPc, "maj7");
  const cadence = useMemo(() => cadenceIn(keyPc), [keyPc]);

  const boxed = (frets: Fingering, name: string, sub: string, pcNames: string[]) => (
    <Link href={chordBoxHref(frets, display(name))} className="bh-link pe-card">
      <GripCard frets={frets} name={name} sub={sub} pcNames={pcNames} dim={false} withStaff={withStaff} />
    </Link>
  );

  return (
    <div className="bh cg us">
      <section className="panel bh-controls" aria-label="Settings">
        <div className="field">
          <label htmlFor="us-key">Chord root</label>
          <select id="us-key" value={s.key} onChange={(e) => set("key", e.target.value)}>
            {ROOTS.map((k, pc) => (
              <option key={k} value={k}>
                {display(rootName(pc, quality))}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="us-q">Kind of chord</label>
          <select id="us-q" value={quality} onChange={(e) => set("q", e.target.value)}>
            {(Object.keys(QUALITIES) as ChordQuality[]).map((q) => (
              <option key={q} value={q}>
                {QUALITIES[q].label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="us-grip">Start from this grip</label>
          <select id="us-grip" value={shellId} onChange={(e) => set("grip", e.target.value)}>
            {shells.map((id) => (
              <option key={id} value={id}>
                {SHELLS[id].label}
              </option>
            ))}
          </select>
        </div>
        <label className="bh-check">
          <input type="checkbox" checked={withStaff} onChange={(e) => set("staff", e.target.checked ? "1" : "0")} />
          Show notation under each grip
        </label>
      </section>

      <section className="panel" aria-label="Build on the grip">
        <h2 className="section-title">1. Build on the grip: triads over {display(chord)}</h2>
        <p className="hint">
          The first box is your starting grip. In every other box its 3rd and 7th haven&rsquo;t moved, and the top three
          strings are a triad. Choose one to see it on the neck and as a slash chord.
        </p>
        <div className="pe-row">
          <div className="pe-card">
            <GripCard frets={shell} name={chord} sub="starting grip" pcNames={gripNames(root, rootPc, quality)} dim={false} withStaff={withStaff} />
          </div>
          <span className="bh-arrow" aria-hidden="true">
            →
          </span>
          {built.map((b) => {
            const r = triadRoot(root, b.structure);
            return (
              <div key={b.structure.id} className="pe-card">
                <GripCard
                  frets={b.frets}
                  name={`${root}${b.structure.symbol}`}
                  sub={`${display(triadName(r, b.structure.kind))} triad: ${b.structure.tones.join(" ")}`}
                  pcNames={gripNames(root, rootPc, quality, { root: r, kind: b.structure.kind })}
                  dim={false}
                  withStaff={withStaff}
                  selected={b.structure.id === structure.id}
                  onClick={() => set("tri", b.structure.id)}
                />
              </div>
            );
          })}
        </div>
        {neck && (
          <>
            <div className="bh-neck" dangerouslySetInnerHTML={{ __html: neck.svg.replace(/ width="[^"]+" height="[^"]+"/, ' width="100%"') }} />
            <p className="hint">
              {display(`${root}${structure.symbol}`)}: the copper notes are the {display(triad)} triad, and the dark notes
              are what&rsquo;s left of your starting grip.
              {!chosen?.hasRoot && <> The root is left out so the hand can reach. A bassist would play it.</>}
            </p>
          </>
        )}
        {missing.length > 0 && (
          <div className="us-other">
            <span className="tr-muted">Out of reach from this grip, but fine as slash chords:</span>
            {missing.map((m) => (
              <button key={m.id} type="button" aria-pressed={m.id === structure.id} onClick={() => set("tri", m.id)}>
                {display(triadName(triadRoot(root, m), m.kind))}
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="panel" aria-label="As a slash chord">
        <h2 className="section-title">
          2. As a slash chord: {display(triad)}/{display(root)}
        </h2>
        <div className="us-compare">
          {slash && boxed(slash, `${triad}/${root}`, `${structure.roman} over the root`, slashNames(triRoot, structure.kind, triPc, root, rootPc))}
          <p>
            {chosen
              ? "Now let go of the 3rd and 7th and put the root in the bass."
              : "This triad doesn’t fit above your starting grip, so play it over just the root."}{" "}
            In a band where someone else plays{" "}
            {display(chord)}, <strong>{display(`${triad}/${root}`)}</strong> still says{" "}
            <strong>{display(`${root}${structure.symbol}`)}</strong>: the triad gives {structure.tones.join(", ")}. By
            itself, it sounds like {display(structure.alone.replace("{R}", root).replace("{T}", triad))}.
          </p>
        </div>
      </section>

      <section className="panel" aria-label="Same triad, new bass note">
        <h2 className="section-title">3. Same triad, new bass: {display(triad)} over other notes</h2>
        <p className="hint">Only the bass note decides what the {display(triad)} triad means. Under each grip is the chord it stands for, sometimes with the 3rd or 7th left out.</p>
        <div className="pe-row">
          {rebass.map(
            (r) =>
              r.frets && (
                <Fragment key={r.semis}>
                  {boxed(r.frets, `${triad}/${r.bass}`, `${display(`${r.bass}${r.symbol}`)}: ${r.tones}`, slashNames(triRoot, structure.kind, triPc, r.bass, r.pc))}
                </Fragment>
              ),
          )}
        </div>
      </section>

      <section className="panel" aria-label="ii–V–I in slash chords">
        <h2 className="section-title">4. In a progression: ii–V–I in {display(keyName)}, all slash chords</h2>
        <p className="hint">
          Four major triads. The bass notes are all at the same fret, and the top voices move by a few frets at most.
        </p>
        <div className="pe-row">
          {CADENCE.map((c, i) => {
            const tPc = (keyPc + c.triad) % 12;
            const bPc = (keyPc + c.bass) % 12;
            const inKey = (pc: number) => keyScale(keyName, "major").find((d) => d.pc === pc)?.name ?? rootName(pc, "maj7");
            const t = inKey(tPc);
            const b = inKey(bPc);
            return (
              <Fragment key={i}>
                {i > 0 && (
                  <span className="bh-arrow" aria-hidden="true">
                    →
                  </span>
                )}
                {boxed(cadence[i], `${t}/${b}`, `${c.degree}: ${display(`${b}${c.symbol}`)}`, slashNames(t, "major", tPc, b, bPc))}
              </Fragment>
            );
          })}
        </div>
        <p className="hint cg-foot">Click any slash-chord grip to open it in the Chord Box Maker.</p>
      </section>
    </div>
  );
}
