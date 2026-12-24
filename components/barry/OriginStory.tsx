"use client";

import Link from "next/link";
import { SCALES } from "@/lib/barryHarris";
import { CHROMATIC, DIMINISHED, ORIGINS, WHOLE_TONE, originChord, parentOf } from "@/lib/harrisOrigins";
import { display } from "./GripCard";

/** Notes coloured by the whole-tone scale they come from: dark for the one on C, copper for D♭. */
function Notes({ notes }: { notes: string[] }) {
  return (
    <div className="bh-notes">
      {notes.map((n) => (
        <span key={n} className={`bh-note ${parentOf(n) === 0 ? "" : "dim"}`}>
          <strong>{display(n)}</strong>
        </span>
      ))}
    </div>
  );
}

/** Barry Harris's creation story: where the diminished scales come from. */
export default function OriginStory() {
  return (
    <section id="origins" className="tool-anchor bh-origins" aria-labelledby="origins-title">
      <div className="about">
        <h2 id="origins-title">Where the scales come from</h2>
        <p>
          Harris liked to open a harmony class with a creation story. It follows the Book of Genesis, and it explains
          how all of his scales grow out of the same twelve notes.
        </p>
      </div>

      <ol className="bh-family">
        <li className="panel">
          <h3>The universe: the chromatic scale</h3>
          <p>In the beginning there is God, and for a musician the universe God made is the twelve notes.</p>
          <Notes notes={CHROMATIC} />
        </li>
        <li className="panel">
          <h3>Adam and Eve: the two whole-tone scales</h3>
          <p>
            Then come man and woman. Take every other note and the twelve split into two whole-tone scales, with no note
            in common. The colours show which is which: dark notes come from one parent, copper notes from the other.
          </p>
          <div className="bh-family-row">
            {WHOLE_TONE.map((w) => (
              <Notes key={w[0]} notes={w} />
            ))}
          </div>
        </li>
        <li className="panel">
          <h3>Their children: the three diminished chords</h3>
          <p>
            Each child inherits two notes from each parent. Each pair is a tritone, and Harris compared the pairs to
            genes. There are only three diminished 7th chords, and together they use all twelve notes.
          </p>
          <div className="bh-family-row">
            {DIMINISHED.map((d) => (
              <div key={d.name}>
                <h4>{display(d.name)}</h4>
                <Notes notes={d.notes} />
              </div>
            ))}
          </div>
        </li>
        <li className="panel">
          <h3>The next generation: four chords, four scales</h3>
          <p>
            Move one or two notes of a diminished chord by a half step and you get a 6th or 7th chord. In C, all four
            home chords are made from notes of {display(DIMINISHED[0].name)} and {display(DIMINISHED[1].name)}. The third
            child, <strong>{display(DIMINISHED[2].name)}</strong>, is left over. Put it back between the notes of the home
            chord and you have the diminished scale.
          </p>
          <div className="bh-origin-wrap">
            <table className="hi-timeline bh-origin-table">
              <thead>
                <tr>
                  <th scope="col">Start with</th>
                  <th scope="col">Move by a half step</th>
                  <th scope="col">Home chord</th>
                  <th scope="col">Add {display(DIMINISHED[2].name)} for the scale</th>
                </tr>
              </thead>
              <tbody>
                {ORIGINS.map((o) => {
                  const c = originChord(o.type);
                  return (
                    <tr key={o.type}>
                      <td>{display(DIMINISHED[o.from].name)}</td>
                      <td>
                        {o.how}: {o.moves.map(([a, b]) => `${display(a)} → ${display(b)}`).join(", ")}
                      </td>
                      <td>
                        <strong>{display(c.name)}</strong> ({c.chord.map(display).join(" ")})
                      </td>
                      <td>
                        <Link href={`/barry-harris/scale-grips?key=C&scale=${o.type}`}>{SCALES[o.type].label}</Link>
                        <br />
                        {c.scale.map(display).join(" ")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </li>
      </ol>

      <p className="home-sources">
        Sources:{" "}
        <a href="https://jazzschoolonline.com/evolutionary-voicings-part-i/" target="_blank" rel="noreferrer">
          Howard Rees: Evolutionary Voicings, Part I (Keyboard, 1998)
        </a>
        {" · "}
        <a href="https://jazz-hitz.musikene.eus/index.php/jazz-hitz/article/download/70/42" target="_blank" rel="noreferrer">
          Jazz-hitz: The Barry Harris harmonic theory in Chopin&rsquo;s work
        </a>
        {" · "}
        <a href="https://barryharrismethod.com/method" target="_blank" rel="noreferrer">
          The Barry Harris method
        </a>
      </p>
    </section>
  );
}
