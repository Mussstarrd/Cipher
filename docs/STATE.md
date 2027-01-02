# Where things stand

**Handing over?** `docs/HANDOFF.md` (2026-12-31) is the whole project in one file: the owner, the open threads with their prompts verbatim, what worked, what failed, the rules, the tools, and a message to start a new project with. Read it before this file.

The checkpoint. A new session reads this first, then `CLAUDE.md`. Whoever changes the project
updates this file in the same commit, so the last commit on the branch is always a place to pick
up from.

**Last updated:** 2027-01-02 (the western one-off rebuilt from scratch, unheard; a second session's log merged). Before that, 2026-12-31 (`docs/HANDOFF.md` written for a new project; the choir one-off's fourth pass, a light and a dark side at 90 BPM, is out and unheard). Before that, 2026-12-30 (the written-out song form on every Anomaly DNA roll; research/16). Before that, 2026-12-29 (a one-off around the owner's own recording, no code changed) and 2026-12-28: The ninth hand-written pass for the owner's come-out track was
praised ("The last one was good I liked it"), and the owner asked for "a big Bank so we can create a
bunch of these" and for its DNA in the soul-chop and radio pads. Built the same day: **Anomaly**,
the tenth pad (that prompt with its two noises changed on every roll), and the **Anomaly DNA**
lever (`dna: true`, a dial on the page, `--dna`), which lays the answer noise and that take's drums
over any pad. Page version 46. Before that, the same day: eight failed passes and a three-agent
brainstorm (`research/15-brainstorm-2026-12-28.md`). Earlier: the Vibe drop-down (page version
45), the page rebuilt against Suno's phone form, the stitched hook, Rebel.

## Pick up in five minutes

1. Branch `claude/suno-forge-toolkit-rmhoj7`. Never another branch, never a pull request unless the
   owner asks for one.
2. `npm test` (79 tests, all passing at this checkpoint) and `node scripts/build.js --check`.
3. Read what the owner has done since: the page's three collections with the `ArtifactData` tool
   (`notes`, `rolls`, `ratings` on the published page, see `CLAUDE.md`). `rolls` is the record of
   what was actually typed into Suno; it explained the last complaint in one read.
4. Read the last two entries of `research/12-owner-takes.md`: the owner's latest words, verbatim,
   and what was changed for them.
5. Then the "Next" list below.

## The state of the thing

- **Generator**: version 4. Ten sounds (Slab added 2026-12-20, for the owner's feature; Rebel added 2026-12-24; Anomaly added 2026-12-28, from the one praised hand prompt); levers `density` (full, sparse, bare), `rhythm`
  (straight about 15%, twitchy, waltz), `form` (one loop about a quarter since 2026-12-25, sections, beat switch),
  `splice` (a strand from outside hip hop), `dna` (the Anomaly DNA over any pad, only when asked), anthem, model. One seed is the same Styles in loop and
  sections form.
- **Page**: the published page is at the same build as the branch head (page version 47). A
  **Vibe** drop-down first (the sound; choosing one rolls a beat of it), then three views. **This beat**: one numbered list in the order of Suno's phone form (model and the
  Instrumental pill, Lyrics, Styles, Exclude in More Options, the sliders, Song Title last). **Dials**:
  Space, Rhythm, Changes, Anomaly DNA, Stitched hook, Splice, Anthem, model, sampled voices.
  **Made**. A bar with two buttons, New beat and Copy; only the one to tap next is orange. Every copied beat
  logs itself to `rolls`; verdicts go to `ratings`, free-text notes to `notes`.
- **Evidence so far**: eleven ratings, all from version 3 (seven Bangers: five Triumph, one Dark,
  one Radio). Three version 4 beats logged (all Twitch, all one loop; the last two asked for as
  bare), none rated, no notes. One audio file from the owner, measured: see the last entry of
  `research/12-owner-takes.md`. Nothing has been heard by us; `scripts/measure_audio.py` measures.

## What the owner said last (2026-12-19) and what was done

| Their words | Cause found | Change |
|---|---|---|
| "After I copy the exclude section I have to scroll all the way back up to see what my sliders should be" | The page listed the sliders at the top; Suno has them under Exclude | Sliders are the last step, and the copy button reads them after the last copy |
| "the guitar builds are very Power Ranger" | The logged beat was an anthem with "distorted guitar stabs"; "distorted guitar" is a rock phrase in 47 of 51 hip hop texts | Guitar strands reworded (raw electric stabs, muted stabs, sampled chops); no guitar or punk splice on an anthem |
| "Everything is Uber quantized now where's my syncopation" | **Not found.** The logged beat did state its timing | Straight drums 40% to about 15%; the timing phrase moved to straight after the BPM |
| "Emptiness speaks volumes sometimes" | Anthem was on (always full) and hidden in the More sheet | Anthem is a dial on the main screen and was reset to "Now and then" |

## Next, in order

0000000000000. **The written-out song form is out and unheard** (2026-12-30, page version 47). The owner asked
   for a Lyrics prompt that makes "an entire song" (lead-up, hook, looping verse, hook, verse).
   `research/16-length-2026-12-30.md` has what published wordless takes say about length. Every
   Anomaly beat, and every beat with the Anomaly DNA and sections, now has the `full-song`
   structure: 21 lines, a tag with one or two cue lines under it. The squeak one-off got the same
   form by hand (last entry of `research/12`). When the owner reports lengths:
   - **Long (over 1:30):** put the same structure on the other nine pads (give it a second
     variant first so every song is not the same order), one pad group at a time.
   - **Still about 50 seconds:** change one thing: take "short" and "dry" out of the Anomaly
     wording (`DNA.air`, the kick and bass leans), keep the Lyrics. Then "full-length" at the end
     of Styles. Then Extend with the sections pasted one at a time.
   - **A voice came in** (the switch is off now): go back to one loop on Anomaly and say so.
   Also out the same day: three lower versions of the owner's squeak sample (an octave down, two
   octaves down with a wobble, tape-style half speed) and a correction: the beep is on A, not F#,
   so that one-off's Styles now say A minor (last entry of `research/12`).
   And a second recording of the owner's, a 15-second choir loop (64 or 128 BPM, B major to G#
   minor, a pulse of about 64 a minute in it): measured, a louder copy with the sub filtered out
   sent back, and a one-off prompt in the written-out song form (last entry of `research/12`).
   The choir one-off then got a second pass on the owner's word ("gangster not boom bap soul"):
   built from the gangster carriers of `research/15` on purpose, no key written.
   Neither choir version was liked (no reason given). Third pass: a light side and a dark side,
   both the praised Anomaly take word for word around the choir loop, three phrases apart, for the
   owner to cut together.
   Those came back with voices leaking in and as film themes ("a theme song for The Joker", "the
   dawn of a new beginning"). Fourth pass: the praised take word for word, Instrumental on, the
   loop re-timed to 90 BPM, no voice word and no dark or triumph word. **First evidence on the
   written-out form: a voice came in** (on a choir one-off with the word "choir" in Styles, not
   on an Anomaly pad beat; lengths not given). If a pad beat brings a voice too, put the pad
   back to one loop.
   2027-01-01 and 02 (a second session, merged): a take on the choir loop ran **1:26**, the
   longest wordless v6.1 take on record; then a western one-off with a sung hook, four passes
   (`research/12`): the old man's voice and the three-count timing were praised, the take was
   "a sons of Anarchy loop". Fifth pass, from scratch on the owner's word: the old recording on
   the hook only, the praised Anomaly take with a car horn and a firework bang in the verses.
   Out and unheard. **Fetch and merge before working: two sessions push to this branch.**
   Lengths and verdicts on the beep one-off and on Anomaly pad beats are still wanted.

000000000000. **A one-off around the owner's own sample is out** (2026-12-29): a 9-second
   recording of a cart's squeaking beep, measured (102 BPM as eighth notes, two pitches a half
   step apart near F#7, heavy rumble), a cleaned four-bar copy sent back, and Styles that are the
   praised Anomaly take with the sample as the lead. Last entry of `research/12-owner-takes.md`.
   Not known: what Suno's Sample and Extend screens look like on the owner's phone; ask for a
   screenshot if they get stuck. No generator change.

00000000000. **The bank is built and unheard** (2026-12-28). Wait for the owner's words on Anomaly
   beats and on the DNA over Triumph or Radio; read `rolls` first to see what was actually copied
   (their dials were last pinned to bare, waltz and beat switch; the page now warns under the Vibe
   box when Anomaly is pinned away from the praised take). Then, **one change at a time**:
   - Praise for most Anomaly beats: nothing changes. Look at which leads, answers and drum
     neighbours were on the praised ones before leaning anything.
   - A complaint about one noise: an `avoidWith`, a `not`, or the entry goes. A new entry gets a new id.
   - "All the same": widen one lean in `DNA.bias` (the timing first), not three.
   - The DNA on a soul or radio pad is wrong: it is a guess; ask what was wrong before rewording.
     The tempo phrases of those pads ("slow heavy knock") carry words `research/15` lists as
     gangster carriers; that is the first suspect.
   - Length: every take of this form has run about 50 seconds. Suno's own answer is Extend (under
     Remix). When the owner has a take they want long, write the Extend text for it.
   - Candidates held back on purpose: the hook's register and the snare tuning on Anomaly (the
     owner's standing taste, absent from the praised take); a `dnaShare` above zero on Triumph or
     Radio; the sliding sub as an Extend part.

