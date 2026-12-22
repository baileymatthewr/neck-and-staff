import type { Metadata } from "next";
import { Suspense } from "react";
import HarmonicExplorer from "@/components/harmonics/HarmonicExplorer";
import JumpTo, { ToolAnchor } from "@/components/site/JumpTo";
import { RopeFigure } from "@/components/harmonics/StringWave";

export const metadata: Metadata = {
  title: "The Harmonic Series",
  description: "How the harmonic series works, and how to find it yourself on one guitar string, like the loops of a jump rope.",
};

export default function HarmonicSeriesPage() {
  return (
    <main className="page">
      <header className="masthead">
        <h1>
          The Harmonic <span>Series</span>
        </h1>
        <p>Everything you need to find it is one string and a light touch.</p>
      </header>

      <article className="about hs-article">
        <p className="about-lead">
          Pluck an open string and you don&rsquo;t hear just one pitch. You hear the note you expect plus a stack of
          fainter, higher notes above it: an octave, an octave and a fifth, two octaves, and on up. That stack is the
          <strong> harmonic series</strong>. Its notes are called harmonics (or overtones), and their mix is a big part of
          why a guitar sounds like a guitar. You can pull each one out on its own and hear it clearly.
        </p>
        <JumpTo label="Go to the harmonic explorer" />

        <h2>Think of a jump rope</h2>
        <p>
          Two people swing a jump rope, one at each end. Their hands barely move, but the middle of the rope swings in
          one big loop. A guitar string is that rope: the <strong>nut</strong> and the <strong>bridge</strong> are the two
          people holding it still, and the string swings between them.
        </p>
        <p>
          Now a friend steps into the middle and holds the rope there, perfectly still, while the ends keep swinging.
          The rope can&rsquo;t make one big loop any more. It makes two loops, each half as long, and each swings twice
          as fast. Two friends at the thirds make three loops, three times as fast. The still points are called{" "}
          <strong>nodes</strong>, and the rope can only ever swing in a whole number of loops, because each end has to
          stay put.
        </p>
      </article>

      <div className="hs-ropes">
        <RopeFigure n={1} caption="Just the two ends holding it: one loop, the open string." />
        <RopeFigure n={2} caption="A friend holds the middle: two loops, twice as fast, an octave up." />
        <RopeFigure n={3} caption="Two friends at the thirds: three loops, three times as fast, an octave and a 5th up." />
      </div>

      <article className="about hs-article">
        <p>
          On the guitar, your fingertip is the friend. Rest it <em>lightly</em> on the string, right over a node,
          without pressing it to the fret. Pressing would make a new, shorter string. Touching just forces a still point
          there, so only the ways of swinging that already hold still at that spot keep going. Pluck, lift your finger,
          and that harmonic rings on by itself.
        </p>
        <p>
          With <em>n</em> loops the string vibrates <em>n</em> times as fast as the open string, so it sounds{" "}
          <em>n</em> times the frequency: 2 loops an octave up, 3 loops an octave and a fifth, 4 loops two octaves. Pick
          a number below to watch it swing and see where its nodes fall on the neck.
        </p>
      </article>

      <ToolAnchor label="Harmonic explorer">
        <Suspense>
          <HarmonicExplorer />
        </Suspense>
      </ToolAnchor>

      <article className="about hs-article">
        <h2>Find them yourself, with one string</h2>
        <p>You don&rsquo;t need a chart. Take the low E string and work them out:</p>
        <ol className="hs-steps">
          <li>
            <strong>Halve it.</strong> The 12th fret is halfway between the nut and the bridge. Touch the string right
            over the 12th fret wire, pluck, and let go: a bell-like E an octave up. That&rsquo;s two loops. Fret the
            12th fret normally and you get the same note.
          </li>
          <li>
            <strong>Cut it in three.</strong> A third of the way along is over the 7th fret, and two thirds is over the
            19th. Both give the same B, an octave and a fifth up. Three loops, two nodes, and either node works.
          </li>
          <li>
            <strong>Cut it in four.</strong> The quarter points are over the 5th fret and over the 24th (or where the
            24th would be). Both give E two octaves up. The middle quarter point is the 12th fret again, but touching
            there gives the octave instead: two loops also hold still there, and the lower harmonic wins.
          </li>
          <li>
            <strong>Cut it in five.</strong> Now the nodes don&rsquo;t land on fret wires. Look just toward the nut from
            the 4th fret, from the 9th and from the 16th. You&rsquo;ll find a G♯, two octaves and a major third up.
          </li>
          <li>
            <strong>Let your ear find the rest.</strong> Pluck near the bridge again and again while you slide one
            finger very lightly along the string toward the nut. Most spots give a dull thud, but every so often a chime
            pops out. Each one is a node. Count how many equal parts it splits the string into and you know which
            harmonic it is.
          </li>
          <li>
            <strong>Watch the nodes with paper riders.</strong> Fold a few tiny strips of paper into little V shapes
            and hang them along the string: one over the 7th fret, one over the 12th, one over the 19th. Touch the 7th
            fret lightly and pluck near the bridge. The riders at the 7th and 19th frets sit still on their nodes, and the
            one at the 12th, which is now in the middle of a loop, jumps off. This is the experiment that first showed
            the nodes, more than 300 years ago.
          </li>
          <li>
            <strong>Check it with a ruler.</strong> Measure from the nut to the saddle (on many guitars about 650 mm, or
            25.5 inches) and divide by 2, 3, 4, 5… Every mark you can make that way is a node.
          </li>
        </ol>

        <h2>A little out of tune with the frets</h2>
        <p>
          Frets are spaced for equal temperament, which splits the octave into twelve equal steps. The harmonic series
          doesn&rsquo;t care about that. The octaves and fifths land almost exactly where the frets do, but the 5th
          harmonic (the major third) is about 14 cents flat of the fretted note, and the 7th (the minor seventh) is about
          31 cents flat, nearly a third of a fret. A cent is a hundredth of a fret. Use the ▶ buttons above to compare
          a harmonic with its fretted note.
        </p>

        <h2>Where the idea comes from</h2>
        <p>
          <strong>Pythagoras and the ratios.</strong> The ancient Greeks credited Pythagoras, in the 6th century BC,
          with finding that the sweetest-sounding intervals come from simple whole-number ratios. Stop a single string
          (a <em>monochord</em>) at half its length and it sounds an octave higher (2:1). Two thirds of the string gives
          a fifth (3:2), and three quarters a fourth (4:3). Pythagorean tuning, built by stacking pure 3:2 fifths, comes
          from this.
        </p>
        <p>
          The famous story has him walking past a blacksmith&rsquo;s shop, hearing the hammers ring in harmony and
          finding that their weights were in those same ratios. It was written down by Nicomachus some 600 years after
          Pythagoras lived, and it can&rsquo;t be true as told: a hammer&rsquo;s weight doesn&rsquo;t set its pitch
          that way, though a string&rsquo;s length does. Pythagoras left no writings of his own, so everything we have
          comes from his followers and from much later authors.
        </p>
        <p>
          <strong>One string, many notes.</strong> The Pythagoreans compared <em>different</em> lengths of string. What
          they didn&rsquo;t know is that a single string, plucked once, is already sounding all those ratios at once.
          That took another two thousand years. In 1636 the French friar and scientist Marin Mersenne described hearing
          higher notes inside an ordinary musical tone, and it puzzled everyone: how could one string vibrate at several
          speeds at the same time? In England, experimenters hung paper riders on a string and watched some jump while
          others sat still, and John Wallis reported it in 1677.
        </p>
        <p>
          <strong>Sauveur and the nodes.</strong> In 1701 the French mathematician Joseph Sauveur explained it to the
          Paris Academy of Sciences: a string vibrates in whole-number divisions of its length, all at once, with still
          points between them, the nodes. It is the same jump-rope picture as at the top of this page. Sauveur is
          also credited with naming the study of sound itself: <em>acoustics</em>. In the 1800s Hermann von Helmholtz showed that the mix of
          those harmonics is what gives each instrument its own sound.
        </p>
        <p>
          So Pythagoras gave us the ratios, and Mersenne and Sauveur found that every string already holds them.
        </p>

        <h2>Where you&rsquo;ll use it</h2>
        <ul className="about-links">
          <li>
            <strong>Intervals are ratios.</strong> Neighbouring harmonics give you the basic intervals: 2:1 is an
            octave, 3:2 a fifth, 4:3 a fourth, 5:4 a major third and 6:5 a minor third. The series is where those
            intervals come from.
          </li>
          <li>
            <strong>Tuning.</strong> The 5th-fret harmonic of one string matches the 7th-fret harmonic of the next
            string up. On the G and B pair, use the 4th-fret harmonic of the G with the 5th-fret harmonic of the B. That
            pair gives a pure major third, about 14 cents narrower than the frets, so check the B against a fretted note
            or a tuner afterwards.
          </li>
          <li>
            <strong>Intonation.</strong> The 12th-fret harmonic is exactly half the string. If the fretted 12th fret is
            sharp or flat against it, the saddle needs moving.
          </li>
          <li>
            <strong>Reading.</strong> Harmonics are written in standard notation too, usually as a diamond notehead at the
            spot to touch, or at the pitch that sounds. The staff above shows where each one sounds.
          </li>
        </ul>
      </article>
    </main>
  );
}
