import Link from "next/link";
import { redirect } from "next/navigation";
import { SITE_SECTIONS } from "@/components/site/siteMap";


// Before the site had pages, the Chord Box Maker lived at "/". Send old links there.
const CHORD_BOX_PARAMS = ["f", "t", "v", "n", "c"];

export default async function Home({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  if (CHORD_BOX_PARAMS.some((k) => sp[k] !== undefined)) {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(sp)) if (typeof v === "string") q.set(k, v);
    redirect(`/chord-box?${q.toString()}`);
  }
  return (
    <main className="page home">
      <section className="home-hero">
        <h1>
          Guitar theory, <span>on the neck</span>
        </h1>
        <p className="home-lead">
          Make chord diagrams with their notation, and learn how chords, scales and sound work on the guitar: where
          triads and voicings sit, how to practise them, and why the instrument sounds the way it does.
        </p>
        <div className="home-start">
          <Link href="/chord-box" className="home-btn primary">
            Make a chord box
          </Link>
          <Link href="/triads" className="home-btn">
            Start with triads
          </Link>
        </div>
      </section>

      {SITE_SECTIONS.map((section) => {
        const cards = section.pages.filter((p) => p.text);
        if (!cards.length) return null;
        return (
          <section key={section.id} className="home-section" aria-labelledby={`home-${section.id}`}>
            <div className="home-section-head">
              <h2 id={`home-${section.id}`}>{section.label}</h2>
              <p>{section.intro}</p>
            </div>
            <div className="modules">
              {cards.map((m) => (
                <Link key={m.href} href={m.href} className="module-card">
                  <h3>{m.label}</h3>
                  <p>{m.text}</p>
                  <span className="module-go">Open →</span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <section className="home-story" id="history" aria-labelledby="home-story-title">
        <h2 id="home-story-title">
          Six strings, <span>five centuries</span>
        </h2>
        <p className="home-history">
          The guitar comes from a long family of plucked string instruments. In fifteenth- and sixteenth-century
          Spain the vihuela, with its flat back, figure-eight body and paired strings, shared the stage with small
          early guitars. Through the Baroque era the five-course guitar became a favourite for accompanying song and
          dance. Around 1800 players settled on six single strings, and in the 1850s the Spanish luthier Antonio de
          Torres set the larger body and fan bracing of the modern classical guitar. Steel strings, archtops and,
          from the early 1930s, electric pickups carried the instrument into jazz, blues and rock. The tools here are
          built around the result: six strings tuned E A D G B E.
        </p>
        <p className="home-story-more">
          <Link href="/history">Read the full history →</Link>
        </p>
      </section>

      <p className="home-about">
        Why standard notation instead of tab? <Link href="/about">Read about the thinking behind this site →</Link>
      </p>

      <p className="home-sources">
        Further reading:{" "}
        <a href="https://www.yamaha.com/en/musical_instrument_guide/classical_guitar/structure" target="_blank" rel="noreferrer">
          Yamaha: The origins of the classical guitar
        </a>
        {" · "}
        <a href="https://www.thecollector.com/what-is-the-history-of-the-guitar/" target="_blank" rel="noreferrer">
          TheCollector: What is the history of the guitar?
        </a>
      </p>
    </main>
  );
}