0000000000. **Length is not understood, and section tags have failed four times** (2026-12-27). On
   the come-out one-off: twelve tags with bar counts, then the same without `[Outro]` and `[End]`,
   both 50 seconds, the second "still full of fillers and DJ scratches on the fourth beat ...
   transitioning every four bars ... too hardcore". The owner has two-minute songs on the same
   model; which ones is not known (asked: are they the ones with hook words in them? The page's
   log shows eleven stitched hooks since 2026-12-25). Given now: the fifth pass, Instrumental on
   with no Lyrics, bare, "sparse minimal trap", a sliding 808 that bends down as it dies (the
   owner's ask, in no pool yet), `drum fills` back in Exclude, `cowbell` added, Weirdness 45.
   Wait for: its length, whether the fillers are gone, whether the sliding sub is what they meant.
   If the sub is liked, add it to `BASS` with a new id. If length is still 50 seconds with the
   switch on, the only levers left are Extend and words; say so plainly and stop sending prompts
   at it. A hand-written Styles goes through `findDrift` before the owner sees it.
   **Fifth pass heard** (same day): "Sub bass came but it's like a gangster track, not a" (three
   producers of stripped club hip hop around 2000 to 2005, named in `research/12-owner-takes.md`).
   Sixth pass given: same form, scene "percussive hip hop where every sound is a drum", a
   bone-dry clap, the syncopated-kick nod, "mischievous and quick", dry punchy mix; "trap",
   "knock" and "heavy low end" are out. Length and fillers with the switch on were not said;
   asked. If this target lands on a few takes it is a candidate tenth pad; do not build it on one.
   **2026-12-28:** the owner sent the full verse (24 lines: sixteen on one rhyme chain, then an
   eight-line turn about a blast and an empty room) and nothing else. No new prompt was sent.
   The sixth pass is still unheard-of here; the open questions are its sound, its length and
   whether the fillers went. Offered: the verse's second movement as an Extend of the right take
   with the drums out (sub and dead air). The verse is 63 to 73 seconds at 92 BPM, so a 50-second
   take cannot hold it.
   **Sixth pass heard (2026-12-28): "Still gangster and still 50 seconds".** Length is closed as
   a prompt problem: six prompts, both forms, 50 seconds each. Suno's own pages say a short take
   is made longer with Extend, under Remix (research/13, addendum). Do not send another prompt
   aimed at length. Seventh pass given: sparse instead of bare, the drums busy again (the Radio
   Banger's drum engine), the sliding sub as one hit and a short 808 as the bass. If it is
   gangster again, change the key or the tempo, one at a time, not the adjectives. When a take
   has the right feel: write two Extend passes for it (more of the bounce; then drums out, sub
   and air, for the verse's turn). Still wanted: a share link to one of the owner's two-minute
   songs.
   **Then (2026-12-28) the owner stopped the seventh pass at its first words** ("I don't want
   every sound to be a drum ... start from scratch ... pull in a second or even a third resource
   that you guys can brainstorm how to structure this"). New ask: a talk-box lead bent in a new
   way, with the standing list (twitchy, bounce, crisp, empty space that is also filling, no
   fillers). Three agents were briefed from the scratchpad file `brief/context.md` (producer,
   corpus, forensic review); the eighth pass is to be written from what they return and logged in
   `research/12-owner-takes.md`. If a session ends before that, re-run the three angles: the brief
   is short and the facts are all in the last entries of that log.
   **The brainstorm is in and the eighth pass is given** (2026-12-28): see
   `research/15-brainstorm-2026-12-28.md` (what carries "gangster" and fills in published
   prompts, what the log says separates praise from trash, where the three disagreed) and the
   last entry of `research/12-owner-takes.md` (the prompt). It is the labelled long form, lead
   first, D Mixolydian, a vocoder lead, "bouncy" lifted from the guard for this prompt only, no
   sliding sub, no fill word in Exclude. Asked of the owner: two Creates, four takes, three yes/no
   answers each. Act only on three of four. First moves by verdict: gangster again -> nothing
   left to delete but the key, so change the mode to a plain major key; fillers -> cut the
   "every third bar" clause, then try Style influence 90; the vocoder sings gibberish -> put
   `vocals` in Exclude and drop "a mouth shaping it into open vowels"; funk -> drop "bouncy".
   The generator is unchanged; research/15 ends with the candidates for it.
   **Eighth pass heard (2026-12-28): the worst yet**, "shaft bought a toddler's funk dJ mixing
   station ... no emptiness ... no syncopation disregard vocoded all together you took it way too
   literally". "Bouncy" (lifted from the guard on corpus counts), "vocoder" and a Mixolydian mode
   came back as toddler funk: bouncy stays banned, and corpus company is not proof. The vocoder
   was a figure of speech for groundbreaking: an out-of-place sound made to fit by glitch and
   syncopation, which is the Odd pad. Ninth pass given: the third pass's Styles (the only praised
   one) with a typewriter and a dial tone trading hits as the lead, and the fill-record phrases
   out (kick-skips, the random buzz, head-nod, "hard"), Instrumental on. **From here: change one
   thing a pass from whatever take the owner praises, and nothing else.** If the ninth is wrong
   too, stop hand-writing for this track and give the owner three Odd or Twitch rolls from the
   generator, which is what their ear has already shaped.
   **The page's log was read 2026-12-27**: 37 rolls, no new ratings or notes. The owner's last
   seven beats were all beat switch, bare, waltz; they also typed stage directions into the
   Stitched hook box. Nothing was changed for either.

000000000. **The page was rebuilt; the owner has not used it yet** (2026-12-25). They called the old
   one "pretty trash ... not intuitive and I'm skipping all over the place" and sent screenshots of
   it, of Suno's phone form, and of the two side by side on their folding phone (all read in
   `research/12-owner-takes.md`). Their first word on it (2026-12-26): "There should be like a
   drop-down for me to select the main Vibe or DNA ... I'm not even sure what genre is picking out
   the gate or if it's randomized". Done: the drop-down is the first thing on the page. Wait for
   their word on that before touching it again.
   **Owed, "later" in the owner's words:** a layout for the whole unfolded screen, "something one of
   a kind and absolutely beautiful specifically created for this wonderful screen". That screen is
   near square, about 690 CSS px wide; the page today is one 640 px column on it. Do not start it
   until the split-screen flow is confirmed.

00000000. **The stitched hook: verses and length are unproven** (2026-12-25). The hook itself worked by
   hand three times. Those takes were "just 4 loops of the hook ... 50 second tracks" with no
   verses, and some had a build-up of the last word hammered. Built in with three changes: every
   verse is two eight-bar tags, "punched in" became "placed by hand", and one phrase says the words
   lurch off the beat and snap back. **Suno's phone form has no Duration
   control** (the owner's screenshots, same day), so length is set by what is in the Lyrics box and
   nothing else. If takes are still about a minute, the levers left are Suno's own Extend from the
   last hook, or words: more tags did not do it by hand. If the build-up survives, take out the lurch phrase first (it is the
   newest), then the parentheses. The page also reset Changes and Space to Any once (dialsV 3).

0000000. **The page's dials were stuck** (2026-12-25). All eight logged beats asked for One loop, and all
   but one for Bare, with Splice on and Vocal chops off: the owner's dials, kept by the browser. That
   is where "50 second tracks ... a sample pack" came from. The owner was told to set Changes to
   Sections (or Any) and Space to Any. Read `rolls` first next time: what was asked is in `asked`.
   A stitched-vocal hook (a sentence made of chopped words, for hard New York beats) was tried by
   hand the same day; if it works on four takes, build it with a box for the hook words.

000000. **Rebel needs four takes and the owner's ear** (2026-12-24). Nothing on it is proven. What to
   listen for, and the lever for each: the guitar too faint (write the splice second in the field,
   straight after the scene); a rock band with live drums (drop `pop-punk-line` and `pop-punk-stabs`
   first, they are the only strands that name a genre); the leads all alike (cut the three
   synth leads to one); not hip hop enough underneath (lower `spliceShare`). The owner also asked
   for a pop singer on the hook "sometimes": told how to do it by hand; a page switch with a box
   for the hook words was offered and waits on their answer.

00000. **Written keys** (2026-12-22). The owner on a hand-written take with no key: "it's like we go to
   that exact key every time". The take they love has a mode written ("A Mixolydian"); our pads write
   a tonic and "minor key" or nothing. Worth one test on a pad: a mode in place of the key colour.

0000. **A Banger from a prompt that is not ours** (2026-12-21, last entry of
   `research/12-owner-takes.md`). 993 characters, labelled `lead:`/`bass:`/`drums:` paragraphs, a
   mode for a key, damped drums described physically, "the snare fixed on 3", and several words the
   guard bans ("boom bap", "dusty", "warm", "riff"). Ask where it came from and what the sliders
   were. A remix of it with the owner's hook is "my absolute favorite so far" (2026-12-21). Then, if the owner wants it: a pad built on that prompt's shape, with those words allowed
   on that pad only, tested on four takes against the short form. Do not loosen the guard
   everywhere on one take.

000. **Slab may read as serious** (2026-12-21). A hand-written beat in Slab's words came back "sad and
   angry and serious" and "nowhere near empty"; the owner wants "a club" banger. If Slab's own
   takes get the same verdict: drop the written key or add a major one, add a zone near 98 BPM, and
   take "slow" out of the tempo lines. See the last entry of `research/12-owner-takes.md`.

00. **Slab needs four takes and the owner's ear** (new 2026-12-20, nothing rated). The questions,
   in order: is the sub there and deep; does it lean the way the owner means by that swing; is the
   count of three the "third beat" or is it the sub on the three (`sub-one-three`) or neither. One
   wrong answer is one change (rule 8), starting with the lever, not the words.

0. **Ask which beat the verse is on** (asked in chat 2026-12-19, not yet answered). If it is one of
   the logged beats, that beat is a Banger by the strongest evidence there is, and its levers
   (Twitch, bare, one loop, regular model) are the lead. The measured verse has the bass leave for a
   whole bar on a regular cycle: if the owner says that is the space they mean, write it as a cue or
   a signature and test it on four takes.

1. **Wait for the owner's ear.** The open test is the same beat as one loop and with sections (the
   button on the beat). It answers two questions at once: do the fills go away with Instrumental on,
   and is the switch what flattened the syncopation.
2. If "quantized" comes back on beats with sections too: it is not the switch. Compare the logged
   beats by lever before touching a word (rule 8 in `CLAUDE.md`). Candidates never tested: Style
   Influence 75 against 50; the regular model against the wild one on one seed; an anthem's missing
   second rhythm phrase.
3. If a guitar splice still comes back as rock with the new wording: the "Went rock" reason blames
   the splice alone. Two rock verdicts on the same strand and it goes.
4. If the fills are gone on one-loop beats: raise the loop share and say so in `docs/DESIGN.md`. If
   they are not: stop writing words at them and tell the owner about Suno's own Replace Section and
   crop.

## Waiting on the owner

- On the hand-written one-off (2026-12-20): whether the drums twitched, whether the empty verses
  stayed empty, and whether "still soulful" was praise or a complaint.

- Which view they open the page in. If the page says "Kept on this phone", nothing reaches the
  store and they need More, then Copy everything for Claude.
- Whether to connect Suno's official connector (set up at suno.com/mcp; untested by us).
- Whether `scripts/take.js` may keep being used on share links. It is untouched until they say.
- Whether the high plucked sound of 2026-12-19 was on Odd as well as Twitch.
- Whether the test link in the prompt view opens Suno with Styles filled in.

## Lines not to cross

- No artist names in a prompt; no audio references of any kind (rules 1 and 4).
- Suno serves the audio of non-public songs scrambled. Do not work around that. Audio only from a
  file the owner attaches or a song they set Public.
- No unofficial Suno API wrappers, cookie tools or form-filling extensions.
- Share links, song ids and the owner's Suno handle stay out of the repo and out of chat.
- Search queries sent outside stay generic: no person or project names. The one exception so far:
  a public artist the owner asked to have looked up (2026-12-20), by stage name only.
- The owner's dealings with other artists (fees, offers, messages) stay out of the repo.

## How to ship a change

```
npm test && npm run build          # both must be clean
git add -A && git commit           # say what the owner said and what changed
git push -u origin claude/suno-forge-toolkit-rmhoj7
```

Then update the page: send `app/artifact.html` as `index.html` to the artifact in `CLAUDE.md` with
`publish_files` (the claude-artifacts tools: `get_artifact` for the live version id, `list_files`,
then `publish_files` with the slug and that id as `base_version`). The stored `db` declaration carries
over. Then update the table and the "Next" list above, and add a line to the log below.

Commit and push after every finished step, not at the end of the work: a session can stop without
warning, and whatever is only in the working tree is lost with the container.

## Checkpoint log

| Date | Commit subject | Page |
|---|---|---|
| 2026-12-19 | Version 4: levers for what never varied, a splice, and a page built around the owner's flow | 36 |
| 2026-12-19 | research/14 in its final form; the gospel splice becomes a choir shout | 37 |
| 2026-12-19 | First feedback on version 4: sliders last, Anthem on the main screen, guitars reworded, drums off the grid | 38 |
| 2026-12-19 | A checkpoint file and the rule to keep it | 38 |
| 2026-12-19 | The first audio: a finished verse, measured | 38 |
| 2026-12-20 | Slab: a pad for the owner's feature (deep sub hits, a late lean, a count of three) | 39 |
| 2026-12-20 | A one-off by hand for the owner's sung hook, logged in research/12 (no generator change) | 39 |
| 2026-12-21 | A Banger from a prompt that is not ours, logged with what it breaks (no generator change) | 39 |
| 2026-12-21 | The remix pass on that Banger logged; three names added to the names list | 40 |
| 2026-12-22 to 23 | Hand-written prompts for two of the owner's songs, each pass logged (no generator change) | 40 |
| 2026-12-24 | Rebel: the ninth sound, a guitar or old-soul strand over twitchy hip hop drums; 76 tests | 41 |
| 2026-12-25 | Loop is one roll in four; Rebel rolls sections, loses its funk-leaning strands and its sample hooks, gains a hum, a whistle and a grunt | 42 |
| 2026-12-25 | The stitched hook: the owner's phrase chopped in one word at a time, a box on the page; Changes and Space reset to Any once; 77 tests | 43 |
| 2026-12-25 | The page rebuilt against Suno's phone form: three views, the form's order, title pasted last, one lit button; Duration and Max Mode taken out of the Suno facts | 44 |
| 2026-12-26 | A Vibe drop-down at the top of the page; every beat says whether it was a random pick or the chosen vibe; a one-off "get up" prompt logged | 45 |
| 2026-12-27 to 28 | Nine hand-written passes for the come-out track, each logged; a three-agent brainstorm (research/15); the ninth praised (no generator change) | 45 |
| 2026-12-28 | Anomaly: the tenth sound, the praised prompt as a bank of leads and answers; the Anomaly DNA as a lever over any pad, with a dial; 79 tests | 46 |
