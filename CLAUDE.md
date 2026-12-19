# suno-forge

A Suno prompt generator for label-quality hip hop **instrumentals**, rebuilt from scratch on 2026-11-30 (version 3) and reworked on 2026-12-19 (version 4). Seven sounds; four levers on every roll (space, rhythm, form, splice); a short prompt in Suno's own dialect; and a log of every copied beat with verdicts and notes, so the generator learns from the owner's ear. Read `docs/DESIGN.md` before changing vocabulary: its "Version 4" section says what nineteen days of version 3 taught.

## What the owner wants (their words)

Bangers. Unique, syncopated, empty meaningful space, swagger, defiance, triumph, hits, chops, slurs. Choirs, low registers, snappy military snares, a snare that twitches. Non-quantized drums that slur off the beat and back on, a third-beat or waltz cadence. Tempo baseline 85 to 95 BPM or its double. Samples that differ: other records, other voices, other feelings. Sounds that do not all sit in the same octave: a hook pitched up on one roll and down on the next, a snare tuned high or low. Head nod on everything: a beat with "no head nod or bounce or step" is a failure. Now and then an anthem, a take that is huge the moment it comes on. And some rolls made of "experimental funky noises mixed together that just create magic" (the Odd pad): "random shit like a peacock squawking reverbed and vocoded", never keys and bells again. "Trying to make art." And radio bangers "that can be sweet on ladies, rap with a little singy thuggin, but also have that glitchy technical shit", beats a lyricist can catch and ride (the Radio pad; the owner is the voice, the prompt stays instrumental). The classic keys, horns and chopped-sample rolls are loved as they are. A little jazz or funk colour inside hip hop is welcome; elevator jazz is not. Low, sad and slow together is "funeral music". And everything that is not soul must not be "just dark and angry": "I want unique". The target in one line (2026-12-18): "a twitchy, offbeat but on beat again, syncopated anomaly rendition" of one record the owner named (in `research/12-owner-takes.md`): the Twitch pad. On that pad: no kick runs filling the end of a phrase, "injected glitchiness", "glitch in the Matrix", a beat that gives you "a nasty face", and (2026-12-19) no samples at all: "phonk experimental syncopated ... unique sparse rusty pipes and dripping water in a sewer twisted and morphed into a hypnotic beat". Twitch and Odd should also carry the DNA of two records by one artist the owner named (2026-12-19, in `research/12-owner-takes.md`). And of what came back (2026-12-19): "super high-pitched", "somebody plucking the highest pitch piano chord wire ever or guitar wire", "needs to be less dark more artistic and unique". On Odd and Twitch (2026-12-19): "grungy gritty but spares and spotlighted ... guitar riff hits. Like sporadic duh buh randomly as hell", "a possessed soul having an exorcism performed on it", "more minimalistic and even more off beat but on Beat"; and of every pad: "all of our tracks now are transitional ... four bar Loop to four bar Loop" with "DJ effect buildup fillers or DJ scratches" and drum fills between them. And the founding idea, restated the same day: "mix DNA's even if just a little bit so that my tracks would be one of a kind", a sing-rap beat "with an injection of" a pop punk band, "a glitchy offbeat" punk drum track "mixed with" a rapper (the names are in `research/12-owner-takes.md`): the splice.

Never: jazz, funk, EDM, techno, Disney or party pop, reggae, elevator music, church feel, guitars (except as a splice), drum fills, tom lead-ins, reversed-kick lead-ins, DJ scratches, predictable transitions, everything sounding the same.

## Rules

