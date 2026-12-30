# suno-forge

A prompt generator for [Suno](https://suno.com) that writes hip hop **instrumental** prompts and learns from your ear. Tap **New beat**, paste two or three fields into Suno, and later say what you heard: Banger, OK or Trash, or a few sentences about the whole batch. It rolls more of what you call a banger and less of what you throw out.

No artist names in any prompt, no audio references, no dependencies.

## Use it

**The page.** Open `app/index.html` (double-click; no server, no install) or the published copy.

1. The beat on the screen is ready. **Set in Suno** lists what to set; after your first beat it lists only what changed since the last one.
2. Tap the big **Copy** button at the bottom. It walks the fields in Suno's order: Lyrics, Styles, Exclude Styles, and then shows the sliders, which Suno has right under Exclude. A beat rolled as **one loop** has no Lyrics: Instrumental is on and Suno hides the box.
3. Hit Create in Suno. Every beat you copy lands in **Made** by itself.
4. When you have heard it, open Made and tap Banger, OK or Trash, and what was wrong if anything was. Or tap **What I heard** and say it in your own words about the last few beats.

**Next beat** holds the dials. They never change the beat on screen; they shape the next one.

| Dial | Choices |
|---|---|
| Sound | Any, Boss, Triumph, Dark technical, Moody 808, Odd, Radio, Twitch |
| Space | Any, Full, Sparse, Bare (drums, bass and one sound) |
| Rhythm | Any, Straight, Twitchy (off the beat and back on), Waltz (a three-count against the four) |
| Changes | Any, One loop (Instrumental on, no Lyrics), Sections (a song form in Lyrics tags), Switch (a second beat halfway) |
| Splice | Any, None, Always: one strand from outside hip hop (raw guitar stabs, a live pop punk kit, big strings) |
| Anthem | Now and then, Never, Always (always full; no guitar splice) |

**More** has sampled voices as instruments, the Suno model, and **Copy everything for Claude**.

Two buttons on the beat make a fair test: **Same beat as one loop / with sections** and **Same beat on the other model** roll the same seed with one thing changed. Make both and the difference you hear is that one thing.

What you tap is saved to your Claude account when the page can reach it, and the page says so. When it says "Kept on this phone" or "Only in this window", use More, then Copy everything for Claude, and paste the text into the chat.

**The terminal** (Node 20 or newer):

```bash
node cli.js                              # one prompt, any sound
node cli.js --sound boss --count 4       # four Boss prompts
node cli.js --seed 42 --space bare       # reproducible; full, sparse or bare
node cli.js --rhythm waltz               # straight, twitchy or waltz
node cli.js --changes loop               # loop, sections or switch
node cli.js --splice                     # or --no-splice
node cli.js --model wild                 # regular or wild
node cli.js --no-vocal-chops
node cli.js --anthem --count 4           # four anthems
node cli.js --ratings ratings.json       # lean toward your bangers
node cli.js report ratings.json          # what the ratings have taught it
node cli.js sounds
```

## The ten sounds

| Pad | What it is | Written tempo |
|---|---|---|
| **Boss** | Southern boss trap: synth brass, orchestral hits, a one-word chop, a booming 808 | 85-95 or 170-190 half-time; sometimes 124-158 half-time |
| **Triumph** | Chopped samples (soul, work-song chants, old records) and low choir hits over hard drums; victory with grit on it | 85-95 or 170-190 half-time; sometimes 126-150 half-time |
| **Dark technical** | Chopped chants and choirs, eerie piano, low strings, syncopated drums, often a hard cut into a second beat | 85-95 or 170-190 half-time; sometimes 130-168 half-time |
| **Moody 808** | Few sounds, a muffled hook, long 808s, lots of space | 85-95 or 170-190 half-time; sometimes 138-168 half-time |
| **Odd** | A found sound for a hook (a peacock squawk, a modem screech, a chainsaw, a sneaker squeak), mangled (vocoded, reverbed, gated, stuttered), with a second noise answering it. No key is written and `piano` and `bells` are excluded | 85-95 or 170-190 half-time; sometimes 96-104 |
| **Anomaly** | One praised take turned into a bank: two found sounds that do not belong in a beat (a typewriter and a dial tone on the take itself) trade hits over a dry kick, a short 808 and a snare with a second tap. A full song written out in Lyrics (one loop when asked), a minor key, sparse. Its DNA can be laid over any other pad with `--dna` | 85-95 |
| **Radio** | Sweet late-night melody for singing and rapping over: a filtered slow jam sample, an R&B voice used as an instrument, hazy pads or soft keys, 808s, with stutters, skips, hard edits and more beat switches | 85-95 or 170-190 half-time; sometimes 140-160 half-time |
| **Twitch** | Water and hollow sounds (dripping water, a struck pipe, a water tank, a foghorn) pitched down and twisted into a hypnotic loop, over drums that drag off the beat and come back: sparse or bare, no samples and no key, nothing high or metallic, never straight drums unless asked, an edit on every roll, no dark mood | 85-95 or 170-190 half-time; sometimes 130-150 half-time |
| **Slab** | Slow Houston-style knock for a southern rapper to ride: deep sub hits, a string loop or one huge hit, drums that lean late and catch up or count in threes against the four | 85-95 or 170-190 half-time; sometimes 144-164 half-time |
| **Rebel** | Twitchy hip hop drums under a fuzzy or pop punk guitar strand (or an old soul shout); a different lead sound on every roll |

The blocks are set for Suno v6.1; Odd is set for v6.1-wild.

The mood is rolled first, and only about one roll in three (Dark technical) to one in twelve (Boss) is a dark one; the rest are cocky, stately, hypnotic, sly, weightless or strange, and carry no dark word. Every roll says what the head nods to, straight after the tempo. About one Boss or Triumph roll in five (one Dark roll in ten) comes out as an **anthem**: a big hook, a full beat, a structure that opens on the hook.

## How it works

Each sound is a set of small pools: scenes, tempos, moods, hooks, and so on. A roll first draws its levers (space, rhythm, form, splice), then takes one entry from each pool and writes a short Styles field (about 240 to 620 characters), an Exclude list of six terms at most, and, unless it is one loop, a Lyrics field of six to ten section tags with a few words each.

The words come from research passes: what is on 56 hit records by ten artists (`research/10-hit-anatomy.md`), what those sounds are called in published Suno prompts (`research/11-suno-lexicon.md`), and a count of 5,558 public Suno style texts for the newer words (`research/14-version-4-round.md`). The second one explains why earlier versions drifted: words like "swagger", "defiant" and "tuba" sit in funk, rock and brass-band prompts. `docs/DESIGN.md` has the full reasoning and the rating math.

Nothing here has been proven by listening yet. The research is about records and words; your ratings and notes are the test.

## Develop

```bash
npm test         # guard, vocabulary rules, generation, learning, bundle, CLI
npm run build    # bundle src/ into app/index.html and app/artifact.html
npm run audit    # how varied the rolls are
```

Vocabulary lives in `src/data/`. `CLAUDE.md` has the rules for editing it, and `docs/STATE.md` says where the work stands and what comes next.
