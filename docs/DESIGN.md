# Design

## The problem

Three earlier generators got further from what the owner wanted with every rewrite. Each one added vocabulary on a hunch and had no way to learn whether it worked. The takes came back jazzy, funky, festive or generic, with tom lead-ins and scratches.

Version 3 starts from two questions, each answered by research, and one mechanism:

1. **What is actually on the records?** `research/10-hit-anatomy.md`: 56 records by the ten artists the owner named, reduced to twelve archetypes.
2. **What do those sounds get called in Suno prompts?** `research/11-suno-lexicon.md`: 90 published prompts from 33 publishers, counted tag by tag.
3. **The owner's ear decides.** Every prompt can be rated on the page; ratings change what gets rolled.

Neither research pass rendered anything. Both are evidence about words and records, not about what Suno will do. The rating loop is how this project finds out.

## What the records share

- One hook object, one or two bars long, that a listener could point at. Very often a sample.
- Three or four elements. The 808 is often the only bass.
- Two tempo zones: half-time (written about 124 to 170) and straight 86 to 104. Nothing in between.
- Drums are the loudest and driest thing. The hook is distant, thin or chopped.
- Arrangement is by muting (the hook sits out, the 808 leaves) or by a hard cut into a second beat. No builds.
- Syncopation comes from one voice moving while the drums hold: a missing kick, a late 808, a chop between the kicks.
- Space is hits left out, never hits turned down.
- The "twitch" is a quiet second snare tap beside every hit: constant, never a lead-in.

## Why the old prompts drifted: the translation table

A word steers Suno toward the prompts it has appeared in. Several of the owner's own words appear in the wrong ones.

| The owner says | The prompt says | Why |
|---|---|---|
| swagger | "confident", "unbothered", a slow tempo, big hits | "swagger" appears in g-funk, funk-brass and glam rock prompts; in no trap prompt |
| defiance | "raw", "menacing", "hungry", hard dry drums | "defiant" appears only in rock prompts |
| triumph | a pitched-up soul sample, a climbing melody, "gritty and triumphant" (Triumph only) | "triumphant" appears in pop anthems and brass-band cues; kept once, watched |
| baritone, low brass | "deep low male choir hits", "low synth brass stabs", low piano | "baritone" is always a singer; tuba and trombone mean banda or brass band; "low brass" means film score |
| slurred | "slowed and pitched down until it slurs" | nobody writes "slurred"; chopped and screwed is its published home |
| military snares | "snappy military snare tuned high", never beside brass | "marching snares" and "drumline" mean brass band; beside brass the word reads the same way |
| twitching snare | "a quiet second tap right beside each hit" | "glitch" is an EDM word |
| syncopated | "syncopated kick pattern", "kicks in tight pairs then a beat of nothing" | bare "syncopated" is shared with funk; attached to the kick or 808 it is safe |
| empty space | "lots of empty space", "pockets of silence", "negative space" | all three are in published use |
| hits | "one huge orchestral hit", "orchestral string hits", "choir hits" | in use for trap and drill |
| sermon in the street | "gritty street hip hop", "raw hardcore hip hop" | "gospel" and "church" bring church |

Scene words changed for the same reason: "boom bap" carries jazz and scratches in 15 of 17 published prompts; "dirty south", "underground" and "east coast" carry funk, jazz samples and scratching; "trap soul" is neo-soul. "Southern trap" and "dark trap" are the closest published matches to the target.

## The prompt

**Styles**: scene, tempo, tempo feel, key colour, mood, `instrumental`, the hook, its treatment, a signature (full rolls only), a beat-switch note (when rolled), bass, kick, snare, rhythmic feel, a statement that the drums are one loop (every roll without a beat switch), one odd percussion sound with its own cadence (about a third of rolls), hats (full rolls only), space, mix. Most important first, because the head of the field carries the most weight.

**Lyrics**: `[Instrumental]`, one to four section tags, `[End]`. Only `Hook`, `Verse` and `Beat Switch`. `Intro`, `Bridge`, `Break`, `Pre-Chorus` and `Outro` are never written: published layouts use them for risers, dropouts and re-entries.

**Exclude Styles**: the vocal terms, then `drum fills, toms, DJ scratches, jazz, funk, EDM, pop, guitar`, then one term for the sound. No published Exclude list names fills, toms or scratches, so this is our own hypothesis.

**Lead-ins** (owner's ear, 2026-12-01: "lead in DJ like rimshot rolls or scratches" at the section changes of the first v3 takes). Every section change is a place for Suno to stage one, and no published prompt shows a way to remove them. So: the single-section loop is rolled about four times in ten, the drums are stated positively as one unchanged loop, and `snare rolls` joined the Exclude list. "Military snare" may itself invite snare runs; it is kept because the owner asked for it by name, and the "Fills, lead-ins, scratches" reason blames the snare so the ratings can settle it.

**Percussion cadence** (same day: "sounds offbeat but actually on beat, hopping on and off, waltz cadence"). `PERCS` in `src/data/shared.js`: one odd percussion sound that hops on and off the beat or counts in threes over the four-beat drums, plus a kick feel that counts in threes against the snare. A constant part of the loop, never a section marker.

**Density**: about four rolls in ten are sparse (seven in ten for Moody 808): no hats, no signature, and a space phrase.

## The rating loop

A roll is a set of picks: `{ sound, density, scene, tempo, colour, mood, hook, treatment, bass, kick, snare, feel, space, mix, structure, hats, signature }`.

- **Banger**: every pick gets one vote up.
- **Trash**, with reasons: only the slots a reason points at get a vote down ("Fills, lead-ins, scratches" blames structure, hats, feel and snare). With no reason, every pick gets half a vote down.
- **OK**: recorded, changes nothing.

A pick's weight is multiplied by `(2 * (up + 1) / (up + down + 2)) ^ 1.5`, clamped to 0.12 to 4. Three bangers roughly double an ingredient; three rejections cut it to a quarter. Nothing is ever removed, so the generator keeps exploring.

Ratings are stored in the browser and mirrored to the page's `ratings` collection, where Claude can read them. The pop-up viewer in the Claude phone app keeps neither (seen 2026-12-01: ratings vanished on close and none reached the store), so the page warns when a rating has not reached the account, and **Copy my ratings** puts every rating on the clipboard as text that the page can restore and `cli.js report` can read. The loop tunes weights on its own; the bigger step is a person or Claude reading the tally and rewriting vocabulary (`.claude/skills/suno-tune/SKILL.md`).

## Limits, plainly

- One take says little. Suno's takes differ more than small prompt edits do. Rate after two or more takes of the same prompt.
- A vote is shared by every pick in the roll, so early weights are noisy. They settle after a few dozen ratings.
- A vocal chop or choir hook may come back sung. That is what the page's switch and the "Singing or rapping" reason are for.
- Key is nearly ignored by Suno and BPM is a soft hint.
- MIDI in Create exists (2026-11-04) but takes no Styles, Lyrics or Exclude text and counts as a reference, so it is not used.
