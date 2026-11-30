# suno-forge

One button that writes a **Suno prompt for a radio-ready hip hop instrumental**, in Suno's own field order, with a Copy button on each field. Every roll is one of one. Every sound is described physically, never as a label. A guard blocks the words that summon voices, fills, EDM drops, film score and elevator jazz. No audio uploads, no Audio Influence, no artist names.

Verified against Suno as of **2026-10-31** (v6 / v6-wild / v6-mini; every earlier model was retired 2026-09-09). Rules come from a few hundred rendered tracks (`research/handoff/`) plus the sourced platform research in `research/`.

## Use it

**The page.** Open `app/index.html` (double-click; no server, no install), or the published copy. Pick a lane or leave it on **any lane**, press **Generate**. Then the bar at the bottom: tap **COPY LYRICS**, switch to Suno, paste into Lyrics, come back, tap **COPY STYLES**, paste, tap **COPY EXCLUDE STYLES**, paste under More Options, then set the two sliders and the settings it shows. **Roll again** for a new one; the page remembers 5,000 rolls so it never repeats one and never re-uses the last three rolls' lead family or drum phrases.

In Suno: Custom (Advanced) mode, model **v6** (or v6-wild when the block says so), Instrumental **ON**, Max Mode **ON**, **Variety Off** (anything else rewrites your Styles text), no Voice, Duration **Custom** at the value shown. Audio Influence never appears because nothing is uploaded.

**In Claude Code:** `/suno-prompt phonk-experimental, 140, dark, loop` returns the eight-section block; `/suno-critique` diagnoses a bad render and rewrites; `/suno-batch jid-dark 6` makes an A/B matrix.

**Terminal** (Node 18+, no dependencies):
```bash
node forge.js                                   # interactive
node forge.js --lane any --seed 42 --qa         # one roll with the QA report
node forge.js --lane paak-pocket --bpm 94 --key "D dorian" --mood "sun-soaked" --mode straight
node forge.js --lane phonk-experimental --batch 6 --format table
node forge.js qa examples/*.md                  # validate any block (markdown or JSON)
node forge.js lanes | layouts | spec
```

## Lanes

| Lane | Sound (records never named in prompts) | Written BPM |
|---|---|---|
| `anomaly` (flagship) | Technical syncopated drums played off the grid, a heavy dry low end, one lead that should not work; minor and Phrygian only | 130-148 half-time, or 84-96 |
| `triumph` | Gritty, defiant victory: a baritone choir hit or a low brass riff, chopped and slurred, over big hard drums with a snappy military snare (the lift of "Touch the Sky", "Live Your Life", "Lucifer", with dirt and blood on it) | 78-108 |
| `menace` | Slow ominous Southern trap: one big dark hit used like a drum, a huge long 808, a late snare, long silences | 120-140 half-time, or 66-76 |
| `machine` | Industrial glitch hip hop: distorted drums, struck metal tuned to the key, a lead that sounds like a fault in the machine | 132-146 half-time, 84-96 or 100-110 |
| `jid-dark` | Dense dark boom-bap/trap hybrid: sliced soul keys and pitched-down strings over knocking drums, twitching hats, a beat switch | 140-152 half-time, or 86-94 |
| `phonk-experimental` | Memphis-rooted phonk: slowed and sliced samples, cassette grit, 808 cowbell knocks, blown-out 808, a slow dragging pocket. Not drift phonk | 132-146 half-time, or 66-74 |
| `paak-pocket` (contributor, small weight) | Live neo-soul funk hip hop: a kit played behind the beat, tine piano, bass guitar, horn stabs, warm analog mix | 86-106 |

## What makes a roll one of one

About half of rolls carry a **hint**: one strange ingredient in the counter's seat, described physically and named in the head tags and one Lyrics tag. A fuzz-and-wah guitar lament with tape echo trailing behind it; a machine glitch (a chord sliced into a skipping-disc stutter, a tuned machine-shop clank, ring-modulated stabs); a nervous horn twitch (three horn jabs then silence, guitar chucks, a tambourine in bursts, recorded hot to tape); or a piano or string **hit structure** ("struck in a 3+2 pattern, five hits per bar, the last damped by hand"). Every lead line also carries one **hook device** from earworm research (repeat four times with one note changed; stop one note short of the root; a full beat of silence right before the hook). Pick a hint on the page under More options, or `--hint fuzzlament|machineglitch|staxtwitch|hits|none`.

## The house sound

