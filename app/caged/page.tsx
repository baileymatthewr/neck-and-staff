import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import CagedExplorer from "@/components/caged/CagedExplorer";
import JumpTo, { ToolAnchor } from "@/components/site/JumpTo";

export const metadata: Metadata = {
  title: "The CAGED System",
  description: "One chord in five shapes up the neck, the note to pivot on between them, and chords up in 4ths inside four frets.",
};

/** Where each shape hands over to the next. The strings are the same for every chord. */
const PIVOTS = [
  { from: "C", to: "A", string: "5th (A)", c: "fret 3" },
  { from: "A", to: "G", string: "3rd (G)", c: "fret 5" },
  { from: "G", to: "E", string: "6th (low E)", c: "fret 8" },
  { from: "E", to: "D", string: "4th (D)", c: "fret 10" },
  { from: "D", to: "C", string: "2nd (B)", c: "fret 13" },
];

export default function CagedPage() {
  return (
    <main className="page">
      <header className="masthead">
        <h1>
          The <span>CAGED</span> System
        </h1>
        <p>Five shapes you already know, and the notes that join them.</p>
      </header>

      <article className="about tr-article">
        <p className="about-lead">
          The open chords C, A, G, E and D are five shapes that cover the whole neck. The jazz guitarist{" "}
          <strong>Joe Pass</strong> taught from them. What makes them useful is that they keep you{" "}
          <strong>anchored</strong>: whichever shape you&rsquo;re in, you know which note to pivot on to reach the next
          one.
        </p>
        <JumpTo label="Go to the CAGED explorer" />

        <h2>A shape is not a chord</h2>
        <p>
          Slide an open chord up the neck, let your first finger do the job of the nut, and the shape stays the same while
          the chord changes. An E shape at the 8th fret is a C chord. So is an A shape at the 3rd. Every major chord can be
          played in all five shapes, and going up the neck they always come in the same order:{" "}
          <strong>C, A, G, E, D</strong>, then C again an octave higher. You can start anywhere in the loop. A G chord
          starts with its open G shape, then goes E, D, C, A and back to G.
        </p>

        <h2>The pivots</h2>
        <p>
          Two neighbouring shapes overlap, and they always share a root. That note is the pivot: it&rsquo;s near the top of
          the shape you&rsquo;re leaving and near the bottom of the one you&rsquo;re going to. The fret depends on the
          chord, but the string never changes:
        </p>
      </article>

      <div className="hi-timeline-wrap">
        <table className="hi-timeline">
          <thead>
            <tr>
              <th scope="col">Move</th>
              <th scope="col">Pivot on the root on the</th>
              <th scope="col">For a C chord</th>
            </tr>
          </thead>
          <tbody>
            {PIVOTS.map((p) => (
              <tr key={p.from}>
                <th scope="row">
                  {p.from} shape → {p.to} shape
                </th>
                <td>{p.string} string</td>
                <td>{p.c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <article className="about tr-article">
        <h2>Up in 4ths, without moving</h2>
        <p>
          The shapes also work sideways. Stay in one place and take them in the order <strong>E, A, D, G, C</strong>, and
          each chord is a 4th above the last. At the 5th fret that gives A, D, G, C and F: the start of the cycle of
          fourths, under one hand.
        </p>
        <p>
          It works because the strings are tuned in 4ths, so the root crosses to the next string at the same fret. The one
          exception is the B string, tuned a 3rd above the G string, so the root of the C shape sits one fret higher. The
          cycle then carries on with the E shape, one fret up. Keep to four frets and you get between three chords (from a
          C shape) and seven (from an E shape) before you have to move. Then you pivot, and do it again from the next
          shape.
        </p>
      </article>

      <ToolAnchor label="CAGED explorer">
        <Suspense>
          <CagedExplorer />
        </Suspense>
      </ToolAnchor>

      <article className="about tr-article">
        <h2>How to practise it</h2>
        <ol className="tr-steps">
          <li>
            <strong>Pivots only.</strong> Play just the shared root between each pair of shapes, up the neck and back down,
            and say the name of the shape you&rsquo;re heading for.
          </li>
          <li>
            <strong>One chord, five shapes.</strong> Now play the chords. Keep the pivot finger&rsquo;s note in your ear
            while the hand moves around it.
          </li>
          <li>
            <strong>4ths in place.</strong> Stop in one position and go up in 4ths inside the four frets, naming each chord
            as you play it.
          </li>
          <li>
            <strong>Put them together.</strong> Play the 4ths, return to your first chord, pivot to the next shape and play
            the 4ths from there. Carry on until you&rsquo;re back at the shape you started with.
          </li>
          <li>
            <strong>Change chord.</strong> Start from G, then E, A and D, so that each shape gets a turn at the bottom of
            the neck.
          </li>
        </ol>
        <p>
          The full G shape is hard to hold as a barre chord, so away from the nut this page leaves out its high string. For
          smaller pieces of the same shapes, see <Link href="/triads">Triads &amp; Inversions</Link>.
        </p>
        <p className="home-sources">
          Further reading:{" "}
          <a href="https://www.daddario.com/blogs/guitar/guitarists-guide-to-the-caged-system" target="_blank" rel="noreferrer">
            D&rsquo;Addario: Guitarist&rsquo;s Guide to the CAGED System
          </a>
          {" · "}
          <a href="http://guitarharmony.blogspot.com/2006/12/caged-fingering-concept.html" target="_blank" rel="noreferrer">
            Guitar Harmony: The CAGED fingering concept, from a Joe Pass video
          </a>
        </p>
      </article>
    </main>
  );
}
