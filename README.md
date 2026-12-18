# suno-forge

A prompt generator for [Suno](https://suno.com) that writes hip hop **instrumental** prompts and learns from your ear. Hit a pad, paste three fields into Suno, then tell it what you heard: Banger, OK or Trash. It rolls more of what you call a banger and less of what you throw out.

No artist names in any prompt, no audio uploads, no dependencies.

## Use it

**The page.** Open `app/index.html` (double-click; no server, no install) or the published copy.

1. Hit a pad: **Boss**, **Triumph**, **Dark technical**, **Moody 808**, **Odd**, **Radio**, **Twitch**, or **Surprise me**. Hit it again for another. Tick **Anthems only** when you want every roll big from the first bar. **Drums** set to Plain leaves out the twitches, hat bursts and stumbles; Busy allows them; Mixed rolls either.
2. In Suno set what the page shows under *Set in Suno*: Custom mode, Instrumental **Off**, Max Mode On, the duration. Suno hides the Lyrics box when Instrumental is on, and the Lyrics tags are the track's structure and length.
3. Copy **Lyrics**, **Styles** and **Exclude Styles** into the fields of the same name, then set the sliders shown under Exclude Styles (Weirdness, Style Influence, Variety Off), where Suno has them.
4. Make two takes. Then rate the prompt. For Trash, tap what was wrong.

Ratings save to your Claude account when the page is opened in a browser. The pop-up inside the Claude phone app does not keep them: the page warns you, and **Copy my ratings** at the bottom gives you every rating as text to keep in a note, restore later, or paste to Claude.

Two switches sit under the pads: **Vocal chops and choir hits** (sampled voices used as instruments; turn it off if they come back sung) and **Space** (Mixed, Sparse or Full).

**The terminal** (Node 20 or newer):

```bash
node cli.js                              # one prompt, any sound
node cli.js --sound boss --count 4       # four Boss prompts
node cli.js --seed 42 --density sparse   # reproducible
node cli.js --no-vocal-chops
node cli.js --anthem --count 4           # four anthems
node cli.js --drums plain --count 4      # four rolls with plain drums
node cli.js --ratings ratings.json       # lean toward your bangers
node cli.js report ratings.json          # what the ratings have taught it
node cli.js sounds
```

## The seven sounds

| Pad | What it is | Written tempo |
|---|---|---|
| **Boss** | Southern boss trap: synth brass, orchestral hits, a one-word chop, a booming 808 | 85-95 or 170-190 half-time; sometimes 124-158 half-time |
| **Triumph** | Chopped samples (soul, work-song chants, old records) and low choir hits over hard drums; victory with grit on it | 85-95 or 170-190 half-time; sometimes 126-150 half-time |
| **Dark technical** | Chopped chants and choirs, eerie piano, low strings, syncopated drums, often a hard cut into a second beat | 85-95 or 170-190 half-time; sometimes 130-168 half-time |
| **Moody 808** | Few sounds, a muffled hook, long 808s, lots of space | 85-95 or 170-190 half-time; sometimes 138-168 half-time |
| **Odd** | A found sound for a hook (a peacock squawk, a modem screech, a chainsaw, a sneaker squeak), mangled (vocoded, reverbed, gated, stuttered), with a second noise answering it. No key is written and `piano` and `bells` are excluded | 85-95 or 170-190 half-time; sometimes 96-104 |
| **Radio** | Sweet late-night melody for singing and rapping over: a filtered slow jam sample, an R&B voice used as an instrument, hazy pads or soft keys, 808s, with stutters, skips, hard edits and more beat switches | 85-95 or 170-190 half-time; sometimes 140-160 half-time |
| **Twitch** | Water and hollow sounds (dripping water, a struck pipe, a water tank, a foghorn) pitched down and twisted into a hypnotic loop, over drums that drag off the beat and come back: sparse, no samples and no key, nothing high or metallic, busy drums, a timing phrase and an edit on every roll, no dark mood | 85-95 or 170-190 half-time; sometimes 130-150 half-time |

The blocks are set for Suno v6.1; Odd is set for v6.1-wild.

The mood is rolled first, and only about one roll in three (Dark technical) to one in twelve (Boss) is a dark one; the rest are cocky, stately, hypnotic, sly, weightless or strange, and carry no dark word. Half the rolls have plain drums. Every roll says what the head nods to, straight after the tempo. About one Boss or Triumph roll in five (one Dark roll in ten) comes out as an **anthem**: a big hook, a full beat, a structure that opens on the hook.

## How it works

Each sound is a set of small pools: scenes, tempos, moods, hooks, and so on. A roll takes one entry from each and writes a short Styles field (about 330 to 640 characters), a Lyrics field of six to eight section tags that lay out the whole track, and a short Exclude list.

The words come from two research passes: what is on 56 hit records by ten artists (`research/10-hit-anatomy.md`), and what those sounds are called in published Suno prompts (`research/11-suno-lexicon.md`). The second one explains why earlier versions drifted: words like "swagger", "defiant" and "tuba" sit in funk, rock and brass-band prompts. `docs/DESIGN.md` has the full reasoning and the rating math.

Nothing here has been proven by listening yet. The research is about records and words; your ratings are the test.

## Develop

```bash
npm test         # guard, vocabulary rules, generation, learning, bundle, CLI
npm run build    # bundle src/ into app/index.html and app/artifact.html
npm run audit    # how varied the rolls are
```

Vocabulary lives in `src/data/`. `CLAUDE.md` has the rules for editing it.
