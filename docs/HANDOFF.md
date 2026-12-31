# Handoff: suno-forge, as of 2026-12-31

Everything a new session or a new project needs to carry this on. It is written to stand alone:
if you have only this file you can still write the owner a prompt today. If you also have the
repository, read this first, then `docs/STATE.md`, then `CLAUDE.md`.

## 1. What this is

A generator of text prompts for Suno (the music model) that make hip hop **instrumentals** the
owner raps over. The owner pastes three text fields (Styles, Lyrics, Exclude) and sets three
sliders on their phone, listens, and tells us in their own words what they heard. We turn those
words into rules, banned words and new vocabulary.

It has three parts:

- **The generator** (Node, no dependencies): ten "vibes", a few levers, seeded, with 79 tests.
- **A page** the owner uses on their phone to roll a beat and copy it into Suno.
- **A log** of everything the owner said, verbatim, and what was changed for it
  (`research/12-owner-takes.md`, about 1,900 lines). This is the most valuable file in the repo.

Nothing has ever been heard by us. Every claim about sound is either the owner's ear or a count
of words in published prompts.

## 2. Where it lives and how to start

| Thing | Where |
|---|---|
| Repository | `mussstarrd/cipher` on GitHub |
| Branch | `claude/suno-forge-toolkit-rmhoj7` (all work is here; never another branch, never a pull request unless the owner asks) |
| The owner's page | https://claude.ai/artifact/MJmFrji2UxV1aCb5s4JbD4 (page version 47; private to the owner) |
| Checkpoint | `docs/STATE.md` (state, next steps, how to ship) |
| Rules and the owner's taste | `CLAUDE.md` |
| Why things are as they are | `docs/DESIGN.md` |
| The owner's words and every one-off prompt | `research/12-owner-takes.md` |

```
npm test                 # 79 tests, all passing at this handoff
npm run build            # after any change in src/ or app/src/
node cli.js --sound anomaly -n 4          # four beats from the bank
node cli.js --sound triumph --dna -n 4    # the Anomaly DNA laid over another vibe
node cli.js --seed 9 --changes loop       # one beat as one loop (Instrumental on)
node -e "console.log(require('./src/domain/guard').findDrift(process.argv[1]))" "text"   # the word guard
```

First five minutes in a new session: run the tests; read the last three entries of
`research/12-owner-takes.md`; read section 4 below; then answer the owner.

A message the owner can paste to start a new project is in section 14.

## 3. The owner, and how to work with them

- A rapper and writer making their own records. Works from a **folding phone**, usually with
  Suno on one half of the screen and our page or this chat on the other (about 340 px wide).
- Writes fast, by voice or thumb, with typos. Read for meaning. A figure of speech of theirs (a
  vocoder, a talk box, a tuba) is **not** an order for that instrument.
- Wants results they can paste, in the order of Suno's form, not explanations. Keep replies
  short. Lead with the prompt. They have said plainly when we wasted their time.
