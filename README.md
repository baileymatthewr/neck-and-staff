# Neck & Staff

Guitar theory, on the neck. A Next.js + TypeScript site with a Chord Box Maker (chord diagrams with their grand-staff notation, exported as images), lessons on triads, Barry Harris's diminished scales, keyboard-style voice leading and Kurt Rosenwinkel's two voices under the melody, and pages on the harmonic series, the physics of the guitar and its history.

## Chord Box Maker

Fixed 3‑fret chord boxes often can't show wide voicings. Here the box always grows to fit the whole shape. The **Smallest box** setting is a minimum, never a crop.

## Run it

The site has three sections: `/` (home, with a short history of the guitar), `/chord-box` (the Chord Box Maker) and `/barry-harris` (Barry Harris diminished scales). The Barry Harris section has five pages, linked by a sub-menu that carries the key and scale across:

1. `/barry-harris`: **the scale** by itself, its eight notes written on the grand staff and mapped over the whole neck to the 15th fret. Home-chord notes are dark, diminished notes copper. Below it, **where the scales come from** tells Harris's creation story: chromatic scale, two whole-tone scales, three diminished chords, then the four scales (`components/barry/OriginStory.tsx`, with its note sets in `lib/harrisOrigins.ts`).
2. `/barry-harris/single-notes-and-3rds`: **single notes and 3rds**, the scale up and down in one hand position over one or two octaves, then in 3rds, one note at a time and both together up two strings. A 3rd here skips one scale note, so both notes belong to the same chord. It shares its staff, neck map and toggles with the piano exercises (`components/piano/LineView.tsx`).
3. `/barry-harris/scale-grips`: **scale grips**, each scale note harmonised as a drop-2 or drop-3 grip up the neck, with the diminished chord's dominant 7th and minor 6th family.
4. `/barry-harris/inverted-grips`: **inverted grips**, contrary motion. Start from the home chord in close position (any of its four bass notes), then each step moves the top note up one scale note and the bass down one, so the grips widen while the chords alternate. The run stops when the spread can't be played.
5. `/barry-harris/brothers-and-sisters`: **brothers and sisters**, the four dominant 7ths that come from one diminished chord, each shown one fret away from it and moving to the home chord. Then borrowing: swapping one note of the home chord for its neighbour in the diminished chord.

The Barry Harris pages use standard tuning.

`/about` explains why the site uses standard sheet music (the grand staff at concert pitch) rather than tablature.

The **Triads** page (`/triads`) explains triads, the triads of a key, inversions, and close vs. open voicings, then shows the seven triads of any major, natural minor or harmonic minor key (all fifteen key signatures, spelled correctly, double sharps included). Close triads go on strings 3-2-1, 4-3-2, 5-4-3 or 6-5-4. Open triads (the middle note up an octave) go on sets that skip a string: 4-2-1, 6-4-3, 4-3-1, 5-4-2 or 6-5-3. Show each chord's three inversions climbing the neck, or walk up the scale in one inversion. Optional notation; every grip opens in the Chord Box Maker. Settings are saved in the address. The logic is in `lib/triads.ts`.