Every button is set in the same place, a backwoods barn on the river, said as grit, rust and dirt. Pained, defiant, rebellious, confident, triumphant. The owner's sounds lead: choirs (always a chopped, wordless sample), baritone brass and low piano, leads that are chopped up or slurred, snappy military snares that twitch on and off the beat, and real empty space on about four rolls in ten. No guitars, no reggae, no jazz, no funk, nothing festive; no break, intro or outro sections for Suno to fill with toms.

## Two prompt writers

The same roll can be written two ways (the **Detailed** button on the page, or `--style tight|detailed`):

- **Tight** (default) follows the November 2026 research in `research/07` and `research/08`: a short Styles field that opens on a scene (era, region, subgenre), gives the key as a colour, names the lead, the rolled drum cadence and one lateness phrase, and adds one phrase about where the energy sits in the spectrum. Three to five short section tags. Six Exclude terms.
- **Detailed** is the long physical-description prompt of the earlier build.

The research is community-grade and none of it has been rendered here. Judge either writer on four or more takes.

## How a roll is built

1. **Lane, key, tempo, layout.** Keys avoid the last four; the live lane leans Dorian and major-7 loops, the dark lanes stay minor. The lyrics layout (three loop, five straight, three switch) is picked first and decides the mode.
2. **Sounds from slots.** Lead = source (a lane family, e.g. "an electric piano with metal tines hit hard, the tremolo wobbling slow|the tine piano") + processing + register (low or low-mid) + motif + articulation + human-timing clause + motion + placement. Bass, drums (kick, snare, hats, a percussion colour, syncopation, feel, the beat-3 slur, an anti-transition phrase), twitch percussion, a counter instrument, and a beat-switch axis.
3. **Style field.** Head tags (~260 chars, never cut): anchor, BPM, key, instrumental, mood, syncopation, twitch, slur, mode tag, low-lead tag, lead handle, mix tag. Then `lead:`, `bass:`, `drums:`, `counter:` sentences with a cut order that keeps the drums line.
4. **Lyrics field.** The layout's section tags filled with the same handles: `[Hook | full beat from beat 1, the tine piano up front, hard cuts only]`. `[Instrumental]` first, `[End]` last, no parentheses, first full beat by 0:45, 2:30-3:30.
5. **Guard and QA.** The guard rejects voice, swing/meter, transition/filler, EDM/film, elevator, negation, stock words and names; each lane allows the few words it needs and denies the ones that pull it off course. `node forge.js qa` checks limits, guard, audio references, instrumental settings, structure, the "every N bars" cap, the switch axis, sliders and models.

Full rules: `reference/grammar-and-guard.md`. Vocabulary: `reference/vocabulary-bank.md`. Suno facts: `reference/suno-field-spec.md`.

## Repository map

```
app/index.html             the page (built from app/src by scripts/build-app.js)
forge.js                   CLI
lib/guard.js               word-class rules + names list + "every N bars" cap
lib/grammar.js             shared slots and guest families
lib/lanes.js               the five lanes (families with handles, drums, bass, tempo, sliders, exclude, allow/deny)
lib/layouts.js             lyrics layouts with placeholders and runtime estimate
lib/theory.js              keys and chord loops
lib/engine.js              the seeded roll, Style cut order, lyrics fill, variations, fingerprint
lib/qa.js                  QA checker + markdown parser
lib/render.js, lib/arrange.js, lib/spec.json
reference/                 grammar-and-guard, suno-field-spec, metatag-cheatsheet, vocabulary-bank, tempo-key-tables, exclusion-presets
research/                  sourced research + research/handoff (the previous generator's pass-down and source)
examples/                  one QA-passed block per lane
.claude/skills, .claude/agents
scripts/                   build-examples.js, build-app.js, audit.js, test.js
```

`npm test` walks every grammar string through the guard and rolls thousands of seeds; `node scripts/audit.js 2000 all` prints phrase shares and length histograms; `node scripts/build-examples.js` and `node scripts/build-app.js` rebuild outputs after any change under `lib/`.

## Known uncertainties

Suno publishes no character-limit table (limits are community-measured); the detailed mode is called Custom on help pages and Advanced in recent UI reports; whether section tags are honoured with the Instrumental toggle on rests on hands-on reports. The listening rules in the guard are from this repo's earlier generator, confirmed by rendering, not by Suno documentation. Details and sources: `research/01-suno-platform.md`, `research/handoff/handoff-generator-team.md`.