1. **No artist names in a prompt.** `src/data/banned.js` holds the names list. Records and artists appear only in `research/` and docs.
2. **Instrumental, and the switch follows the form.** Suno hides the Lyrics box when its Instrumental switch is on (seen 2026-12-08, `research/12-owner-takes.md`). A **one-loop** roll has the switch **On** and no Lyrics at all. A **sections** or **beat switch** roll has it **Off**, Custom mode, and Lyrics of `[Instrumental]` first line, `[End]` last, bracket tags only, no parentheses, no bare text. The voice is live with the switch off, so no tag names a voice (v6.1 came back "flooded with AI vocal gibberish", 2026-12-16). A chopped vocal or choir is allowed only as a sample used as an instrument (`vocal: true` on the hook or the splice); the page has a switch to turn those off.
3. **Negatives go in Exclude Styles, never inline, and Exclude is short.** "no X" plants X. Say what is there. Exclude is six terms at most (`EXCLUDE_MAX`): the voice terms, `DJ scratches`, `drum fills`, and one or two for the sound. Seventeen terms did not remove a single fill (`research/14-version-4-round.md` section 2).
4. **No audio references, ever.** No uploads, Audio Influence, Cover or MIDI. All steering is the Styles, Lyrics and Exclude fields plus the sliders.
5. **Say it in Suno's dialect.** A word is judged by the company it keeps in published prompts (`research/11-suno-lexicon.md`), not by what it means to us. "Swagger", "defiant", "tuba", "baritone", "riff", "boom bap", "bounce" and "off-beat" are banned from prompts for that reason ("head-nod" and "anthem" were let back in on the owner's word, 2026-12-13, in one small pool each); `docs/DESIGN.md` has the translation table.
6. **Short prompts, short cues.** A Styles field is a list of decisions, most important first, about 240 to 620 characters. One decision per phrase, no commas inside a phrase. A sections roll's Lyrics are a song form of six to ten section tags (`Intro`, `Verse 1`-`3`, `Hook`, `Bridge`, `Beat Switch`, `Outro`); section count is what sets the length (three tags gave a 1:11 take). Each tag states what is playing in at most six words with no comma (`[Verse 1 | minimal off-kilter drums]`): Suno's own cues run one to four words, and a long cue is read as an event or sung. Arrangement is by muting, never by building: no tag names a build, a riser or a fill, and there is no `Build` or `Pre-Chorus` tag, because naming one produces one. Every roll without a beat switch (and that is not bare) says its drums are one unchanged loop.
7. **One hook object.** Every roll has one hook sound, three or four elements in total, drums loudest and driest (`research/10-hit-anatomy.md`). On the Odd pad the hook is a found sound that gets mangled and a second noise answers it.
8. **Nothing is proven until the owner rates it.** Research here is community-grade and nothing was rendered by us. Change one thing at a time and judge on four or more takes; the ratings and notes are the evidence. Version 3 wrote this rule and did not keep it: the fills complaint was answered eight times with new wording and never got better. A complaint that survives two wording changes is not a wording problem; change a lever, a setting or the form, and use the page's same-seed pair to test it.
9. **Current Suno facts live in `src/data/suno.js`**, each with a source in `research/`.

## Layout

| Path | What |
|---|---|
| `src/core/rng.js` | Seeded randomness |
| `src/data/sounds.js` | The seven sounds (Boss, Triumph, Dark technical, Moody 808, Odd, Radio, Twitch): scenes, tempos, key colours, moods, hooks, signatures, Twitch's edits, each sound's fixed sliders and its lever shares |
| `src/data/shared.js` | Shared pools: the levers (`DENSITIES`, `RHYTHMS`, `FORMS`, `SPLICES`), treatments, sampled voices, sample feelings, tonics, kicks, snares, head nods, anthem lines, feels, timings, percussion, hats, bass, space, mix, structures, Exclude |
| `src/data/banned.js` | Drift word families and the names list |
| `src/data/suno.js` | Suno facts: models, limits, settings |
| `src/domain/guard.js` | `findDrift(text)`: every banned word in a text |
| `src/domain/roll.js` | `roll(options)`: the levers first (density, rhythm, form, splice), then one pick per slot, seeded, weighted by ratings; the mood before the hook. Form and structure come from their own random stream, so one seed is the same beat in every form |
| `src/domain/render.js` | Recipe to Styles, Lyrics (empty for a loop), Exclude, title, sliders |
| `src/domain/qa.js` | Invariants every block must hold |
| `src/domain/learn.js` | Ratings to weights; the summary |
| `src/domain/catalogue.js`, `format.js` | Readable names for ingredients; plain-text block and report |
| `src/index.js` | `generate(options)`: the public API |
| `cli.js` | Terminal shell over `generate` |
| `app/src/page.html` | The page source (the beat, the copy bar, the dials, Made, notes); `scripts/build.js` bundles `src/` into `app/artifact.html` (published) and `app/index.html` (opens from disk) |
| `scripts/audit.js` | How varied the rolls are |
| `scripts/take.js` | Reads a take's record (Styles, Lyrics, Exclude, sliders, length, Instrumental) from a Suno share link |
| `test/` | `node --test`: guard, vocabulary rules, generation invariants, learning, bundle, CLI |
| `research/` | `10` hit anatomy and `11` Suno lexicon drive this version; `12` is the log of the owner's own takes; `13` is what Suno says about v6.1 (2026-12-14); `14` is the version 4 round (the self-critique, transitions, word counts, the page audit, automation); `07`, `08` are still used; `01`-`06` and `handoff/` are history |

## Workflow

```
npm test                      # everything; must pass before a commit
npm run build                 # after any change in src/ or app/src/
npm run audit                 # variety: most repeated ingredients, Style length
node cli.js --sound dark -n 4 # four prompts
node cli.js --anthem -n 4     # four anthems
node cli.js --changes loop --space bare --rhythm waltz -n 4   # the levers
node cli.js --splice --sound twitch -n 4   # four Twitch rolls with a splice
node cli.js --seed 9 --changes loop; node cli.js --seed 9 --changes sections   # one beat, two forms
node cli.js report ratings.json
```

