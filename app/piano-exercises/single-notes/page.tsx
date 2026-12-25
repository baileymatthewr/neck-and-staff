import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import SingleNotes from "@/components/piano/SingleNotes";

export const metadata: Metadata = {
  title: "Single-note lines · Piano Exercises for Guitar",
  description: "Five-finger patterns, scales, a Hanon exercise and an arpeggio for guitar, one finger per fret in one position.",
};

export default function SingleNotesPage() {
  return (
    <>
      <p className="pe-back">
        <Link href="/piano-exercises">← All exercises</Link>
      </p>
      <section className="bh-intro">
        <h2 className="pe-title">Single-note lines</h2>
        <p>
          Beginning pianists put five fingers on five neighbouring keys and leave the hand there. The guitar version is one
          finger for each fret. Put four fingers over four frets and you can play two octaves of a major scale without moving
          your hand.
        </p>
        <p>
          These go from easiest to hardest. Play them slowly with a metronome, and only speed up when every note sounds the
          same.
        </p>
      </section>
      <Suspense>
        <SingleNotes />
      </Suspense>
      <article className="about tr-article">
        <h2>How to practise them</h2>
        <ol className="tr-steps">
          <li>
            <strong>Read the staff first.</strong> Say the note names out loud, then play them. Use the neck diagram only when
            you&rsquo;re stuck.
          </li>
          <li>
            <strong>Up, then down.</strong> Going down is a separate exercise, so give it the same time.
          </li>
          <li>
            <strong>Loud and soft.</strong> Play the line once loud and once quiet, as a pianist would. It should be just as
            even both ways.
          </li>
          <li>
            <strong>Change key.</strong> The fingering stays the same in every key except F, where some of the notes are
            open strings.
          </li>
        </ol>
        <p>
          When the arpeggio feels comfortable, go on to <Link href="/piano-exercises/intervals">3rds to 10ths</Link>.
        </p>
        <p className="home-sources">
          Further reading:{" "}
          <a href="https://imslp.org/wiki/32_Exercises_(Hanon,_Charles-Louis)" target="_blank" rel="noreferrer">
            IMSLP: Hanon, The Virtuoso Pianist
          </a>
          {" · "}
          <a href="https://en.wikipedia.org/wiki/The_Virtuoso_Pianist_in_60_Exercises" target="_blank" rel="noreferrer">
            Wikipedia: The Virtuoso Pianist in 60 Exercises
          </a>
        </p>
      </article>
    </>
  );
}
