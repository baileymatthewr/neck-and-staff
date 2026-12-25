import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import FamilyExplorer from "@/components/barry/FamilyExplorer";

export const metadata: Metadata = {
  title: "Brothers and sisters · Barry Harris Diminished",
  description: "Barry Harris's family of four dominant 7th chords from one diminished chord, and how to borrow chords and notes from it on guitar.",
};

export default function BrothersAndSistersPage() {
  return (
    <>
      <section className="bh-intro">
        <p>
          Barry Harris taught harmony as a family. In his{" "}
          <Link href="/barry-harris#origins">creation story</Link>, the diminished chords are the children of the two whole-tone
          scales. Each diminished chord gives you four dominant 7th chords, and he called those four{" "}
          <strong>brothers and sisters</strong>. They are so closely related that one can stand in for another.
        </p>
        <p>
          There are two ways to borrow here. You can borrow a whole chord from a brother or sister, or you can borrow a single
          note from the diminished chord they all share.
        </p>
      </section>
      <Suspense>
        <FamilyExplorer />
      </Suspense>
      <article className="about tr-article">
        <h2>How to practise it</h2>
        <ol className="tr-steps">
          <li>
            <strong>Learn one family.</strong> Hold a diminished grip and lower one note at a time, putting each back before you
            move the next. Say the name of each dominant.
          </li>
          <li>
            <strong>Learn the other two.</strong> There are only three diminished chords, so three families cover all twelve
            dominant 7ths.
          </li>
          <li>
            <strong>Borrow in a tune.</strong> Find a V7 that lasts a whole bar. Play the written chord for two beats and a
            brother or sister for the other two.
          </li>
          <li>
            <strong>Borrow a note.</strong> When a chord lasts for a bar or more, keep three fingers still and let one voice step
            away and come back. Try each voice in turn.
          </li>
          <li>
            <strong>Listen to the melody.</strong> If the borrowed chord clashes with the tune, try another member of the family.
          </li>
        </ol>
        <p className="home-sources">
          Sources:{" "}
          <a href="https://jazzschoolonline.com/evolutionary-voicings-part-i/" target="_blank" rel="noreferrer">
            Howard Rees: Evolutionary Voicings, Part I (Keyboard, 1998)
          </a>
          {" · "}
          <a href="https://barryharrismethod.com/method" target="_blank" rel="noreferrer">
            The Barry Harris method
          </a>
        </p>
      </article>
    </>
  );
}
