# suno-forge

A prompt generator for [Suno](https://suno.com) that writes hip hop **instrumental** prompts and learns from your ear. Hit a pad, paste three fields into Suno, then tell it what you heard: Banger, OK or Trash. It rolls more of what you call a banger and less of what you throw out.

No artist names in any prompt, no audio uploads, no dependencies.

## Use it

**The page.** Open `app/index.html` (double-click; no server, no install) or the published copy.

1. Hit a pad: **Boss**, **Triumph**, **Dark technical**, **Moody 808**, or **Surprise me**. Hit it again for another.
2. In Suno set what the page shows under *Set in Suno*: Custom mode, Instrumental On, Variety Off, Max Mode On, the two sliders, the duration.
3. Copy **Lyrics**, **Styles** and **Exclude Styles** into the fields of the same name.
4. Make two takes. Then rate the prompt. For Trash, tap what was wrong.

Ratings save to your Claude account when the page is opened in a browser. The pop-up inside the Claude phone app does not keep them: the page warns you, and **Copy my ratings** at the bottom gives you every rating as text to keep in a note, restore later, or paste to Claude.

Two switches sit under the pads: **Vocal chops and choir hits** (sampled voices used as instruments; turn it off if they come back sung) and **Space** (Mixed, Sparse or Full).

**The terminal** (Node 20 or newer):

```bash
node cli.js                              # one prompt, any sound
node cli.js --sound boss --count 4       # four Boss prompts
node cli.js --seed 42 --density sparse   # reproducible
node cli.js --no-vocal-chops
node cli.js --ratings ratings.json       # lean toward your bangers
node cli.js report ratings.json          # what the ratings have taught it
node cli.js sounds
```

## The four sounds

| Pad | What it is | Written tempo |
|---|---|---|
| **Boss** | Southern boss trap: synth brass, orchestral hits, a one-word chop, a booming 808 | 124-158 half-time, or 90-104 |
| **Triumph** | Pitched-up soul samples and low choir hits over hard drums; victory with grit on it | 86-100, or 126-150 half-time |
| **Dark technical** | Chopped chants, eerie piano, low strings, syncopated drums, often a hard cut into a second beat | 130-168 half-time, or 88-100 |
| **Moody 808** | Few sounds, a muffled hook, long 808s, lots of space | 138-170 half-time, or 88-100 |

## How it works

Each sound is a set of small pools: scenes, tempos, moods, hooks, and so on. A roll takes one entry from each and writes a short Styles field (about 300 to 560 characters), a Lyrics field of one to four section tags, and a short Exclude list.

The words come from two research passes: what is on 56 hit records by ten artists (`research/10-hit-anatomy.md`), and what those sounds are called in published Suno prompts (`research/11-suno-lexicon.md`). The second one explains why earlier versions drifted: words like "swagger", "defiant" and "tuba" sit in funk, rock and brass-band prompts. `docs/DESIGN.md` has the full reasoning and the rating math.

Nothing here has been proven by listening yet. The research is about records and words; your ratings are the test.

## Develop

```bash
npm test         # guard, vocabulary rules, generation, learning, bundle, CLI
npm run build    # bundle src/ into app/index.html and app/artifact.html
npm run audit    # how varied the rolls are
```

Vocabulary lives in `src/data/`. `CLAUDE.md` has the rules for editing it.
