import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import IntervalExplorer from "@/components/piano/IntervalExplorer";

export const metadata: Metadata = {
  title: "3rds to 10ths · Piano Exercises for Guitar",
  description: "Move up a major scale in 3rds, 4ths, 5ths, 6ths, 7ths and 10ths on guitar, one note at a time and then both together.",
};

export default function IntervalsPage() {
  return (
    <>
      <p className="pe-back">
        <Link href="/piano-exercises">← All exercises</Link>
      </p>
      <section className="bh-intro">
        <h2 className="pe-title">3rds, 4ths, 5ths, 6ths, 7ths and 10ths</h2>
        <p>
          Pianists practise scales in two notes at once, often starting with 3rds. On guitar the two notes go on two
          different strings, and each interval has only two shapes per pair of strings. Once you know them, you can move any of
          these up and down a scale.
        </p>
        <p>
          For each interval, play it as a line first, then both notes together. 3rds are the best place to start. The wider
          ones ask more of your picking hand, because there are strings in between to skip.
        </p>
      </section>
      <Suspense>
        <IntervalExplorer />
      </Suspense>
      <article className="about tr-article">
        <h2>How to practise them</h2>
        <ol className="tr-steps">
          <li>
            <strong>Hear the size.</strong> Say &ldquo;major&rdquo; or &ldquo;minor&rdquo; as you play each 3rd, 6th, 7th or
            10th. For 4ths and 5ths, find the one that isn&rsquo;t perfect.
          </li>
          <li>
            <strong>Bring out one voice.</strong> Play the top note louder than the bottom, then swap. Pianists do this all the
            time, and it&rsquo;s harder than it sounds.
          </li>
          <li>
            <strong>Keep a finger down.</strong> If a finger is on the same string for the next pair, slide it instead of
            lifting it.
          </li>
          <li>
            <strong>Pair them up.</strong> Play a scale in 3rds and then in 6ths. They use the same notes the other way up. Then
            compare 3rds with 10ths.
          </li>
          <li>
            <strong>Change strings.</strong> The shapes shift by a fret when the B string is involved, so learn those pairs
            separately.
          </li>
        </ol>
        <p>
          Next, add a third note: <Link href="/piano-exercises/one-four-five">I–IV–V on strings 4-3-2</Link>.
        </p>
        <p className="home-sources">
          Further reading:{" "}
          <a href="https://www.thisisclassicalguitar.com/lesson-scales-3rds-6ths-octaves-10ths/" target="_blank" rel="noreferrer">
            This Is Classical Guitar: Scales in 3rds, 6ths, octaves and 10ths
          </a>
          {" · "}
          <a href="https://www.guitarworld.com/lessons/going-the-distance-a-crash-course-in-intervals" target="_blank" rel="noreferrer">
            Guitar World: A crash course in intervals
          </a>
        </p>
      </article>
    </>
  );
}
