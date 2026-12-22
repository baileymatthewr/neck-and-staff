import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import TwoVoicesExplorer from "@/components/twoVoices/TwoVoicesExplorer";
import JumpTo, { ToolAnchor } from "@/components/site/JumpTo";

export const metadata: Metadata = {
  title: "Really Knowing the Song",
  description:
    "Kurt Rosenwinkel's way into a standard: the melody on top with the same two chord tones under it all the way through, which leads to rootless voicings and a freer bassist.",
};

export default function KnowTheSongPage() {
  return (
    <main className="page">
      <header className="masthead">
        <h1>
          Really Knowing <span>the Song</span>
        </h1>
        <p>The melody on top, two chord tones underneath, all the way through.</p>
      </header>

      <article className="about tv-article">
        <p className="about-lead">
          Most of us learn a jazz standard as a melody played over shell voicings: a bass note on the low strings with a
          3rd and a 7th above it, chord by chord. Kurt Rosenwinkel suggests a harder and more revealing way in. Keep the
          melody on top, and under it play the <strong>same two chord tones</strong> through the whole tune: the root and
          3rd of every chord, then the 3rd and 5th, the 3rd and 7th, the root and 7th, and so on.
        </p>
        <JumpTo label="Go to the two-voice tool" />

        <h2>Why it works</h2>
        <p>
          To play the melody with, say, the 3rd and 7th underneath, you have to know two things about every note of the
          song. You have to know what the melody note <em>is</em> against the chord: the 3rd, the 9th, the ♭7. And you
          have to know where that chord&rsquo;s 3rd and 7th lie just below it, in reach of your hand. Do it again with
          the root and 3rd, and again with the 3rd and 5th, and you can no longer get by on shapes. You know the melody
          and the harmony, and how they fit together, note by note. That&rsquo;s when you&rsquo;ve really learned the
          song.
        </p>
        <p>
          It matches what Rosenwinkel has taught in clinics. At a master class in Gdańsk he told guitarists to learn
          tunes completely, the changes and the melody, by heart, and to learn the root-and-7th and 3rd-and-5th pairs of
          every chord all over the neck, so the other fingers are free for bass notes and melody. Students have
          transcribed a study of his on &ldquo;Body and Soul&rdquo; built in just this way, from roots and 7ths and then
          5ths and 3rds. And talking about a Joe Henderson tune written in two lines, he described working at the
          two-voice version so he could &ldquo;get to what the tune really is.&rdquo;
        </p>

        <h2>Rootless voicings and a freer bassist</h2>
        <p>
          Look at the pairs without a root: the 3rd and 5th, the 3rd and 7th, the 5th and 7th. With the melody on top
          they&rsquo;re three-note <strong>rootless voicings</strong>, the way jazz pianists voice chords in a band. The
          3rd and 7th say whether a chord is major, minor or dominant, so the harmony is clear without the root. That
          leaves the bottom of the music to the <strong>bassist</strong>: they can play the root, walk, pedal, or
          substitute a different bass note, and you aren&rsquo;t doubling or contradicting them. In a duo or trio, the
          guitar stops being a second bass player and becomes the middle of the band.
        </p>
        <p>
          The 3rds and 7ths are also the <strong>guide tones</strong>: through a ii–V–I they move by step or stay put,
          the 7th of one chord falling to the 3rd of the next. Played under a melody, they make a little line of their
          own, which is what makes this sound like music and not like chord shapes.
        </p>

        <h2>Try it</h2>
        <p>
          Below are two tunes to start with: a short original one, and the opening of{" "}
          <strong>Pachelbel&rsquo;s Canon</strong>, which is centuries old and free for anyone to use. Its
          eight-chord ground turns up under countless later songs. Pachelbel wrote plain triads, so the version here adds
          each chord&rsquo;s diatonic 7th (D becomes Dmaj7, A becomes A7) to give the 7th pairs something to play. Most
          jazz standards are still under copyright, so their melodies can&rsquo;t be printed here, but you can type one
          in from your own lead sheet.
          Pick a pair, and the tool puts those two chord tones under every melody note, each voice moving as little as
          it can, and finds a grip for each.
        </p>
      </article>

      <ToolAnchor label="Two-voice tool">
        <Suspense>
          <TwoVoicesExplorer />
        </Suspense>
      </ToolAnchor>

      <article className="about tv-article">
        <h2>How to practise it</h2>
        <ol className="tr-steps">
          <li>
            <strong>Start with the 3rd and 7th.</strong> They move the least and say the most. Play through the whole
            tune slowly, and say what each melody note is against its chord.
          </li>
          <li>
            <strong>Then the root and 3rd.</strong> It sounds heavier and more like a full chord. Notice where the
            melody doubles one of the voices.
          </li>
          <li>
            <strong>Then 3rd and 5th, root and 7th, and 5th and 7th.</strong> Each pair puts your hand somewhere new
            under the same melody.
          </li>
          <li>
            <strong>Leave the screen.</strong> Play each pair from memory, in a second position on the neck, and with the
            melody an octave up.
          </li>
          <li>
            <strong>Mix them.</strong> Change pairs from phrase to phrase, the way you would when playing the tune for
            real.
          </li>
          <li>
            <strong>Play with a bassist</strong> (or a recording of one), using only the rootless pairs, and listen to
            how much room it leaves.
          </li>
        </ol>
        <p>
          This is the same idea as the <Link href="/triads">triads</Link> and{" "}
          <Link href="/piano-exercises/one-four-five">I–IV–V</Link> pages: know where every chord tone is, and choose
          the ones the music needs.
        </p>

        <p className="home-sources">
          Sources:{" "}
          <a href="https://www.tdpri.com/threads/kurt-rosenwinkel-chord-melody-clinic-gdansk.456598/" target="_blank" rel="noreferrer">
            Notes from Rosenwinkel&rsquo;s Gdańsk chord-melody clinic
          </a>
          {" · "}
          <a href="https://www.youtube.com/watch?v=n9lKJGkBmZQ" target="_blank" rel="noreferrer">
            Rosenwinkel&rsquo;s &ldquo;Body and Soul&rdquo; exercise (transcription)
          </a>
          {" · "}
          <a href="http://themusicofkurtrosenwinkel.blogspot.com/2012_09_01_archive.html" target="_blank" rel="noreferrer">
            The Music of Kurt Rosenwinkel: two voicings per chord
          </a>
          {" · "}
          <a href="https://downbeat.com/news/detail/shift-kurt-rosenwinkel/P2" target="_blank" rel="noreferrer">
            DownBeat: The Shifting Technique of Kurt Rosenwinkel
          </a>
        </p>
      </article>
    </main>
  );
}
