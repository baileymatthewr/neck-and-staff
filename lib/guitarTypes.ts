/**
 * The six guitar families on the Physics of the Instrument page, with the four things compared:
 * reach into the upper register, ease of play and adjustment, whether the top's vibration makes
 * the sound, and how loud the guitar is on its own. Figures are typical, not universal.
 */
export interface GuitarType {
  id: string;
  name: string;
  /** A famous example, for orientation. */
  example: string;
  /** Frets clear of the body where the neck joins. */
  fretsClear: number;
  /** Total frets on a typical example. */
  totalFrets: number;
  /** Has a cutaway, so frets past the joint are usable. */
  cutaway: string;
  scale: string;
  radius: string;
  /** 0–5: how much of the sound comes from the top vibrating. */
  topRole: number;
  /** 1–5, rough guide: how loud unplugged, in a room. */
  loudness: number;
  upper: string;
  ease: string;
  top: string;
  volume: string;
}

export const GUITAR_TYPES: GuitarType[] = [
  {
    id: "classical",
    name: "Classical guitar",
    example: "Torres-pattern Spanish guitar",
    fretsClear: 12,
    totalFrets: 19,
    cutaway: "Usually none",
    scale: "650 mm",
    radius: "Flat",
    topRole: 5,
    loudness: 2,
    upper:
      "The neck meets the body at the 12th fret and there's usually no cutaway, so above the 12th fret you reach over the body's shoulder. The frets up there are close together and the fingerboard ends around the 19th fret.",
    ease:
      "Nylon strings are soft and low in tension, so they're easy on the fingertips, but the action is set fairly high so they don't buzz. The neck is wide (about 52 mm at the nut) with a flat fingerboard and wide string spacing, made for right-hand fingerstyle and left-hand stretches. Many traditional guitars have no truss rod, and the saddle is a plain strip of bone glued into the bridge: height and intonation are set by a luthier, not adjusted by the player.",
    top:
      "Essential. The thin, fan-braced spruce or cedar top is the guitar's loudspeaker; the bridge glued to it rocks with the strings, and the air in the body breathes through the soundhole. That gives the warm, round tone, with a soft attack and a long, singing sustain.",
    volume:
      "Moderate. Nylon strings carry less tension than steel, so they drive the top less hard. Fine for a room or a concert hall built for it, easily covered by a band.",
  },
  {
    id: "flattop",
    name: "American flat-top (steel-string)",
    example: "Martin D-28 dreadnought",
    fretsClear: 14,
    totalFrets: 20,
    cutaway: "Usually none (some models have one)",
    scale: "25.4 in (645 mm)",
    radius: "About 16 in (Martin), 12 in (Gibson)",
    topRole: 5,
    loudness: 4,
    upper:
      "Most join the body at the 14th fret, a change Martin made in 1934, so two more frets are easy to reach than on a classical. Above that the body is in the way unless the guitar has a cutaway.",
    ease:
      "Steel strings at high tension are harder on the fingers and take more strength, especially for barre chords and bends. The neck is narrower than a classical's (around 43–45 mm at the nut) with a gently curved fingerboard. An adjustable truss rod lets you set the neck's relief, but the saddle sits in a slot in a glued-on bridge, so intonation is compensated once by the maker and string height means sanding or shimming the saddle.",
    top:
      "Essential. The X-braced spruce top, strong enough to take steel-string tension, does nearly all the work, pumping air through the round soundhole. Big bodies like the dreadnought add bass and a long sustain.",
    volume:
      "Loud. The dreadnought was made to project: it carries a song circle, a bluegrass band or a front porch without help.",
  },
  {
    id: "archtop",
    name: "Archtop acoustic (f-holes)",
    example: "Gibson L-5, Super 400",
    fretsClear: 14,
    totalFrets: 20,
    cutaway: "Often (Venetian or Florentine)",
    scale: "24.75–25.5 in",
    radius: "About 12 in",
    topRole: 5,
    loudness: 5,
    upper:
      "The neck joins at the 14th fret, and later models add a cutaway that opens up the frets above it. The neck is set at a steep angle to clear the high bridge, so the upper frets sit well above the top.",
    ease:
      "The most adjustable acoustic. The bridge isn't glued down: it floats, held by string pressure, with thumbwheels to raise or lower it, and you slide it to set intonation. The strings pull on a tailpiece at the end of the body, not on the top. Heavy strings are traditional for volume, which makes it a workout; with lighter strings it's easy to play, at the cost of punch.",
    top:
      "Essential, but in a different way. The carved, arched top works like a violin's: the bridge presses down into the arch, and the f-holes leave the middle of the top free to move. The sound is punchy and dry, with a strong attack that dies quickly.",
    volume:
      "Very loud and cutting for an acoustic. Archtops were built to be heard in big bands, chopping four to the bar against horns and drums.",
  },
  {
    id: "selmer",
    name: "Selmer-Maccaferri (jazz manouche)",
    example: "Django Reinhardt's Selmer",
    fretsClear: 14,
    totalFrets: 21,
    cutaway: "Yes, standard",
    scale: "640 mm (D-hole), 670 mm (oval hole)",
    radius: "Flat to slight",
    topRole: 5,
    loudness: 5,
    upper:
      "The original D-hole \"Orchestre\" joins at the 12th fret, but a built-in cutaway gives access above it. From about 1936 the oval-hole \"Jazz\" model moved the joint to the 14th fret on a longer neck, made for soloing high up, as Django did.",
    ease:
      "A floating \"moustache\" bridge (moved to set intonation) and a tailpiece, like an archtop, but on a thin top bent into a gentle dome. Light strings and a low action help speed; the long 670 mm scale of the oval-hole model means high tension and a bright, tight feel. Fixed bridge height on many: adjusting action means sanding or shimming the bridge.",
    top:
      "Essential. The top is thin (about 2 mm), ladder-braced and pre-bent rather than carved, and it's driven hard by the floating bridge. The early D-hole guitars even had an internal resonator box to add volume. The result is bright, nasal and very direct.",
    volume:
      "Very loud for its size. Made to be heard with violin, bass and rhythm guitars in a club without amplification.",
  },
  {
    id: "semihollow",
    name: "Semi-hollow electric",
    example: "Gibson ES-335 (1958)",
    fretsClear: 19,
    totalFrets: 22,
    cutaway: "Double",
    scale: "24.75 in (628 mm)",
    radius: "About 12 in",
    topRole: 2,
    loudness: 2,
    upper:
      "Excellent. The double cutaways and a neck that joins far up the body (around the 19th fret on an ES-335) let you reach nearly the whole fingerboard.",
    ease:
      "Electric-guitar easy: light strings, low action, a truss rod, and a bridge with a separately adjustable saddle for each string (the Tune-o-matic), so each string's intonation and the overall height can be set with a screwdriver.",
    top:
      "Partly. A solid block of maple runs down the middle under the bridge and pickups; the hollow wings either side still vibrate and add air and warmth, but the block stops the top from vibrating enough to howl with feedback through an amp. The pickups do the work.",
    volume:
      "Quiet unplugged: enough to practise or hear yourself on the couch, a little more open than a solid body, but it needs an amplifier to be heard by others.",
  },
  {
    id: "solid",
    name: "Solid-body electric",
    example: "Fender Telecaster, Stratocaster; Gibson Les Paul",
    fretsClear: 16,
    totalFrets: 22,
    cutaway: "Single or double",
    scale: "25.5 in (Fender), 24.75 in (Gibson)",
    radius: "7.25 in vintage Fender, 9.5 in modern Fender, 12 in Gibson",
    topRole: 0,
    loudness: 1,
    upper:
      "The best. With deep cutaways (on a Strat-style guitar, double) you can reach the highest frets without your hand fighting the body, and modern necks have 21–24 frets.",
    ease:
      "The easiest to play and to set up. Light strings, low action, a truss rod, and a saddle per string that adjusts for height and intonation; on bolt-on necks the whole neck can be removed or shimmed. The fingerboard curve ranges from a rounder 7.25 in on vintage Fenders (comfy for chords) to flatter 12 in and beyond (easier for bends high up).",
    top:
      "Not needed: there is no soundboard. A magnetic pickup under the strings senses them directly, and the solid body is deliberately stiff so it doesn't vibrate much. The body wood and how it damps the strings still colour the sustain and tone a little.",
    volume:
      "Barely audible unplugged. With no soundboard and no hollow body, nothing amplifies the strings; the amplifier is part of the instrument.",
  },
];
