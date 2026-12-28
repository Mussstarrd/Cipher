# 13. Suno v6.1 (2026-12-14)

Source: Suno's own announcement, "v6.1 and v6.1-wild: crisper vocals and more control", Team Suno,
2026-12-14 (suno.com/blog), read the day it was published. Suno published no test results, and
nothing here has been heard by us or rated by the owner. Grade: vendor claim.

## What Suno says

- v6.1 is rolling out to subscribers. It builds on v6.
- Sound: muffled audio and fidelity loss in longer songs were the commonest complaints about v6.
  Instruments are "clearer and stronger". "With v6, some songs drifted from your prompt and picked
  up errors toward the end. v6.1 creations hold quality better from the first second to the last."
- Control: "v6.1 listens better to longer, more detailed prompts, especially if prompting for a
  specific part of a song."
- Brackets: "We've also updated our model to better respond to instructions in brackets, we call
  these production cues. If you want something to happen in a specific moment in your song, you can
  put it in brackets and v6.1 will adhere better than any model before."
- v6.1-wild: more varied melodies on every take, "better for fringe genres", and "your minimal
  experimental track will keep the space in between instruments".
- Also: cleaner stems, closer MIDI following (not used here).

## What it means here

1. The Lyrics tags are bracket instructions. If the claim holds, "[Verse 1 | same drums, the 808
   muted]" should be obeyed more often, which is the arrangement-by-muting this project is built on.
2. The 640-character Style target came from v6-era reports that long descriptions get averaged
   away. Suno now says the opposite for v6.1. Not changed yet: test first.
3. v6.1-wild is described as the model for a minimal experimental track that keeps its space. The
   Odd pad is set to it. Worth trying on any sparse roll.
4. "Drifted from your prompt toward the end" matches the owner's fillers and late-song changes.
   Whether v6.1 stages fewer lead-ins is the first thing to listen for.

## What changed in the generator

- `src/data/suno.js`: models are `v6.1` and `v6.1-wild`; Odd uses the wild one.
- Nothing else. No community findings on v6.1 exist yet; look again in two or three weeks.

## Tests for the owner's ear

- The same block on v6 and on v6.1 (if v6 is still in the model picker): sound, fillers, length.
- One Odd block on v6.1 and on v6.1-wild.
- Open: a production cue of its own between sections, such as a bracket line saying the drums carry
  straight through, as a way to state what happens at a boundary. Untested; naming an event has
  produced that event before (research/07 5.1).

## Addendum 2026-12-28: what Suno's own pages say about a beat's length

Read from suno.com on 2026-12-28 (marketing pages, vendor claims, nothing heard):

- `suno.com/tools/instrumental-generator`: "A track can run up to 8 minutes in one go. If it ends
  before you're ready, Extend picks up from the point you choose and keeps the music going."
  And: "Extend makes it longer, a Cover moves the same melody into a different style and you can
  adjust the speed. Those three come with Remix on every plan."
- `suno.com/tools/beat-maker`: "Extend adds more music to the end of a track, so a four-bar idea
  can grow into a full arrangement." A beat is made "with Instrumental turned on", described by
  style, tempo and "a sound or two". "Sounds (beta)", beside the Simple and Advanced modes at the
  top of Create, makes one-shots and loops; it is a different mode from a song.
- Neither page names a length control. Suno's answer to a short take is Extend, and Extend sits
  under Remix, which the owner already uses.
- Not found anywhere (two web searches, same day): any report of a 50-second cap on v6.1, or of a
  word in a prompt that shortens a take. help.suno.com is outside this environment's network.

