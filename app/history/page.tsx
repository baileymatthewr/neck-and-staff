import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "A History of the Guitar",
  description:
    "How the electric guitar was invented twice at once by Les Paul and Leo Fender, while luthiers in Spain, Russia, Brazil and the US kept perfecting the acoustic guitar.",
};

/** Side-by-side years: what electric builders and acoustic builders were doing at the same time. */
const TIMELINE: { year: string; electric?: string; acoustic?: string }[] = [
  { year: "1850s", acoustic: "Antonio de Torres in Spain begins the guitars that set the shape of the modern classical guitar." },
  { year: "1912", acoustic: "The Ramírez workshop in Madrid gives a young Andrés Segovia the guitar he plays for 25 years." },
  { year: "1916", acoustic: "C. F. Martin designs the big dreadnought body, first sold under the Ditson name." },
  { year: "1922–23", acoustic: "Gibson’s L-5, designed under Lloyd Loar, is the first archtop with f-holes." },
  { year: "1931–32", electric: "George Beauchamp and Adolph Rickenbacker sell the “Frying Pan”, an electric lap steel.", acoustic: "Martin puts out the dreadnought under its own name: the D-28." },
  { year: "1934–35", acoustic: "Gibson’s 18-inch Super 400 archtop, built to be heard over big bands." },
  { year: "1936", electric: "Gibson’s ES-150 puts a pickup on an archtop; Charlie Christian makes it famous." },
  { year: "1937", acoustic: "Hermann Hauser delivers Segovia’s concert guitar, which he plays until 1962." },
  { year: "1941", electric: "Les Paul builds “the Log” on Sundays at the Epiphone factory in New York.", acoustic: "Manuel Velázquez opens his first shop in New York." },
  { year: "1948", electric: "Paul Bigsby builds a solid-body guitar for Merle Travis." },
  { year: "1949", electric: "Leo Fender and George Fullerton finish their first solid-body prototype in California." },
  { year: "1950–51", electric: "Fender’s Esquire and Broadcaster; by 1951 it’s the Telecaster." },
  { year: "1952", electric: "Gibson introduces the Les Paul model." },
  { year: "1954", electric: "Fender’s Stratocaster." },
  { year: "1957", acoustic: "Ignacio Fleta in Barcelona builds the first of three guitars for Segovia." },
];

