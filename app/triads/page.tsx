import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import TriadExplorer from "@/components/triads/TriadExplorer";
import JumpTo, { ToolAnchor } from "@/components/site/JumpTo";

export const metadata: Metadata = {
  title: "Triads, Inversions and Open Triads",
  description: "The seven triads of any major or minor key on guitar: root position, inversions, close and open voicings.",
};

export default function TriadsPage() {
  return (
    <main className="page">
      <header className="masthead">
        <h1>
          Triads <span>&amp; Inversions</span>
        </h1>
        <p>The seven chords of any key, in every inversion, close and open.</p>
      </header>

      <article className="about tr-article">
        <p className="about-lead">
          Almost all the harmony you&rsquo;ll read is built from <strong>triads</strong>: three notes stacked in thirds.
          Learn the triads of a key in each inversion, close together and spread apart, and you can find a chord
          anywhere on the neck, and read it from the page the way a pianist or a choir does.
        </p>
        <JumpTo label="Go to the triad explorer" />

        <h2>What a triad is</h2>
        <p>
          Start on any note (the <strong>root</strong>), skip a letter for the <strong>3rd</strong>, and skip another for
          the <strong>5th</strong>: C–E–G, D–F–A, A♭–C–E♭. Every triad is spelled on every other letter like that. What
          changes is the size of the two thirds, and that gives the four kinds of triad:
        </p>
        <ul className="tr-qualities">
          <li>
            <strong>Major</strong>: a major 3rd, then a minor 3rd (C–E–G)
          </li>
          <li>
            <strong>Minor</strong>: a minor 3rd, then a major 3rd (A–C–E)
          </li>
          <li>
            <strong>Diminished</strong>: two minor 3rds (B–D–F), written B°
          </li>
          <li>
            <strong>Augmented</strong>: two major 3rds (C–E–G♯), written C+
          </li>
        </ul>

        <h2>The triads of a key</h2>
        <p>
          Build a triad on each note of a scale, using only that scale&rsquo;s notes, and you get the key&rsquo;s seven
          chords. Roman numerals name them by scale degree: capitals for major, lower case for minor, ° for diminished
          and + for augmented. Every major key has the same pattern, <strong>I ii iii IV V vi vii°</strong>, so in A♭
          major the chords are A♭, B♭m, Cm, D♭, E♭, Fm and G°. Natural minor keys go{" "}
          <strong>i ii° III iv v VI VII</strong>. Music in minor keys usually raises the 7th note for its V chord
          (harmonic minor), which turns v into a major <strong>V</strong> and VII into <strong>vii°</strong>, and makes
          III augmented.
        </p>

        <h2>Inversions</h2>
        <p>
          An inversion is about which chord tone is at the bottom. With the root at the bottom the chord is in{" "}
          <strong>root position</strong>. With the 3rd at the bottom it&rsquo;s in <strong>1st inversion</strong>,
          written C/E (or C<sup>6</sup> in figured bass). With the 5th at the bottom it&rsquo;s in{" "}
          <strong>2nd inversion</strong>, C/G (C<sup>6</sup>
          <sub>4</sub>). On three strings, the three inversions of a chord climb the neck one after another: move the
          bottom note up to the top and you have the next inversion.
        </p>

        <h2>Close and open triads</h2>
        <p>
          In a <strong>close</strong> triad the three notes sit as close together as they can, inside one octave, so on
          guitar they fit on three neighbouring strings. In an <strong>open</strong> triad the middle note moves up an
          octave, so the chord spreads past an octave and there&rsquo;s room for another chord tone in each gap. On
          guitar, open triads skip a string. Choirs and string sections spread their chords like this, so open triads
          make a guitar sound wider and more like an ensemble, and they&rsquo;re the shapes you meet when reading SATB
          parts.
        </p>
      </article>

      <ToolAnchor label="Triad explorer">
        <Suspense>
          <TriadExplorer />
        </Suspense>
      </ToolAnchor>

      <article className="about tr-article">
        <h2>How to practise them</h2>
        <ol className="tr-steps">
          <li>
            <strong>One chord, three inversions.</strong> Pick a string set and play the I chord&rsquo;s inversions up
            the neck. Say the bottom note&rsquo;s name and which chord tone it is as you play.
          </li>
          <li>
            <strong>Up the scale.</strong> Switch to <em>Up the scale</em> and play the seven chords in one inversion,
            saying the numerals: I, ii, iii… Then do the other two inversions.
          </li>
          <li>
            <strong>Change key.</strong> The shapes for each kind of triad never change, only where they sit. Try D, A♭
            and A minor, then the keys you read in most.
          </li>
          <li>
            <strong>Open them up.</strong> Do the same with open triads, and listen to how much bigger the same chords
            sound.
          </li>
          <li>
            <strong>Connect them.</strong> Move between chords by the nearest inversion instead of jumping up the
            neck. <Link href="/piano-exercises/one-four-five">Piano for Guitar</Link> walks through this with I–IV–V.
          </li>
        </ol>
      </article>
    </main>
  );
}
