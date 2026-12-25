import type { Metadata } from "next";
import { Suspense } from "react";
import HarrisLines from "@/components/barry/HarrisLines";

export const metadata: Metadata = {
  title: "Single notes and 3rds · Barry Harris Diminished",
  description: "Barry Harris's diminished scales on guitar as single notes and in 3rds, up and down, before the chords.",
};

export default function HarrisLinesPage() {
  return (
    <>
      <section className="bh-intro">
        <p>
          Learn the scale as a line before you play it as chords. Start with single notes, up and down. Then play it in 3rds,
          one note at a time and then both together. By the end you will already have half of every chord under your fingers.
        </p>
      </section>
      <Suspense>
        <HarrisLines />
      </Suspense>
    </>
  );
}
