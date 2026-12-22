import type { Metadata } from "next";
import JumpTo from "@/components/site/JumpTo";
import Link from "next/link";
import { GUITAR_TYPES, type GuitarType } from "@/lib/guitarTypes";
import { CHART_GRID, CHART_TRACK } from "@/lib/palette";

export const metadata: Metadata = {
  title: "Physics of the Instrument",
  description:
    "Classical, steel-string, archtop, Selmer-Maccaferri, semi-hollow and solid-body guitars compared: upper-register reach, ease of play, what the top does, and how loud each is on its own.",
};

const ASPECTS: { key: keyof Pick<GuitarType, "upper" | "ease" | "top" | "volume">; label: string }[] = [
  { key: "upper", label: "Playing in the upper register" },
  { key: "ease", label: "Ease of play and adjustment" },
  { key: "top", label: "Does the top need to vibrate?" },
  { key: "volume", label: "How loud on its own" },
];

function Dots({ value, max = 5, label }: { value: number; max?: number; label: string }) {
  return (
    <span className="ph-dots" role="img" aria-label={`${label}: ${value} of ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < value ? "on" : ""} />
      ))}
    </span>
  );
}

/** Frets clear of the body (solid) against the whole fingerboard (pale), per guitar. */
function FretReachChart() {
  const rowH = 30;
  const left = 270;
  const fretW = 22;
  const maxFrets = 24;
  const width = left + maxFrets * fretW + 20;
  const height = GUITAR_TYPES.length * rowH + 40;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="ph-chart" role="img" aria-label="Frets clear of the body for each type of guitar">
      {[5, 7, 12, 15, 19, 24].map((f) => (
        <g key={f}>
          <line x1={left + f * fretW} y1={8} x2={left + f * fretW} y2={height - 24} stroke={CHART_GRID} strokeDasharray="2 3" />
          <text x={left + f * fretW} y={height - 8} textAnchor="middle" className="ph-axis">
            {f}
          </text>
        </g>
      ))}
      {GUITAR_TYPES.map((g, i) => {
        const y = 12 + i * rowH;
        return (
          <g key={g.id}>
            <text x={left - 10} y={y + 14} textAnchor="end" className="ph-label">
              {g.name}
            </text>
            <rect x={left} y={y + 3} width={g.totalFrets * fretW} height={16} rx={3} fill={CHART_TRACK} />
            <rect x={left} y={y + 3} width={g.fretsClear * fretW} height={16} rx={3} fill="var(--accent)" />
            <text x={left + g.fretsClear * fretW - 6} y={y + 15} textAnchor="end" className="ph-bar-text">
              {g.fretsClear}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function PhysicsPage() {
  return (
    <main className="page">
      <header className="masthead">
        <h1>
          Physics of the <span>Instrument</span>
        </h1>
        <p>Six kinds of guitar, and why each feels and sounds the way it does.</p>
      </header>

      <article className="about ph-article">
        <p className="about-lead">
          A string stretched between two points makes almost no sound by itself. It&rsquo;s too thin to push much air.
          Every kind of guitar is an answer to the same problem: how to turn that string&rsquo;s vibration into sound you
          can hear. The answer shapes everything else: how the neck meets the body, how the strings are anchored, what
          you can adjust, and how loud the guitar is.
        </p>
        <JumpTo label="Go to the side-by-side comparison" target="compare" />

        <h2>Two ways to make a string heard</h2>
        <p>
          <strong>Acoustically</strong>, the string&rsquo;s energy goes through the bridge into a thin wooden top, which
          vibrates like a loudspeaker cone, and the air inside the body adds a low resonance that breathes out through
          the soundhole. The top has to be light enough to move but strong enough to resist the strings&rsquo; pull,
          and every acoustic design (fan bracing, X-bracing, a carved arch, a bent top) is a different compromise between
          those two. The string&rsquo;s energy leaves it quickly, so an acoustic guitar is loud but its notes fade.
        </p>
        <p>
          <strong>Electrically</strong>, a magnetic pickup under steel strings senses their motion directly and sends a
          signal to an amplifier. The body no longer needs to move. In fact, a body that doesn&rsquo;t move keeps the
          energy in the string, so notes sustain longer and the guitar resists feedback at high volume. That&rsquo;s why
          the solid-body won out for loud music, and why the semi-hollow sits in between.
        </p>
        <p>
          Two more pieces of physics matter to your hands. <strong>Where the neck joins the body</strong> decides how
          far up you can reach without fighting the body. And <strong>string tension</strong>, set by the scale length,
          the tuning and the string gauge, decides how hard you have to press and how much energy the string has to
          give the top. Steel strings carry far more tension than nylon, which is why steel-string tops need heavier
          bracing.
        </p>
      </article>

      <section className="ph-compare" id="compare" aria-label="Side by side">
        <h2 className="ph-h2">Side by side</h2>
        <div className="ph-table-wrap">
          <table className="ph-table">
            <thead>
              <tr>
                <th scope="col">Guitar</th>
                <th scope="col">Frets clear of body</th>
                <th scope="col">Cutaway</th>
                <th scope="col">Scale</th>
                <th scope="col">Fingerboard</th>
                <th scope="col">Top makes the sound</th>
                <th scope="col">Loudness unplugged</th>
              </tr>
            </thead>
            <tbody>
              {GUITAR_TYPES.map((g) => (
                <tr key={g.id}>
                  <th scope="row">
                    <a href={`#${g.id}`}>{g.name}</a>
                    <span className="ph-example">{g.example}</span>
                  </th>
                  <td>
                    {g.fretsClear} <span className="ph-muted">of {g.totalFrets}</span>
                  </td>
                  <td>{g.cutaway}</td>
                  <td>{g.scale}</td>
                  <td>{g.radius}</td>
                  <td>
                    <Dots value={g.topRole} label="Top's share of the sound" />
                  </td>
                  <td>
                    <Dots value={g.loudness} label="Loudness unplugged" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="ph-note">
          Typical figures for each family; individual guitars vary. The dots are a rough guide, not a measurement.
        </p>

        <h3 className="ph-h3">Reach: frets clear of the body</h3>
        <div className="ph-chart-wrap">
          <FretReachChart />
        </div>
        <p className="ph-note">
          Copper: frets you can reach before the body gets in the way. Pale: the rest of the fingerboard. A cutaway
          opens up some of the pale part. The Selmer shown is the 14-fret oval-hole model; the earlier D-hole joins at
          the 12th.
        </p>
      </section>

      {GUITAR_TYPES.map((g) => (
        <section key={g.id} id={g.id} className="panel ph-guitar">
          <header className="ph-guitar-head">
            <h2>{g.name}</h2>
            <span className="ph-example">e.g. {g.example}</span>
          </header>
          <dl className="ph-aspects">
            {ASPECTS.map((a) => (
              <div key={a.key}>
                <dt>
                  {a.label}
                  {a.key === "top" && <Dots value={g.topRole} label="Top's share of the sound" />}
                  {a.key === "volume" && <Dots value={g.loudness} label="Loudness unplugged" />}
                </dt>
                <dd>{g[a.key]}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      <article className="about ph-article">
        <h2>Choosing for the music</h2>
        <p>
          None of these is the best guitar. Each is the best answer to a particular room and band: the classical for
          solo polyphony up close, the flat-top for singing and strumming, the archtop to cut through a big band, the
          Selmer for a string band in a club, the semi-hollow for jazz and blues at a moderate volume, and the solid-body
          for loud stages. The music on the page is the same for all of them.{" "}
          <Link href="/history">How these guitars came about →</Link>
        </p>

        <p className="home-sources">
          Sources:{" "}
          <a href="https://en.wikipedia.org/wiki/Selmer_guitar" target="_blank" rel="noreferrer">
            Wikipedia: Selmer guitar
          </a>
          {" · "}
          <a href="https://www.siccasguitars.com/blogs/stories/selmer-maccaferri-guitar-guide" target="_blank" rel="noreferrer">
            Siccas Guitars: the Selmer-Maccaferri
          </a>
          {" · "}
          <a href="https://www.djangobooks.com/Item/selmer-103" target="_blank" rel="noreferrer">
            DjangoBooks: 1932 Selmer specs
          </a>
          {" · "}
          <a href="https://www.wikipedia.org/wiki/Archtop" target="_blank" rel="noreferrer">
            Wikipedia: Archtop guitar
          </a>
          {" · "}
          <a href="https://acousticguitar.com/?p=113975" target="_blank" rel="noreferrer">
            Acoustic Guitar: resonator, baritone and archtop guitars
          </a>
          {" · "}
          <a href="https://www.premierguitar.com/articles/1937_Martin_D-28" target="_blank" rel="noreferrer">
            Premier Guitar: 1937 Martin D-28
          </a>
          {" · "}
          <a href="https://martinguitar.com/D-28-Authentic-1937-VTS.html?cgid=root" target="_blank" rel="noreferrer">
            Martin: D-28 Authentic 1937 specs
          </a>
          {" · "}
          <a href="https://ca.yamaha.com/en/products/musical_instruments/guitars_basses/cl_guitars/cg_cgx/specs.html" target="_blank" rel="noreferrer">
            Yamaha: classical guitar specs
          </a>
          {" · "}
          <a href="https://www.fender.com/articles/tech-talk/what-is-fingerboard-radius" target="_blank" rel="noreferrer">
            Fender: what is fingerboard radius?
          </a>
          {" · "}
          <a href="https://www.wikipedia.org/wiki/Fretboard" target="_blank" rel="noreferrer">
            Wikipedia: Fretboard
          </a>
          {" · "}
          <a href="https://guitarplayer.com/gear/gibson-es335-history" target="_blank" rel="noreferrer">
            Guitar Player: the Gibson ES-335
          </a>
          {" · "}
          <a href="https://www.gibson.com/products/gibson-es-335-50s-vintage-natural" target="_blank" rel="noreferrer">
            Gibson: ES-335 50s
          </a>
          {" · "}
          <a href="https://science.howstuffworks.com/electric-guitar.htm" target="_blank" rel="noreferrer">
            HowStuffWorks: how electric guitars work
          </a>
          {" · "}
          <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8465587/" target="_blank" rel="noreferrer">
            Ray et al. (2021): body wood and string vibration in electric guitars
          </a>
        </p>
      </article>
    </main>
  );
}