Published page: https://claude.ai/artifact/MJmFrji2UxV1aCb5s4JbD4 (publish `app/artifact.html`, capability `db`). The page keeps three collections there: `rolls` (every beat the owner copied, written by itself, with the whole block), `ratings` (a verdict and reasons on a roll) and `notes` (free text about the beats copied since the note before). Read them with the `ArtifactData` tool and see `.claude/skills/suno-tune/SKILL.md` for what to do with them. The owner works from a phone: the Claude app's pop-up viewer may keep nothing, so they may instead paste the text from the page's **Copy everything for Claude** button (in More); save it to a file and `node cli.js report <file>` reads it as it is.

The owner also shares takes as Suno links with a line about what they heard. `node scripts/take.js <link>` prints what was typed and how it was set (the `Cipher` cloud environment allows `suno.com`). The audio of a non-public song cannot be fetched from a link; log the record and the owner's words in `research/12-owner-takes.md`, without the link or song id.

## Editing vocabulary

- An entry is `{ id, text }`. The id is permanent: ratings are stored against `slot:id`. Reword a text freely; give a new sound a new id.
- The same id in two sounds must have the same text (ratings are pooled).
- A text is one decision: no comma, 6 to 72 characters, no negation, guard-clean.
- An Odd hook is `kind: 'noise'`: a found sound named in a few words ("a crow caw sample"). Never write melody, tuned, notes, synth or a key into one, and keep "trap" and stop-start wording out of the pad: those brought keys, bells and fillers. What is done to the noise is a treatment with `fits: ['noise']`.
- A hook's `name` is what the Lyrics tags call it: never a voice noun (choir, chant, vocal, voice, shout, opera), even for a sampled-voice hook.
- **The levers.** Every roll has a `density` (full, sparse, bare), a `rhythm` (straight, twitchy, waltz), a `form` (loop, sections, switch) and maybe a `splice`. They are picks, so ratings weigh them. A sound leans them with `bareShare`, `spliceShare` and `bias: { rhythm, form, splice }`. An anthem is always full and never switches; a bare roll or a beat-switch roll takes no splice unless asked.
- A `bare` roll is drums, bass and one sound: no signature, percussion, hats, snare tuning, sample feeling or steady-loop line. Its space comes from `SPACES.bare`.
- A timing entry has a `rhythm` (`twitchy` or `waltz`) and is said on every roll of that rhythm; a straight roll says nothing about timing and has plain drums. "Waltz" and "6/8" are not written (carnival, folk and gospel company): the waltz is "the kick circles in threes against a four-beat snare" and the cue "three-count drums".
- A structure line is `[Tag | cue]` with `{HOOK}` and `{BEAT}` placeholders; a cue is at most six words with no comma. A structure with `switch: true` is for the switch form and carries a `styleNote`.
- A **splice** is one strand from outside hip hop, named as a sound and never as a band (`SPLICES`). It is the only place a guitar, a rock word or a pop word may appear: `qa.js` checks the splice text against the guard with `SPLICE_FAMILIES` skipped and the rest of the Style without it. A term the splice names is taken out of that roll's Exclude. Use "stabs", "lick" and "line"; "riff", "chug", "chords" and "solo" bring rock (`research/14-version-4-round.md` section 3). A splice that is a voice has `vocal: true`.
- "Possessed", "demonic" and "unhinged" are voice words in published prompts. Say what happens to the sound (two warped versions, a detuned copy answering).
- Sliders are fixed per sound (`sliders` in `sounds.js`); do not make them random again. A setting that changes on every roll cannot be compared.
- A structure with `needs: 'long'` is rolled only for a sound tagged `long` (Odd, whose takes stop at about 50 seconds): ten sections that each state eight bars.
- Give a hook a `kind` (hit, line, sample, sped, pad, noise), `vocal: true` if it is a sampled voice, `voice: 'solo'` or `'group'` if its text does not already say whose voice it is, `treated: true` if its text already says how it is processed, `tags` if something should stay away from it.
- `REGISTERS` and `SNARE_PITCHES` are fragments too: "<hook> pitched up an octave as the hook", "<snare> tuned low and fat". A hook whose text already says where it sits (low, deep, high, pitched-up, pitched-down) or that has a `voice` takes no register, so think before writing "low" into a new hook.
- `NODS` is on every roll, straight after the tempo: what stays fixed in the drums. A nod that pins the snare has `tags: ['backbeat']`, and anything that moves the snare needs `avoidWith: ['backbeat']`.
- An anthem roll (`anthem: true` in the options, or a sound's `anthemShare`) takes a hook with `big: true`, a structure with `anthem: true` (it must open on `[Hook`), one `ANTHEMS` line and no `feel`. Give anything sad, distant or filtered `avoidWith: ['anthem']`.
- A mood that is dark-worded (dark, cold, menacing, tense, sinister, ominous, eerie, brooding) carries `tags: ['grim']` and `weight: 0.6`; a scene, key colour, hook or sample feeling with such a word carries `needs: 'grim'`, and tempos, signatures and the shared drum pools never use one. The mood is rolled first. Keep grim moods under 40% of a pad's mood weight.
- Every roll is `plain` or `busy` drums: plain when the rhythm is straight, busy otherwise (`--drums` is the older name for the same lever). Anything that asks for extra fast hits (a ghost tap, bursts, skittering, a stutter, a stumble, a double) carries `avoidWith: ['plain']`.
- A sound may carry `tags` (Radio is `sweet`). `avoidWith: ['sweet']` keeps an entry out of that pad (grieving sample feelings, military snares, the gritty mix); `needs: 'sweet'` keeps an entry to it. "Glitch" stays banned: say what happens to the sound (stutters, skips, hard edits).
- A sound may be `crowded: true` (its sample feeling and snare tuning become extras that give way for length) and lean a shared pool with `bias: { timing: { 'drag-snap': 3 } }`; a bias of `0` switches an entry off for that sound. Twitch is crowded and switches the straight rhythm off (`bias.rhythm.straight: 0`), so it is straight only when asked.
- A sound may carry `edits`: a pool of its own, one on every roll, that says how the hook sound is twisted (morphed into a hypnotic loop, skips, stutters, digital errors). It takes the place of the shared treatment. An edit is done to the hook and never to the drums, and names no bar count ("every fourth bar" stages a fill). Twitch has them.
- Twitch is a found-sound pad like Odd: every hook is `kind: 'noise'`, no key is written, and "trap" is not said. The words "sample", "chopped", "record" and any voice word are nowhere on it, hook names included (the owner heard "tons of vocal samples", 2026-12-19; published prompts write those words next to voices).
- Twitch's sounds are water and hollow things that boom (dripping water, a struck pipe, a water tank, a foghorn). Nothing that clangs, rattles, squeals or hisses, no "metal", no edit that replays the hook at several pitches, and no high register (`bias.register` switches `up-octave` and `high-thin` off): pitched up and repeated, a metal noise came back as "the highest pitch piano chord wire" (2026-12-19). No word a mouth makes either (moan, groan, breathe, gulp, hum). `piano` and `bells` are its Exclude, as on Odd.
- Twitch carries no dark carrier: "phonk", "sewer", "industrial", "nasty", "gritty" and "heavy" are off the pad (the owner asked for phonk and a sewer on 2026-12-19 and heard the result as too dark the next day), and the distorted 808 and gritty mix are rolled at half weight there.
- The two found-sound pads (Twitch, Odd) carry `tags: ['bass-lead']`, which lets in the `lead-bassline` bass. With the `blunt-figure` edit or treatment and the `hook-808-together` signature it is what could be put into words of the owner's two reference records (2026-12-19): one blunt figure hammered over and over, the hook and the 808 hitting together, the bass as the lead. Their own lead sounds (a piano loop, a funk bassline) are things these pads ban, and "west coast", "strutting", "groove" and "riff" stay banned. About a third of rolls on those two pads carry one of the three.
- Twitch has no phrase that bunches kicks up into the beat (the owner heard a kick run on the fourth beat of every fourth bar, 2026-12-18): `kick-early`, `twitch-kick`, `kick-skips`, `stutter-step` and `kick-pairs` are switched off there. Do not let one back in under a new id.
- `model: 'wild'` on a sound sets its block to Suno's wild model (Odd). The model names live in `src/data/suno.js`.
- `VOICES` and `EMOTIONS` are fragments: the renderer writes "the sample is <voice> sounding <emotion>" or "the sample sounds <emotion>". A key colour must contain "minor key" or "major key"; the tonic goes in front.
- In Suno's form the switches sit above the text fields and the sliders (Weirdness, Style Influence, Variety) under Exclude Styles. `formatBlock` follows that order; the page lists the settings first and shows only what changed since the last copied beat.
- A block's id is `sound-seed-form` (plus the model when it is not the sound's own): the same seed in another form is another take, with its own verdict.
- When the owner's ear finds a problem, turn it into a banned word, an `avoidWith` rule or a vocabulary change, and add a test.
- Do not add a word because it sounds right to us. Check `research/11-lexicon.json` for the company it keeps.
