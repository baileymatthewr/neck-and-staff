import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import UpperExplorer from "@/components/upper/UpperExplorer";
import JumpTo, { ToolAnchor } from "@/components/site/JumpTo";

export const metadata: Metadata = {
  title: "Upper Structures",
  description: "Build triads on top of a shell grip to get 9ths, 13ths and altered chords, then use the same triads as slash chords.",
};

export default function UpperStructuresPage() {
  return (
    <main className="page">
      <header className="masthead">
        <h1>
          Upper <span>Structures</span>
        </h1>
        <p>A plain triad on top of a chord you already hold.</p>
      </header>

      <article className="about tr-article">
        <p className="about-lead">
          Chords generally consist of a root, 3rd, and 5th. Once you stack another 3rd or more on top of that, you
          start getting into upper structures. This can get very complicated very quickly, but think of upper structures as
          &ldquo;stacked triads&rdquo;. Due to the physics of playing guitar, you must make compromises with your
          fingerings where you target sounds, dissonant or consonant.
        </p>
        <JumpTo label="Go to the upper-structure explorer" />

        <h2>What counts as an upper structure</h2>
        <p>
          Keep stacking thirds on a 7th chord and you go past the 7th to the 9th, 11th and 13th, the chord&rsquo;s{" "}
          <strong>tensions</strong>. An upper structure is an ordinary major or minor triad that contains at least one of
          them. Over Cmaj7, G major (G B D) qualifies because D is the 9th. E minor (E G B) doesn&rsquo;t, because all
          three notes are already in the chord. Triads with a natural 11th are left out over major and dominant chords,
          where it clashes with the 3rd.
        </p>
        <p>
          Dominant chords have the most to choose from, because they also take altered tensions: ♭9, ♯9, ♯11 and ♭13. Over
          C7, E♭ major gives C7♯9, G♭ major gives C7♭9♯11, and A major gives C13♭9.
        </p>

        <h2>How to build one from a grip</h2>
        <ol className="tr-steps">
          <li>
            <strong>Start with a shell.</strong> Hold just the root, 3rd and 7th, on the 6-5-4, 5-4-3 or 6-4-3 strings.
          </li>
          <li>
            <strong>Keep the 3rd and 7th still.</strong> They say what kind of chord it is, so they stay put. The root is
            the one you can drop.
          </li>
          <li>
            <strong>Complete a triad on the G, B and high E strings.</strong> Any inversion will do, as long as it&rsquo;s
            in reach.
          </li>
        </ol>
        <p>
          The grip decides which triads you can reach. On strings 6-5-4 the top three are free, so nearly any triad can go
          there. On 5-4-3 the 7th is already on the G string, so the triad has to contain the 7th. On 6-4-3 the 3rd is
          there, so it has to contain the 3rd (over a minor 7th that leaves nothing useful, so the explorer skips it). Some grips you may know already turn out to be upper structures: C7♯9 as
          x32343 is a C7 shell with E♭ major on top.
        </p>

        <h2>From upper structure to slash chord</h2>
        <p>
          A slash chord names a chord and the bass note under it: <strong>D/C</strong> is a D triad over C. Take the upper
          structure, let go of the 3rd and 7th, and play the root in the bass, and that&rsquo;s what you have. It&rsquo;s
          easier to hold and more open, but it says less. With a pianist or another guitarist playing C7, D/C is heard as
          C13♯11. Alone, it could belong to C major or C7.
        </p>
        <p>
          Not every slash chord is an upper structure. If the bass is one of the triad&rsquo;s own notes, as in A♭/C, it is
          simply an inversion. The explorer tells you what each one sounds like by itself.
        </p>

        <h2>Three ways to use them</h2>
        <ul>
          <li>
            <strong>Over the root.</strong> When the chart says C7, play D/C, G♭/C or A/C for a different colour each time.
          </li>
          <li>
            <strong>One triad, a moving bass.</strong> Hold a D triad and change what&rsquo;s under it: over E it&rsquo;s
            E9sus4, over G it&rsquo;s Gmaj9, over B it&rsquo;s Bm7.
          </li>
          <li>
            <strong>Through a progression.</strong> A ii–V–I in C can be F/D, F/G, D♭/G, G/C: four major triads, for Dm7,
            G9sus4, G7♭9♯11 and Cmaj9.
          </li>
        </ul>
      </article>

      <ToolAnchor label="Upper-structure explorer">
        <Suspense>
          <UpperExplorer />
        </Suspense>
      </ToolAnchor>

      <article className="about tr-article">
        <h2>How to practise them</h2>
        <ol className="tr-steps">
          <li>
            <strong>One shell, every triad.</strong> Stay on one dominant chord. Play the shell, then each triad above it,
            and name both the triad and the notes it adds.
          </li>
          <li>
            <strong>Resolve it.</strong> Follow each dominant with the major chord a 4th above (C7 to Fmaj7) and listen to
            where each tension wants to go.
          </li>
          <li>
            <strong>Switch to the slash chord.</strong> Play the full grip, then the same triad over just the root, and
            hear what goes missing.
          </li>
          <li>
            <strong>Change the bass.</strong> Keep one triad ringing and move only the bass note, saying the new chord each
            time.
          </li>
          <li>
            <strong>Use one in a tune.</strong> Pick a single V chord in a song you know and try two or three upper
            structures there. Check them against the melody note.
          </li>
        </ol>
        <p>
          The rootless grips here pick up where <Link href="/know-the-song">Really Knowing the Song</Link> leaves off. For
          the triads themselves, see <Link href="/triads">Triads &amp; Inversions</Link>.
        </p>
        <p className="home-sources">
          Further reading:{" "}
          <a href="https://jazzguitar.be/blog/upper-structure-triads" target="_blank" rel="noreferrer">
            Jazz Guitar Online: Upper structure triads
          </a>
          {" · "}
          <a href="https://jazz-guitar-licks.com/blog/chords/upper-structure-triads.html" target="_blank" rel="noreferrer">
            Jazz Guitar Licks: Upper structure triads for guitar
          </a>
          {" · "}
          <a
            href="https://www.tedgreene.com/images/lessons/students/Bass-EnhancedTriads_SlashChords_Primer_byTomasCampbell.pdf"
            target="_blank"
            rel="noreferrer"
          >
            TedGreene.com: Slash chords primer by Tomas Campbell (PDF)
          </a>
        </p>
      </article>
    </main>
  );
}