export default function HistoryPage() {
  return (
    <main className="page">
      <header className="masthead">
        <h1>
          A History of the <span>Guitar</span>
        </h1>
        <p>Two inventors, one decade, and the acoustic builders who never stopped.</p>
      </header>

      <article className="about hi-article">
        <p className="about-lead">
          The middle of the twentieth century gave us the electric guitar. Two men, Les Paul in New York and Leo Fender
          in California, arrived at the solid-body electric within a few years of each other, from opposite directions.
          At the same time, luthiers in Spain, Russia, Brazil and the United States were building better acoustic
          guitars than ever. Both stories shaped the instrument you play.
        </p>

        <h2>Before the electric: six strings settle down</h2>
        <p>
          By the early nineteenth century the guitar had six single strings. In the 1850s the Spanish luthier{" "}
          <strong>Antonio de Torres</strong> (1817–1892) began building the instruments that are the first recognisably
          modern classical guitars: a larger body and a fan of thin braces under the top. Most acoustic guitars made
          today, nylon- or steel-strung, come from his designs. In America, the German-born{" "}
          <strong>C. F. Martin</strong> started his company in 1833. His early guitars used Spanish-style fan bracing,
          but Martin went on to use <strong>X-bracing</strong> on a large scale, a stronger pattern that later let tops
          survive the tension of steel strings.
        </p>

        <h2>The electric guitar, invented twice at once</h2>
        <p>
          The first electric guitars were attempts to be heard. In 1931 <strong>George Beauchamp</strong> designed a
          cast-aluminium lap steel with a magnetic pickup, nicknamed the &ldquo;Frying Pan&rdquo;, and he and{" "}
          <strong>Adolph Rickenbacker</strong> began selling it in 1932. In 1936 Gibson put a pickup on a hollow archtop
          and called it the <strong>ES-150</strong> (&ldquo;Electric Spanish&rdquo;); the jazz guitarist{" "}
          <strong>Charlie Christian</strong> made it famous. But a hollow guitar fights its own amplifier: the body rings
          along, howls with feedback and soaks up the strings&rsquo; energy.
        </p>
        <p>
          <strong>Les Paul</strong>, a working guitarist from Wisconsin, attacked that problem as a player. Around 1941,
          working after hours at the Epiphone factory in New York, he ran a solid block of pine (a four-by-four) the
          length of the guitar, mounted a neck and his own home-wound pickups on it, and glued the two halves of a
          sawn-apart Epiphone body to the sides so it would look like a guitar. He called it &ldquo;the Log&rdquo;.
          Because the body no longer resonated, it didn&rsquo;t feed back, and the notes rang on. He took it to Gibson,
          who weren&rsquo;t interested; he later remembered them calling him the kid with the broomstick with pickups on
          it.
        </p>
        <p>
          <strong>Leo Fender</strong>, a radio repairman in Fullerton, California, came at it as an engineer. He never
          really played guitar, but he built amplifiers and lap steels for working country and western-swing musicians,
          and he wanted an electric guitar that was simple, tough and easy to fix. In 1949 he and George Fullerton
          finished a prototype: a flat slab body with a bolt-on neck that a player could replace in minutes. In 1950 it
          went on sale as the <strong>Esquire</strong> (one pickup) and the <strong>Broadcaster</strong> (two), the first
          solid-body electric guitars made in large numbers. A trademark clash with Gretsch forced a new name, and by
          1951 it was the <strong>Telecaster</strong>. The <strong>Stratocaster</strong>, with its contoured body,
          three pickups and vibrato, followed in 1954.
        </p>
        <p>
          Fender&rsquo;s success changed Gibson&rsquo;s mind. In 1952 Gibson brought out a solid-body designed by its
          own team with Les Paul&rsquo;s input and endorsement, and put his name on it: the{" "}
          <strong>Les Paul</strong>. Others were working on the same idea; in 1948 Paul Bigsby had built a solid-body for
          Merle Travis. But the Telecaster, the Stratocaster and the Les Paul are the three designs nearly every electric
          guitar still follows: the player&rsquo;s guitar from the East Coast and the engineer&rsquo;s guitar from the
          West, finished within two years of each other.
        </p>

        <h2>Meanwhile, the acoustic builders</h2>
        <p>
          The electric guitar didn&rsquo;t replace the acoustic one. Through the same decades, makers around the world
          were refining it, often for players who never plugged in.
        </p>

        <h3>Spain</h3>
        <p>
          In Madrid the Ramírez brothers, José and Manuel, ran the workshop that carried Torres&rsquo;s ideas into the
          twentieth century. Their foreman <strong>Santos Hernández</strong> helped build the guitar Manuel Ramírez gave a
          young <strong>Andrés Segovia</strong> in 1912. Segovia went on to make the guitar a concert instrument, and
          luthiers competed to build for him. The German maker <strong>Hermann Hauser</strong>, encouraged to study
          Spanish guitars, brought Segovia instruments for years before delivering one in 1937 that Segovia played from
          1938 to 1962 and called the &ldquo;greatest guitar of our epoch&rdquo;. In Barcelona,{" "}
          <strong>Ignacio Fleta</strong>, a violin and cello maker, heard Segovia play Bach on the radio in 1955 and
          turned to the guitar; within two years he was building for Segovia himself. In Madrid,{" "}
          <strong>José Ramírez III</strong> (1922–1995) made the Ramírez name the concert guitar of the 1960s and worked
          with Narciso Yepes on a ten-string guitar.
        </p>

        <h3>Russia: the seven-string guitar</h3>
        <p>
          Russia went its own way. From the end of the eighteenth century its guitarists played a{" "}
          <strong>seven-string guitar</strong> tuned to an open G chord, D–G–B–D–G–B–D, instead of the Spanish E–A–D–G–B–E.
          The first known instruction book for it was published in St Petersburg in 1798. Its great early figure was{" "}
          <strong>Andrei Sychra</strong>, a harpist who settled in Moscow in 1801 and wrote more than a thousand pieces for
          it; Russians often call him its inventor, though historians dispute that. The open tuning suited harp-like
          arpeggios and the major-key folk songs and romances people sang to it. Builders such as{" "}
          <strong>Ivan Krasnoshchekov</strong>, one of the most sought-after makers of the later nineteenth century, made
          instruments for it, and it stayed the guitar of Russian romance, Roma music and the bards of the twentieth
          century. (The Open G preset in the <Link href="/chord-box">Chord Box Maker</Link>, D–G–D–G–B–D, is the
          same G chord on six strings; you can set the strings to G–B–D–G–B–D yourself to get the Russian guitar&rsquo;s
          top six.)
        </p>

        <h3>Brazil: seven strings again, and rosewood</h3>
        <p>
          Brazil grew a seven-string guitar of its own, the <strong>violão de sete cordas</strong>. In Rio de Janeiro,{" "}
          <strong>Tute</strong>, a guitarist in Pixinguinha&rsquo;s groups, added a low seventh string (usually tuned to
          C) to the normal six; one story, from Pixinguinha himself, credits Russian Roma musicians with bringing the idea.
          It became the bass voice of <em>choro</em> and samba: <strong>Dino 7 Cordas</strong> (1918–2006) spent six
          decades playing its running bass lines, the <em>baixarias</em>, and later Raphael Rabello took it into solo
          playing. In São Paulo, the Italian immigrant <strong>Romeo Di Giorgio</strong> opened a workshop in 1908 that
          grew into the factory whose guitars carried bossa nova. Brazil also supplied the most prized guitar wood of the
          century, <strong>Brazilian rosewood</strong> (<em>jacarandá</em>), used for the back and sides of Segovia&rsquo;s
          Hauser, his 1912 Ramírez and Martin&rsquo;s D-28. Over-harvesting led to a ban on its international trade in
          1992.
        </p>

        <h3>The United States</h3>
        <p>
          American builders went bigger and louder. Martin&rsquo;s <strong>dreadnought</strong>, designed in 1916 and sold
          under its own name as the <strong>D-28</strong> from 1931, became the standard steel-string flat-top. At Gibson,{" "}
          <strong>Lloyd Loar</strong> designed the <strong>L-5</strong> (1922–23), the first archtop with violin-style
          f-holes, and the 18-inch <strong>Super 400</strong> followed in the mid-1930s to cut through big bands.
          Gibson&rsquo;s first electric Spanish guitar, the ES-150, was an archtop like these with a pickup added. And in New York, the Puerto Rican luthier{" "}
          <strong>Manuel Velázquez</strong> (born 1917) opened his first shop in 1941, the same year as Les Paul&rsquo;s
          Log. Through the 1940s and 1950s he kept European classical guitar making alive in America almost by himself,
          and Segovia played his guitars too.
        </p>

        <h2>Side by side</h2>
        <p>The same years, electric and acoustic:</p>
      </article>

      <div className="hi-timeline-wrap">
        <table className="hi-timeline">
          <thead>
            <tr>
              <th scope="col">Year</th>
              <th scope="col">Electric</th>
              <th scope="col">Acoustic</th>
            </tr>
          </thead>
          <tbody>
            {TIMELINE.map((r) => (
              <tr key={r.year}>
                <th scope="row">{r.year}</th>
                <td>{r.electric ?? ""}</td>
                <td>{r.acoustic ?? ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <article className="about hi-article">
        <h2>What it means for reading music</h2>
        <p>
          Whatever the guitar, electric or acoustic, six strings or seven, Spanish or Russian tuning, the music on the
          page is the same. A Telecaster player in a big band and a classical guitarist playing Bach read the same staff.
          That&rsquo;s the idea behind this site: learn the notes, and you can pick up any of these guitars.{" "}
          <Link href="/about">More on that →</Link>
        </p>

        <p className="home-sources">
          Sources:{" "}
          <a href="https://www.metmuseum.org/essays/the-spanish-guitar" target="_blank" rel="noreferrer">
            The Met: The Spanish Guitar
          </a>
          {" · "}
          <a href="https://www.metmuseum.org/art/collection/search/503282" target="_blank" rel="noreferrer">
            The Met: Segovia&rsquo;s 1937 Hauser
          </a>
          {" · "}
          <a href="https://www.les-paul.com/electric-guitar/" target="_blank" rel="noreferrer">
            Les Paul Foundation: the solid-body electric
          </a>
          {" · "}
          <a href="https://guitar.com/guides/essential-guide/the-oral-history-of-the-les-paul/" target="_blank" rel="noreferrer">
            Guitar.com: an oral history of the Les Paul
          </a>
          {" · "}
          <a href="https://www.fender.com/articles/behind-the-scenes/a-decade-of-beginnings-fender-in-the-1950s" target="_blank" rel="noreferrer">
            Fender: a decade of beginnings
          </a>
          {" · "}
          <a href="https://www.musicradar.com/news/classic-gear-fender-telecaster" target="_blank" rel="noreferrer">
            MusicRadar: Fender Telecaster
          </a>
          {" · "}
          <a href="https://en.wikipedia.org/wiki/Frying_Pan_(guitar)" target="_blank" rel="noreferrer">
            Wikipedia: Frying Pan
          </a>
          {" · "}
          <a href="https://www.metmuseum.org/art/collection/search/787999" target="_blank" rel="noreferrer">
            The Met: Bigsby solid-body, 1948
          </a>
          {" · "}
          <a href="https://en.wikipedia.org/wiki/Russian_guitar" target="_blank" rel="noreferrer">
            Wikipedia: Russian guitar
          </a>
          {" · "}
          <a href="https://en.wikipedia.org/wiki/Andrei_Sychra" target="_blank" rel="noreferrer">
            Wikipedia: Andrei Sychra
          </a>
          {" · "}
          <a href="https://www.allmusic.com/artist/mn0001827012" target="_blank" rel="noreferrer">
            AllMusic: Tute
          </a>
          {" · "}
          <a href="https://en.wikipedia.org/wiki/Dino_7_Cordas" target="_blank" rel="noreferrer">
            Wikipedia: Dino 7 Cordas
          </a>
          {" · "}
          <a href="https://www.guitar-list.com/brands/di-giorgio" target="_blank" rel="noreferrer">
            Guitar-List: Di Giorgio
          </a>
          {" · "}
          <a href="https://www.guitarplayer.com/gear/whats-the-big-deal-about-brazilian-rosewood" target="_blank" rel="noreferrer">
            Guitar Player: Brazilian rosewood
          </a>
          {" · "}
          <a href="https://www.premierguitar.com/articles/1937_Martin_D-28" target="_blank" rel="noreferrer">
            Premier Guitar: 1937 Martin D-28
          </a>
          {" · "}
          <a href="https://www.premierguitar.com/articles/23124-vintage-vault-1948-gibson-l-5-premiere-natural" target="_blank" rel="noreferrer">
            Premier Guitar: Gibson L-5
          </a>
          {" · "}
          <a href="https://www.namm.org/library/oral-history/manuel-velazquez" target="_blank" rel="noreferrer">
            NAMM: Manuel Velázquez
          </a>
          {" · "}
          <a href="https://www.siccasguitars.com/blogs/stories/ignacio-fleta-luthier" target="_blank" rel="noreferrer">
            Siccas Guitars: Ignacio Fleta
          </a>
        </p>
      </article>
    </main>
  );
}