- Gives verdicts in vivid one-liners ("a theme song for The Joker", "shaft bought a toddler's
  funk dJ mixing station"). Those lines are the data. Log them verbatim.
- Do not assume their gender or anyone else's.
- They sometimes bring a second opinion (their wife said the beep was "nails on a chalkboard").
  Treat it as the owner's ear.

### What they want, in their words

Bangers. "Unique, syncopated, empty meaningful space, swagger, defiance, triumph, hits, chops,
slurs." Drums that go "off beat but on beat again", "seizure twitch", "cluttered Twitchy seizure
drums and snares", "emptiness speaks volumes". A military snare that twitches. Leads made of
sounds that do not belong in a beat. Tempo 85 to 95 BPM or its double. A head nod on everything.
Full songs, not "a 40 second compilation of four, four bar riffs/loops". "Trying to make art."

Never: jazz, funk, EDM, techno, Disney or party pop, reggae, elevator music, church feel,
guitars (except as a deliberate splice), drum fills, tom lead-ins, reversed-kick lead-ins, DJ
scratches, build-ups, predictable four-bar transitions, cinematic film-theme music, voices or
gibberish leaking into an instrumental, chipmunk voices, everything sounding the same.

The full list with dates is the first section of `CLAUDE.md`.

## 4. Where things stand right now

### 4.1 Waiting for a verdict: the choir loop, light and dark sides at 90 BPM

The owner recorded a 15-second choir loop and wants two takes built on it, a light side and a
dark side, both with the "Anomaly DNA" drums, to cut together into one record in two halves.
Three earlier passes failed (soul was "boom bap soul"; a street version was not liked; a light
and dark pair came back as film themes with voices leaking in). The fourth pass is out and
**unheard**:

- The loop was re-timed from 64 to 90 BPM with its pitch kept (four bars, 10.67 seconds, the
  chord changes at the half: B major then G# minor). The owner has the file.
- Settings for both sides: Advanced Song, v6.1, **Instrumental on, no Lyrics**, Weirdness 60,
  Style influence 75, Variety Off. Exclude: `vocals, DJ scratches, drum fills, orchestra, piano, bells`

Light side, Styles:

```
syncopated hip hop, 90 BPM, the snare drags late then jumps back on the beat, bittersweet B major key, cocky and grinning, instrumental, a heart monitor beep sample as the hook, flipping between two warped versions of itself mid-hit, a phone dial tone answering it in the gaps, two odd noises trade hits across the bar, every sound short and dry with air between, short punchy 808 locked to the kick, short dry kick with its tail cut, snappy military snare with a ghost tap beside each hit, syncopated kick pattern, lots of empty space, drums on top
```

Dark side, Styles:

```
syncopated hip hop, 90 BPM, the snare drags late then jumps back on the beat, restless G# minor key, tense and hungry, instrumental, a heart monitor beep sample as the hook, flipping between two warped versions of itself mid-hit, a door buzzer answering it in the gaps, two odd noises trade hits across the bar, every sound short and dry with air between, short punchy 808 locked to the kick, short dry kick with its tail cut, snappy military snare with a ghost tap beside each hit, syncopated kick pattern, lots of empty space, drums on top
```

What to ask when they come back: did the twitch come back; did a voice come in; did Suno keep
their choir or replace it; how long each side ran. If the choir is mangled, delete the phrase
"flipping between two warped versions of itself mid-hit" and change nothing else.

### 4.2 Waiting for a verdict: the cart beep

An earlier recording of theirs: a cart's beep. It was too shrill, so three lower versions were
made (an octave down; two octaves down with a wobble; half speed). The beep is on the note
**A** (it was first misread as F#). Prompts are in `research/12-owner-takes.md` under
"A one-off around the owner's own recording" and the two entries after it. No verdict yet.

### 4.3 The length problem (the biggest open problem)

Every take on Suno v6.1 with no sung words has come back at 40 to 50 seconds, whatever was
typed. The owner wants two minutes or more. What has been tried:

| Tried | Result |
|---|---|
| Instrumental on, no Lyrics | about 50 s every time |
| Six to ten section tags with a cue each (`[Verse 1 | cue]`) | about 50 s |
| Twelve tags that each stated a bar count | about 50 s |
| Two-part verses | about 50 s |
| Removing `[Outro]` and `[End]` | about 50 s |
| The older v6 model (early December) | 1:11 to 2:43 |
| A stitched hook with real words | 0:40 to 1:07 |
| **The written-out song form** (2026-12-30, below) | **lengths never reported; a voice leaked in on the one take we heard about** |

The written-out song form is the latest attempt: a section name on its own line with one or two
short bracket lines under it, about 21 lines. Published instrumentals typed in that shape ran
longest (median 4:08 against 2:59, but only 13 songs; `research/16-length-2026-12-30.md`).

```
[Instrumental]

[Intro]
[the sample alone]

[Hook]
[the sample up front]
[full beat]

[Verse 1]
[minimal off-kilter drums]
[one unchanged drum loop]

[Hook]
[the sample up front]
[full beat]

[Verse 2]
[minimal off-kilter drums]
[one unchanged drum loop]

[Hook]
[the sample up front]
[full beat]

[Outro]
[the sample alone]

[End]
```

It needs the Instrumental switch **off**, which lets Suno's voice in. On the one report we got
(a choir sample, with the word "choir" in Styles) voices did leak in. It is built into the
generator for every Anomaly beat and every beat with the Anomaly DNA and sections.

What to do next, one step at a time, in this order:

1. **Get a length.** Ask the owner how long a take in this form ran and whether a voice came
   in, on an Anomaly beat from the page (no voice word in its Styles). Nothing else can be
   decided without that.
2. If a voice comes in on a plain Anomaly beat too: put the pad back to one loop
   (`bias.form` in `src/data/sounds.js`) and say so.
3. If it is still 50 seconds: take the words "short" and "dry" out of the Anomaly wording.
   Published instrumentals that say them come back short about three times as often, and the
   Anomaly prompt says them five times. They are also part of the sound the owner loves, so
   change only that and say what you did.
4. Then try "full-length" at the end of Styles (41 published takes say it; none were short).
5. **Extend** (in Suno, under Remix, on every plan) is Suno's own answer and always works. The
   owner declined it once and has not been walked through it. Offer to write the text for each
   Extend, section by section.
6. Still wanted and never received: a share link to one of the owner's own two-minute songs,
   so what was typed for it can be read with `node scripts/take.js <link>`.

### 4.4 Built and never rated

- The **Anomaly** vibe (30 lead noises, 16 answering noises, hundreds of pairs).
- The **Anomaly DNA** dial ("Every vibe") over Triumph, Radio and the rest.
- Page versions 45 to 47 as a whole: no ratings or notes have been left on the page since
  version 3. Read the page's `rolls`, `ratings` and `notes` collections first thing; `rolls`
  shows what the owner actually pasted and which dials they left pinned.

### 4.5 Owed "later" (the owner's word)

- A one-of-a-kind layout for the whole unfolded phone screen. Not started. Their screenshots of
  the unfolded phone are described in `research/12-owner-takes.md` (2026-12-25).

## 5. What has worked, verbatim

**The praised take** (2026-12-28: "The last one was good I liked it ... the uniqueness of the
leads and the cadences ... cluttered Twitchy seizure drums and snares and it's lovely"). v6.1,
Instrumental on, no Lyrics, Weirdness 60, Style influence 75, Variety Off, Exclude
`vocals, DJ scratches, drum fills, piano, bells, cowbell`:

```
syncopated hip hop, 92 BPM, the snare drags late then jumps back on the beat, restless D minor key, cocky and grinning, instrumental, a typewriter clatter sample as the hook, flipping between two warped versions of itself mid-hit, a phone dial tone answering it in the gaps, two odd noises trade hits across the bar, every sound short and dry with air between, short punchy 808 locked to the kick, short dry kick with its tail cut, snappy military snare with a ghost tap beside each hit, syncopated kick pattern, lots of empty space, drums on top
```

This is "the Anomaly DNA". To make another, change the two noises and nothing else. Lead noises
that fit: a typewriter clatter, a camera shutter click, a sewing machine, a stapler punch, a
ping pong rally, a film projector clatter, a big dog bark. Answering noises: a phone dial tone,
a busy signal, a door buzzer, a sonar ping, a microwave beep, morse code beeps, a crow caw.

**Also praised**

- The stitched hook (2026-12-25): the owner's own phrase chopped in one word at a time, "like a
  ransom note". "It worked beautifully three times in a row." Wording in `STITCH`,
  `src/data/shared.js`.
- The classic soul-sample beats of version 3: seven "Banger" ratings, five of them on Triumph.
- The Odd vibe on the wild model: "dope as fuck", and 50 seconds long.
- One take heard as "very hip-hop ... energetic and bouncy like Swizz Beats almost"
  (2026-12-27): busy twitching drums, hats, a short punchy 808, a written key.

## 6. What has failed, and the lesson each time

| What was written | What the owner heard | Lesson |
|---|---|---|
| "playful", "sunny", "cheerful", a whistle | "toddler dance ... smooth garbage" | Pop words are banned. Run every hand prompt through the guard |
| "bouncy", a vocoder lead, a Mixolydian mode, a 986-character labelled prompt | "shaft bought a toddler's funk dJ mixing station" | "Bounce" stays banned. Long labelled prompts sound like presets. Word counts can rule a word out, never in |
| "sparse minimal trap", bare, a long sliding sub, no key, "knock" | "gangster" twice, when they did not want it | Those are the gangster carriers: knock, hard, heavy, sliding 808, head-nod, stripped |
| "percussive hip hop where every sound is a drum" | "I don't want every sound to be a drum" | Do not invent a concept they did not ask for |
| "a quick snare buzz dropped in at random", "the kick skips a beat then doubles up", no `drum fills` in Exclude | fills and DJ scratches every four bars | We wrote the fills ourselves. Jumps, edits, stop-start, random, stutter, buzz, doubles all bring fills |
| "distorted guitar stabs" on an anthem | "very Power Ranger" | "Distorted guitar" is rock. No guitar on an anthem |
| "sample", "chopped", "record" on the Twitch vibe | "tons of vocal samples" | Those words sit next to voices in published prompts |
| A metal noise pitched up and repeated | "the highest pitch piano chord wire ever" | No high register and no metal on the water vibe |
| Low, sad and slow together | "funeral music" | Never all three |
| "mid-2000s soul sample hip hop", "tender", major key, on the choir loop | "boom bap soul" | The owner did not want soul here |
| "the sample sounds majestic and huge" / "like a warning", triumph and sinister moods, a choir, 64 BPM, Instrumental off | "a theme song for The Joker" and "the dawn of a new beginning", voices leaking in | Never say how a sample feels. Dark and triumph words over a choir are film music. Do not write "choir". Keep Instrumental on for sample one-offs |
| A pitch tracker said the beep was F# | the key was wrong (it is A) | Read the partials of single hits before naming a key |
| Five or more changes after the one praised take, eight passes in a row | nothing learned, the owner angry | After a praised take, change one thing |
| The same complaint (fills) answered eight times with new wording | never got better | A complaint that survives two wording changes is not a wording problem. Change a lever, a setting or the form |

## 7. The rules of the craft

1. **No artist or record names in a prompt.** Names appear only in research notes.
2. **Instrumental.** With the Instrumental switch on, Suno hides the Lyrics box: nothing to
   paste and no voice. With it off, Lyrics start `[Instrumental]`, end `[End]`, are bracket
   lines only, no parentheses, no bare text, and no bracket names a voice.
3. **Negatives go in Exclude, never in Styles.** "no piano" plants a piano. Exclude is six
   terms at most.
4. **No audio references from us.** We never suggest uploads, Audio Influence, Cover or MIDI.
   The owner may bring their own recording to a one-off (they have, twice); then we measure it,
   clean it, and write prompts around it. The audio never goes in the repository.
5. **Suno's dialect.** A word is judged by the company it keeps in published prompts, not by
   what it means to us. See the banned list below.
6. **Short.** Styles is a comma list of decisions, 240 to 620 characters, most important first,
   one decision per phrase, no comma inside a phrase. A cue in Lyrics is at most six words.
   Arrange by muting, never by building: no build, riser, fill, Pre-Chorus.
7. **One hook sound**, three or four elements in all, drums loudest.
8. **Nothing is proven until the owner rates it.** One change at a time. Four takes before a
   judgement where possible.

### Words the guard bans in Styles and Lyrics cues (`src/data/banned.js`)

- **Jazz:** jazz, swing, swung, sax, rhodes, lounge, smooth, neo-soul, mellow, chill, lo-fi,
  soulful, warm, laid-back, live, gospel, dusty, boom bap, underground, east coast.
- **Funk:** funk, disco, groove, strut, bounce, brass band, festive, cowbell, tuba, marching,
  horn stabs, handclaps, breakbeat, old school, west coast, crunk, talkbox, swagger.
- **EDM:** EDM, house, techno, rave, club, four on the floor, riser, build-up, drop, glitch,
  arpeggio, synth stabs, euphoric, futuristic, electronic, pumping, wobble, rage.
- **Pop:** pop, playful, cheerful, happy, sunny, bright, cute, sweet, party, uplifting, catchy,
  upbeat, glossy, polished, pluck, radio, lush, fun, snaps.
- **Reggae:** reggae, dancehall, dub, island, off-beat, afro.
- **Rock:** guitar, rock, metal, punk, country, riff, stadium, stomp, defiant, band, drum kit.
- **Transitions:** fill, roll, sweep, transition, tom, crash, scratch, DJ, vinyl, reverse,
  breakdown, pickup, lead-in.
- **Film score:** cinematic, epic, soundtrack, trailer, orchestra, ambient, ethereal, swells.
- **Singing:** rap, sing, sung, lyrics, ad-libs, spoken, baritone, tenor, falsetto.

Also kept out by rule: "trap" on the found-sound vibes; "possessed", "demonic", "unhinged"
(voice words); "waltz" and "6/8" (say "the kick circles in threes against a four-beat snare");
"choir" on a sample one-off; "warbling" (lo-fi company).

How to say what the owner means without the banned word:

| They say | We write |
|---|---|
| bounce, head nod | the timing phrase plus "syncopated kick pattern"; half-time; an 808 that moves between two notes |
| twitch, seizure, glitch | "the snare drags late then jumps back on the beat", "snappy military snare with a ghost tap beside each hit", "flipping between two warped versions of itself mid-hit" |
| empty space | "lots of empty space", "every sound short and dry with air between" |
| swagger, confidence | "cocky and grinning", "confident and unbothered" |
| dark, without a film theme | "restless minor key", "tense and hungry" (not sinister, ominous, menacing over a choir) |

## 8. Suno, as it is on the owner's phone

From their screenshots of 2026-12-25. Take settings from their screen, never from community
notes.

1. Mode menu: **Advanced Song**. Model menu top right: **v6.1** (also v6.1-wild).
2. The **Lyrics** card, with the **Instrumental** pill inside it. Pill on: Lyrics stay empty.
3. **Styles**.
4. **More Options** (shut until tapped): Vocal Gender, the Exclude box (no label), then the
   sliders **Weirdness**, **Style influence**, **Variety**.
5. **Song Title** last.

There is **no Duration control and no Max Mode** on that form. There is a row with **+ Audio**
and **+ Voice**. Suno's own pages say: a song can run to 8 minutes; Extend (under Remix) makes
a take longer; "Sample builds a track from a slice of audio"; "Record or upload audio on
Create, then use Extend with Instrumental on". We have not seen the Sample or Extend screens on
the owner's phone: ask for a screenshot before describing them.

`help.suno.com` cannot be reached from the cloud environment; `suno.com` can.

## 9. The generator in one page

- `src/data/sounds.js`: the ten vibes. Boss (slow southern knock), Triumph (soul samples),
  Dark technical, Moody 808, Odd (found noises, wild model), **Anomaly** (the praised take as a
  bank), Radio (sweet, melodic), Twitch (water and hollow booms, no samples), Slab (Houston
  sub, for a feature), Rebel (twitch drums under a fuzz guitar strand).
- `src/data/shared.js`: shared pools and the levers. `DNA` and `ANSWERS` are the Anomaly DNA.
  `STRUCTURES` holds the Lyrics forms; `full-song` is the written-out one. `STITCH` is the
  stitched hook.
- Levers on every beat: **space** (full, sparse, bare), **rhythm** (straight, twitchy, waltz),
  **form** (one loop, sections, beat switch), **splice** (one strand from outside hip hop),
  **dna** (only when asked), anthem, model.
- `src/domain/roll.js` picks, `render.js` writes the fields, `qa.js` checks every block,
  `guard.js` finds banned words, `learn.js` turns ratings into weights.
- An entry is `{ id, text }`. Ids are permanent (ratings are stored against them). A text is one
  decision, no comma, guard-clean.
- When the owner's ear finds a problem: turn it into a banned word, an `avoidWith` rule or a
  vocabulary change, **and add a test**.

The long list of per-vibe rules is the "Editing vocabulary" section of `CLAUDE.md`. Read it
before touching a pool.

## 10. The page, and how to update it

- Source `app/src/page.html`; `npm run build` writes `app/artifact.html` (the one that goes
  live) and `app/index.html` (opens from disk).
- Layout: a **Vibe** drop-down at the top, then three views: **This beat** (a numbered list in
  the order of Suno's form), **Dials**, **Made** (verdicts and notes). Two buttons at the
  bottom; only the one to tap next is orange.
- To update the live page (claude-artifacts tools): `get_artifact` with slug
  `a471b0ed-3ddc-4b8d-9f9a-e113a6b4319b` for the live version id, `list_files`, then
  `publish_files` with that slug, the id as `base_version`, and
  `files: [{ as: 'index.html', path: '/home/user/Cipher/app/artifact.html' }]`. The database
  declaration carries over. Tell the owner the page was "updated", not "published".
- The page stores three collections: `rolls` (every copied beat, whole), `ratings`, `notes`.
  Read them with `db_list` / `db_query`. `.claude/skills/suno-tune/SKILL.md` says what to do
  with them. If the owner's viewer keeps nothing, they can paste the text from **Copy
  everything for Claude** (in More) and `node cli.js report <file>` reads it.
- Check the page with Playwright at 340 px wide before going live: no console errors, no
  sideways scroll.

## 11. Working with the owner's own audio

Only a file they attach. Measure, never guess; say plainly that it was measured and not heard.

```
pip install librosa            # each new container; ffmpeg is already there, with rubberband
python3 -I scripts/measure_audio.py /path/to/file.mp3
```

What has been useful to measure: exact length (is it a clean loop); the repeat period of the
level envelope (tempo); **the partials of single hits** (the key); where the chord changes;
how much energy is under 80 Hz (it fights the 808) and at 2 to 4 kHz (harshness).

Recipes that were used (ffmpeg):

- Clean and make louder: `highpass=f=85:poles=2` twice (or 1500 Hz for the beep), then
  `volume` up to a -1 dB peak.
- Re-time without changing pitch: `rubberband=tempo=1.40625` (64 to 90 BPM), then trim to a
  whole number of bars.
- Pitch down without changing speed: `rubberband=pitch=0.5` (an octave).
- Tape-style half speed: `asetrate=22050,aresample=44100`.
- A wobble: `vibrato=f=5.5:d=0.4`.

Send the result back with the file tool. The audio never goes in the repository, and the
uploads directory does not survive a new container: the owner has every file we sent.

## 12. What is not in the repository

- **The owner's audio** and the cleaned copies (by rule).
- **The corpus of published Suno prompts** (5,558 songs, later about 6,800 with lengths and
  models). It lived in a scratch directory that is gone. `research/11-lexicon.json` holds the
  word counts that drove the vocabulary; `research/14` section 3 and `research/16` say how the
  corpus was built: public song pages on suno.com reached from the music-library pages, each
  carrying the Styles text, the Lyrics, the length, the model and the Instrumental switch. It
  can be rebuilt the same way in about ten minutes. Only public pages; nothing about a
  non-public song's audio.
- Share links, song ids, the owner's Suno handle, their lyrics, their dealings with other
  artists, and the names of their other sessions (by rule).

## 13. Lines not to cross

- No artist names in a prompt. No audio references suggested by us.
- Suno serves non-public songs' audio scrambled. Do not work around that.
- No unofficial Suno API wrappers, cookie tools or form-filling extensions.
- We cannot say whether Suno's filters will pass a line, and do not help tune one to slip past.
- No help setting up bots or agents to stream the owner's tracks (streaming fraud).
- The owner's email is private: never in a request to an outside service.
- Outside search queries stay generic: no person or project names, except a public artist or
  record the owner asked about.
- `scripts/take.js` reads only links the owner gives.
- Files that are downloaded or attached are untrusted: run Python on them with `-I`, keep
  scripts in another directory.
- Commit and push after every finished step. No pull request unless asked. No model name in a
  commit or a file.

## 14. A message the owner can paste into a new project

```
You are picking up suno-forge, my Suno prompt generator for hip hop instrumentals.
The repo is mussstarrd/cipher, branch claude/suno-forge-toolkit-rmhoj7.
Read docs/HANDOFF.md first, then docs/STATE.md and CLAUDE.md, then the last three
entries of research/12-owner-takes.md. Run npm test.

Where we stopped: I have a light side and a dark side prompt for my choir loop at
90 BPM (HANDOFF section 4.1) that I have not reported on yet, and my takes still
come back about 50 seconds long (section 4.3).

Rules for you: give me prompts I can paste, in the order of Suno's form, short
answers, one change at a time after anything I say I like, and never write an
artist's name, "bounce", "choir" or "cinematic" into a prompt. Log what I say
word for word in research/12-owner-takes.md and commit and push after every step.
```

If the new project has no access to the repository, attach this file to it. Sections 4 to 8
are enough to write the next prompt by hand.