The **Piano Exercises for Guitar** section (`/piano-exercises`) adapts keyboard exercises, easiest first. `/piano-exercises/single-notes` plays lines (five notes, scales, groups of four, Hanon's first exercise, an arpeggio) in one four-fret position. `/piano-exercises/intervals` moves up the scale in 3rds, 4ths, 5ths, 6ths, 7ths and 10ths, first a note at a time in position, then both notes together up two strings. `/piano-exercises/one-four-five` plays I, IV and V as close triads on strings 4-3-2 (D, G, B), choosing each next grip with the least movement (common tone held, other notes moving a step). There's one row per inversion of the I chord, in any major key and for I–IV–V–I, I–IV–I–V–I or I–V–IV–I, with each string's movement shown between the grips.

The **Really Knowing the Song** page (`/know-the-song`) is built on Kurt Rosenwinkel's approach: play a standard's melody with the same two chord tones under it all the way through (root & 3rd, 3rd & 5th, 3rd & 7th, root & 7th, 5th & 7th, root & 5th), which leads to rootless voicings that leave the bassist free. Type a lead sheet as `[Dm7] F4 A4 | [G7] B4 D5 | [Cmaj7] E5` (chords in brackets, melody notes with octaves, `|` for barlines; rhythm is left out). The tool voice-leads the pair under every note, shows it on the grand staff with chord symbols and what each melody note is to its chord, and finds a grip for each. Two tunes are built in: a short original demo and the opening of Pachelbel's Canon (public domain, with diatonic 7ths added so the 7th pairs work), because most standards' melodies are still under copyright. Your own tune is kept in the browser. The logic is in `lib/twoVoices.ts`, and the staff layout in `renderLeadSheetSvg` in `lib/staff.ts`.

The **Physics of the Instrument** page (`/physics`) compares six kinds of guitar (classical, American flat-top, archtop, Selmer-Maccaferri, semi-hollow and solid-body) on four things: playing in the upper register, ease of play and adjustment (neck joint, fingerboard radius, string tension, truss rod, floating or adjustable bridges and saddles), whether the top has to vibrate and what that does to the sound, and how loud each is unplugged. It has a short explanation of acoustic vs. magnetic sound, a comparison table, a chart of frets clear of the body, and a section per guitar. The data is in `lib/guitarTypes.ts`.

The **History** page (`/history`) tells how Les Paul (the Log, 1941) and Leo Fender (Esquire/Broadcaster 1950, Telecaster, Stratocaster 1954) each arrived at the solid-body electric guitar, after the Frying Pan and the ES-150, while luthiers kept refining the acoustic guitar: Spain (Ramírez, Santos Hernández, Hauser for Segovia, Fleta), Russia (the seven-string open-G guitar, Sychra, Krasnoshchekov), Brazil (the violão de sete cordas, Dino 7 Cordas, Di Giorgio, Brazilian rosewood) and the US (Martin, Gibson archtops, Manuel Velázquez). A side-by-side timeline and sources are at the end. The home page keeps its short history below the cards, with a link here.

The **Harmonic Series** page (`/harmonic-series`) explains the series with a jump rope: the nut and bridge hold the string still, and a light fingertip at a node is a friend holding the middle, so the string can only swing in whole numbers of loops. Pick a string and a harmonic (1–16) to watch the string swing (drawn to scale, frets where they really fall), see which nodes sound that harmonic and where they land on the neck, see the series on the grand staff with each harmonic's cents against equal temperament, and hear the harmonic next to its fretted note. Below that are steps for finding the harmonics yourself on one string (including the paper-rider experiment), and a short history: Pythagoras and the monochord ratios (and why the blacksmith legend can't be right), then Mersenne, Wallis and Sauveur, who found that one string sounds all those ratios at once. Settings are saved in the address (`string=6&h=5`). The logic is in `lib/harmonics.ts`.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # unit tests for chord logic (Node ≥ 22.18, no extra deps)
npm run typecheck
```

## Using it

`/caged` covers the CAGED system: one major chord in its five shapes up the neck, with the shared root to pivot on between each pair, then chords up in 4ths from the chosen position without leaving four frets (`lib/caged.ts`, `components/caged/CagedExplorer.tsx`).

`/upper-structures` starts from a root-3rd-7th shell grip and builds triads on the top three strings above it, then plays the same triads as slash chords, over other bass notes and through a ii–V–I (`lib/upperStructures.ts`, `components/upper/UpperExplorer.tsx`).

The header groups the pages by topic: **Chord Box Maker**, then menus for **Chords & Scales** (Triads & Inversions, the CAGED System, Barry Harris Diminished), **Exercises** (Piano for Guitar, Really Knowing the Song, Upper Structures) and **Science & History** (the Harmonic Series, Physics of the Instrument, and A History of the Guitar), then **About**. On narrow screens it folds into a single Menu button. The home page opens with what the site is for and two starting points (Make a chord box, Start with triads), then lists its cards under the same groups. Both read from `components/site/siteMap.ts`, so a new page only needs adding there.

Lesson pages follow one pattern: a short opening paragraph, then a shaded **Go to the … ↓** link that jumps straight to the page's tool (`components/site/JumpTo.tsx`: `JumpTo` for the link, `ToolAnchor` around the tool), then the background reading, the tool, and how to practise. Pages that start with their tool (Barry Harris, Piano Exercises) keep a short intro above it instead.

Every page ends with the shared footer (`components/site/SiteFooter.tsx`): **Previous / Next** links through the lessons in reading order (every section but Tools, top to bottom, sub-pages after their parent; `readingOrder()` in `siteMap.ts`), then a small site map. Reordering `SITE_SECTIONS` reorders both.

The Chord Box Maker has three tabs, and they all share the same current chord.

### Tuning
- Every tab has a **Tuning** bar. Standard (E A D G B E) is the default. Pick a preset (half or whole step down, Drop D, Double drop D, Drop C, DADGAD, Open D, G, E, A or C), or set each string's open note yourself, from a fifth below to a fourth above its standard note.
- The tuning is shared: set it on Grips and it carries over to Notation and Chord Name, and changing it on any tab changes it everywhere. It's saved in the address (`tune=D2-A2-D3-G3-A3-D4`); links without it use standard.
- Everything follows the tuning: chord names, note labels, the clickable neck, the grand staff (down to A1), and the grip search in Notation and Chord Name.
- Every chord box prints the tuning's open notes above the strings, standard included.
- The shape presets on Grips are standard-tuning shapes, so they're hidden in other tunings.
- The Barry Harris page always uses standard tuning.

### Grips
- The preview shows the chord box and the grand staff together in one image: side by side, stacked, or staff only. If the grip plays exactly the notes you wrote in Notation, the staff keeps your spelling.
- **Click the neck** to place a note. Click the same fret again to make that string open. The row above the nut switches a string between open (○) and muted (✕). The neck scrolls up to fret 24.
- **Or type a shape**, low E → high e: `x32010`, or with separators once frets reach two digits: `x-10-12-12-11-10`.
- The chord is **named automatically**, including slash chords and voicings without a 5th. Other readings appear as chips you can pick, or you can type your own name.
- **Fingers** are suggested automatically (including partial barres such as A-shape 1-3-3-3-1) and can be changed per string. **Barres** are detected for you.
- **Fret markers**: small dots at frets 3, 5, 7, 9 and a double dot at 12 (then 15, 17, 19, 21 and a double 24), as on a real neck. They show on the clickable neck and in chord box images. A marker right next to a note dot is hidden, as your finger would hide it. Turn them off with the "Fret markers" option.
- **Rotate**: the ↺ and ↻ buttons above the preview turn the chord box a quarter turn at a time: upright, nut on the right with low E on top, upside down, or nut on the left with high e on top (like tab). All the text stays upright, the picture keeps growing to fit long shapes, and exports and the box-plus-staff layouts use the same turn. Saved in the address (`rot=90`, `180` or `270`). Works together with Left-handed.
- **Thumb (T)**: pick `T` in any string's finger menu. When four fingers aren't enough, the suggestion uses the thumb itself, in one of two ways:
  - **Over the neck** (rock/jazz grip): the thumb wraps over the top of the neck onto the low E, or barres the low E and A, level with the index finger.
  - **Thumb position** (as on cello or violin): from fret 3 up, the thumb sits in front of the neck behind the fingers, like a movable nut. It can stop any string, or lie across adjacent strings, at the lowest fret in the shape. The fingers are free above it, reaching up to 7 frets, e.g. `3-x-x-0-0-10` or `x-x-3-0-0-10`. When the thumb is well behind the fingers, the highest note gets the pinky (4).
  - The span warning measures the fingers only, not the thumb. A thumb barre is drawn as one bar labelled T. The grip search in Notation finds both kinds, ranked a little below grips that don't need the thumb.
- **Warnings** appear for shapes that are probably unplayable (stretches of 5+ frets, more than 4 fingers needed).

### Notation
- **Load notes** from the current grip ("Load current grip") or from a chord name: type it and press "Load chord" to write it out in close position, e.g. `B7/D#` → D♯3 F♯3 A3 B3.
- **Click the grand staff** to write notes. Choose ♭ Flat / ♮ Natural / ♯ Sharp first (or press `b`, `n`, `#`) for the next notes. Click a note again to remove it, click it in another mode to change it, or right-click it to switch that note between ♮, ♯ and ♭. You can also type notes: `C3 E3 G3 C4 E4`, `F#3 Bb3`.
- Pitches are **concert pitch**. The low E string is E2, on the ledger line below the bass staff. The high e string's 19th fret is B5, above the treble staff's first ledger line.
- It **guesses the chord** and lists grips:
  - **Plays exactly these pitches**: one note per string, in the octaves you wrote.
  - **Other grips**: the same chord in any octaves, keeping your bass note where possible.
- Click a grip to make it the current chord, then open it in Grips.

### Chord Name
- Type a chord symbol to get grips for it, e.g. `A`, `A Maj 7`, `Am7`, `D#o7`, `Cø`, `E7#5`, `C7(b9,#11)`, `G13`, `C6/9`, `Csus4`, `B7/D#`. It shows the chord's notes and intervals. Notes a guitarist may leave out, such as the 5th of a 13 chord, are faded. Slash chords keep the bass note lowest when they can.
- The best grip is shown straight away as a chord box beside its grand-staff notation, spelled from the chord (E7#5 shows B♯, not C). Click any other grip to switch, then download the image.
- The image takes the name you typed. Editing the grip by hand elsewhere switches back to the detected name.

### Everywhere
- With **Auto** note spelling, notes are spelled from the chord (C minor → E♭, E major → G♯).
- **Export**: PNG at 1–6× size, SVG, or copy the PNG to the clipboard. Styles include transparent backgrounds. The buttons sit right under the image, and the on-screen preview is kept short enough to leave them in view; exports are always full size.
- The clickable neck shows 12 frets and scrolls for the rest. A shape typed in or loaded from a link scrolls the neck to it.
- The tab, shape, notes and any custom name are saved in the URL, so you can bookmark them.

## Layout

| Path | What it is |
| --- | --- |
| `lib/music.ts` | Tuning, fingering parsing, chord naming, barre and finger suggestions, playability checks, fret‑window sizing |
| `lib/diagram.ts` | Pure function that turns a shape into an SVG string, used by both the preview and the downloads |
| `lib/staff.ts` | Grand-staff renderer (clefs, ledger lines, accidentals drawn as SVG paths, so no music font is needed) |
| `lib/barryHarris.ts` | Barry Harris scales, harmonised grips, the diminished family and contrary motion |
| `lib/harrisLines.ts` | The Barry Harris scales as single notes and 3rds |
| `lib/harrisFamily.ts` | Brothers and sisters: related dominants, and borrowed notes |
| `lib/upperStructures.ts` | Upper-structure triads over shell grips, slash-chord grips, and a slash-chord ii–V–I |
| `lib/caged.ts` | CAGED shapes: positions up the neck, pivot notes, and 4ths within four frets |
| `lib/pianoLines.ts` | Piano exercises: single-note patterns in one position, and intervals from 3rds to 10ths |
| `lib/pianoExercises.ts` | Piano exercises: close triads on a string set and least-movement progressions |
| `lib/neckMap.ts` | Whole-neck map of chosen notes |
| `lib/compose.ts` | Combines the box and staff into one SVG for preview and export |
| `lib/staff.ts` | Grand-staff renderer and note spelling (clefs, ledger lines, accidentals drawn as SVG paths, so no music font is needed) |
| `lib/tuning.ts` | Tuning presets, per-string ranges, spelling and the `tune=` address format |
| `lib/chordName.ts` | Chord-symbol parser (notes, intervals, which tones are optional) |
| `lib/notation.ts` | Note parsing and the grip search (exact pitches, and other voicings of the chord) |
| `lib/barryHarris.ts` | Barry Harris scales, harmonised grips, the diminished family and contrary motion |
| `lib/pianoExercises.ts` | Piano exercises: close triads on a string set and least-movement progressions |
| `lib/neckMap.ts` | Whole-neck map of chosen notes |
| `lib/compose.ts` | Combines the box and staff into one SVG for preview and export |
| `lib/export.ts` | Browser helpers: SVG → PNG via canvas, download, clipboard |
| `components/useChordStore.ts` | Shared state for all three tabs, synced to the URL |
| `components/ChordApp.tsx` | Tab bar |
| `components/ChordBuilder.tsx` | The Grips view (shape input, preview and export, options) |
| `components/ChordFinder.tsx`, `VoicingCard.tsx` | Find-by-name panel and grip thumbnails |
| `components/NotationView.tsx`, `NotationStaff.tsx` | Notation tab and the clickable staff |
| `components/FretEditor.tsx` | Clickable neck |
| `components/TuningControl.tsx` | Tuning bar shared by the tabs |
| `lib/*.test.ts` | `node:test` unit tests |
