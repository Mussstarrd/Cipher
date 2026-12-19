# Version 4 round: five reports (2026-12-19)

On 2026-12-19 five research agents in one session were each given one question about suno-forge:
what went wrong in the first 19 days, why takes come back with fills and scratches, what company
the owner's new words keep in published prompts, how usable the page is on a phone, and how much of
the Suno workflow can be automated. This file consolidates the five reports and records what
version 4 did with them. Nothing was rendered or heard by us, and none of it is rated by the owner.

Grades: **official** (Suno or Anthropic says so), **measured here** (counted from our own files,
page or corpus; text only), **community** (published advice or someone else's small test),
**guess** (a reviewer's inference). "(summary)" marks a source seen only as a search-engine summary
because its host was blocked; treat those quotes as approximate.

## 1. The critique: what never varied

An independent review of the repo at commit 4303c55, the 11 documents in the page's `ratings`
collection and fresh `node cli.js` output for all seven pads. Counts are measured here; causes are
guesses. The reviewer heard nothing either.

**The main finding.** The fills complaint (fills, lead-ins, transitions, scratches at phrase ends)
was raised eight times in nineteen days, on six dates from 2026-12-01 to 2026-12-19, plus at least
twice in the earlier generators. It was answered with seven wording changes and has never once been
reported as better. It was written about takes with one section tag and with three (both on
2026-12-08) and with six (2026-12-15), and on v6 and v6.1. In that time the project varied the
section count (1, 3, 6, 8, 10 tags), the pad, the drum words, the model and several hundred lines
of vocabulary. The complaint moved with none of them, so the cause is most likely in what never
varied:

1. The Instrumental switch is Off on every take but one, with empty song-form sections in Lyrics.
2. Exclude Styles names the unwanted things (`drum fills, snare rolls, toms, DJ scratches`, plus
   `guitar`, `banjo`, `piano`, `bells`) on every prompt ever generated.
3. About a third of every Styles field is rhythm prose that research/07 says Suno cannot read as
   timing, full of event words ("then", "stutters", "skips", "bursts", "left empty", "silence").
4. Style Influence sits at 68 to 82 on every take.
5. The genre: trap and hip hop drums are programmed with phrase-end fills, and no source shows a
   way to remove them.

None of the five has been tested. Each was flagged as worth testing somewhere in the project's own
notes; the short-Exclude test had been sitting in research/07 for 26 days.

**The ledger** (from research/12, the rating notes and DESIGN.md's dated quotes; measured here).

| Complaint | Raised | Answered with | Confirmed fixed |
|---|---|---|---|
| Fills, lead-ins, transitions, scratches | 8 | 7 vocabulary changes | Never |
| Sameness, "I want unique" | 6 | voices, feelings, tonics, registers, Odd, Twitch | Once, partly: Odd on wild (2026-12-16), with vocabulary and model changed together |
| Unwanted voices | 3, all after the move to v6.1 on 2026-12-14 | voice nouns out, "instrumental" in every tag | No |
| Too dark | 2 (3 with "funeral music") | `grim` tags; phonk, sewer, heavy off Twitch | No |
| Register | 2, in opposite directions | weighted high (2026-12-09), then high off on Twitch | No; the second is plausibly caused by the first fix |
| Takes too short | 2 | six to eight tags; ten on Odd | No |
| No head nod | 1 | a nod phrase on every roll | No; the failing prompt was hand-written |
| Keys and bells on Odd | 1 | Odd rebuilt on found sounds | Yes, by implication |

**Today's prompts** (400 rolls a pad, measured here): Styles 544 to 600 characters and 17.0 to 18.7
phrases; 6.7 to 6.8 section tags (Odd 8.4); 17 or 18 Exclude terms. A steady-loop assertion is on
72 to 96% of rolls, a silence word on 56 to 79%, "then" on 25 to 57%, "hard" on 75 to 94%, a minor
key on 82 to 100% of the keyed pads, and 62% of titles carry a dark word ("Dead Warning"). Both
sliders were drawn at random on every roll. The reviewer also lists contradictions inside single
prompts ("drums locked in one steady loop" with "unquantized drums a little off the grid") and
notes that the variety sits where research/07 says Suno is not listening (tonic, exact BPM, beat
positions).

**The rating loop is not running.** 11 ratings in 19 days: 7 Banger, 2 OK, 2 Trash, the last dated
2026-12-16, none for Odd or Twitch (the two pads rebuilt five times since). Eleven votes over about
24 slots is noise. The real loop was: the owner sends a paragraph, several things are rewritten the
same day, a rule goes into CLAUDE.md and a test locks the guess in. "`npm test` passing has been
standing in for evidence." Rule 8 (one change at a time, four or more takes) was not followed once;
nothing was ever reverted; no two prompts differing in one thing were ever compared; and each log
entry's "read against the prompts" paragraph is a story told after the fact, because with 18
phrases in a field one can always be read as the culprit.

**Where the Bangers came from.** Six of the seven are from the first eight days and the simplest
form of v3: one to four section tags, no head-nod line, no register, no snare tuning, no
per-section "instrumental", on v6. Five are Triumph. The shortest prompt the generator ever made
(376 characters, 14 phrases, one tag) was a Banger on 2026-12-01. Everything added since 2026-12-08
has one Banger to show for it (Radio, 2026-12-15). Nobody has re-run a stored Banger on v6.1.

**The five experiments it proposed.** Control: the stored Radio Banger of 2026-12-15, pasted as the
store holds it, on v6.1 with fixed sliders. One change each, four takes an arm, a code in the title:

1. Instrumental switch On (no Lyrics box).
2. Exclude without the six transition terms.
3. Styles without the rhythm prose (genre, tempo, key, mood, hook and drum sounds only).
4. One section tag instead of eight.
5. The same block on v6.1-wild.

Only a clean split counts (4 of 4 against 0 or 1 of 4). Cost: twelve presses of Create, 24 takes,
about half an hour. If none moves the fills, stop looking for a wording and say so to the owner.
It also proposed freezing the vocabulary until then, and a far simpler generator: 8 to 12 phrases,
250 to 350 characters, starting from the stored Bangers, with the learner and the rule tags gone.

## 2. Transitions, Exclude and cues

**No published test of this problem exists.** The reviewer found no measured report, on any model,
of fills, risers or scratches at phrase or section boundaries in an instrumental, no test of
excluding them, no mention of a four-bar cycle, and no comparison of the switch on against off with
tags in Lyrics. Reddit, Discord, YouTube and help.suno.com were blocked. What follows is Suno's
claims, small tests on neighbouring questions, repeated advice and one count of our own.

**Suspects, with the evidence for each.**

| Suspect | Evidence | Grade |
|---|---|---|
| The Lyrics plan: every tag names a change ("the 808 muted", "the 808 back") | v6.1 was retrained to act on bracket text "in a specific moment" [a]. Advice: event tags make events, `[record scratch]` is the hip hop transition marker [b]; the model fills what is left open and stages a return after a pull-back [c] (research/07 5.2, 5.3). Suno's own library copy describes a turn as thin-then-return [d]. Against it: one-tag takes had four-bar transitions too, so tags are not the whole cause | official + community + guess |
| The Instrumental switch Off | Standard recipe is switch On, Lyrics empty; with it off `[Instrumental]` "reduces vocals but doesn't eliminate them reliably" [e]. Our one A/B was one take on v6, judged for length only | community |
| Words in Styles that keep scratch and transition company | The count below. Also our own edits: "skips and repeats like a stuck disc", "retriggered", "chopped into short stabs". A steady-loop phrase is a negation of change in positive dress | measured here + guess |
| The 17 or 18 term Exclude | Three to six times longer than any advice; no published list names fills, rolls, risers or scratches (research/11) and nobody has tested event words there | community |
| Sliders | High Style Influence makes vocabulary mistakes worse; Weirdness above about 60 brings tempo shifts and structure drift (research/07 section 9). "Sliders do not fix arrangement" [f] | community |
| The genre prior | Suno's trap page: "save the fastest burst for a turn" [d]. In band genres the v6 complaint is the opposite, drums that "collapse into a monotonous loop" [g], so fills are not a universal default | official + community + guess |

**The company a word keeps** (measured here: style text of 4,870 public Suno songs, hip hop heavy,
sampling not controlled, nothing heard). Share of style texts containing the term that also contain
a scratch or turntable word, or a riser, fill, build-up or transition word.

| Style text contains | also a scratch word | also a transition word |
|---|---|---|
| any (base rate) | 6% | 15% |
| "DJ" | 64% | |
| "cut" / "cuts" | 29% | |
| old school | 28% | |
| hip hop and "sampl..." | 24% | |
| east coast | 23% | |
| boom bap | 22% | 13% |
| rap rock / rap metal | 21% | |
| vinyl; g-funk; west coast | 20%; 20%; 19% | |
| nu metal | 18% | |
| "sampl..." (any genre); "chopped" | 15%; 14% | |
| "stutter" | 12% | 34% |
| "loop" | 11% | 17% |
| "glitch" | 7 to 8% | 28% |
| phonk, minimal, experimental | 7 to 8% | |
| "drop"; "instrumental" | | 25%; 22% |
| trap; hip hop | 4%; (see below) | 16%; 14% |
| drill; Memphis | 3%; 4% | |
| hip hop with none of the era, vinyl, DJ or funk words | 2 of 416 = 0% | |
| trap with none of those words | 10 of 784 = 1% | |

The bare genre words are clean. Scratches arrive with era and craft words and with the sample
family. "Stutter" and "glitch" sit next to transition words more than any genre does. "Nu metal"
carries scratch words at three times the base rate, which matters for the guitar ask.

**Exclude length.** Advice is three to six bare nouns naming the sound heard, not a genre: "5
specific exclusions is the clean-processing limit", "too many makes the arrangement unstable", "2-4
items" (community, no method shown) [h]. It is a bias, not a ban (research/07 5.7 to 5.9).
Published lists run 2 to 9 terms and none names a fill or a scratch (research/11, headline 4).

**Cue length.** Suno's own examples of a production cue are one to four words (`[soft intro with
banjo]`, `[male vocal]`, `[drop]`) [a]. "Suno sings anything written under a tag"; a cue should be
"a word or two. Long cue lists cause noise" [i]. Our cues ran 6 to 14 words with commas, and the
"flooded with AI vocal gibberish" report (2026-12-16) came two days after v6.1 raised bracket
adherence: a guess that the cue text is what got sung. One small test found v6.1 ignored a bracket
asking for two seconds of silence in both takes [j].

**The wild model's length.** On v6-wild similar prompts ran from about 50 seconds to about 7
minutes; Suno's CEO on wild: "it's not going to be perfect for the whole song" [k]. Suno says
v6.1-wild has "more variety in every take" [l]. So Odd's 50-second takes are in character for the
model, not a prompt fault. Nothing is measured on v6.1-wild yet.

**Fixing a take afterwards, on the Pro plan** (official: [m]; limits are community: [n]).

| Tool | What it can do here | Limits |
|---|---|---|
| Split from Mix, pick the vocal | Keeps the backing track, so a take with a stray voice becomes an instrumental | 10 credits a stem; bleed and shared reverb reported |
| Auto Split, 12 stems | A scratch or riser may land in "other" or "synth" and be left out | 50 credits; no FX stem; a drum fill stays in the drums stem |
| Replace Section | Re-roll 10 to 30 seconds around one bad boundary | Regenerates the drums too; seam risk; not confirmed on a no-lyrics song in v6.1 |
| Crop, fade | Trim a bad intro or ending | Ends only |

Making bars literally repeat (split, duplicate, loop a clip) needs Studio: Premier plan, desktop
browser. v6 is still in the model picker, so a v6 against v6.1 test is possible [m].

Sources:
- [a] https://suno.com/blog/v6-1-and-v6-1-wild-crisper-vocals-more-control-and-bigger-exploration
  (2026-12-14, read); cue examples from
  https://alphasignal.ai/news/suno-ships-v6-1-to-fix-muffled-vocals-and-missed-cues-in-long-tracks
  (summary)
- [b] bitwize best-practices.md and structure-tags.md (read); https://github.com/mttkllr/suno-field-guide
  (read); https://www.scribd.com/document/952246380 ; https://www.tonedraft.com/en/blog/suno-metatags-guide ;
  https://kordra.io/knowledge/blueprints ; https://roo.beehiiv.com/p/ai-song-prompts-suno-v6 (summaries)
- [c] https://popularaitools.ai/blog/suno-v6-intro-ending-prompts-2026 ;
  https://undetectr.com/blog/suno-v6-rock-prompts (summaries)
- [d] https://suno.com/music-library/collections/beats ; https://suno.com/music-library/genres/trap ;
  https://suno.com/music-library/collections/instrumental ; https://suno.com/music-library/genres/hip-hop
  (read 2026-12-19; marketing copy, not a prompt guide)
- [e] https://hookgenius.app/learn/suno-instrumental-prompts/ ;
  https://songsmith.studio/blog/suno-instrumentals-guide ; https://suno.bi/en/blog/suno-prompt-tips-guide ;
  https://freesongwritingtools.com/blog/how-to-make-suno-instrumental/ ;
  https://blog.midassai.com/en/blog/suno-instrumental-backing-tracks-guide/ (summaries)
- [f] https://roo.beehiiv.com/p/how-to-prompt-suno-v6 ; https://help.suno.com/en/articles/6141377 (summaries)
- [g] https://popularaitools.ai/blog/suno-v6-rock-prompts-guitar-drums-2026 ;
  https://undetectr.com/blog/suno-v6-rock-prompts (summaries, possibly one author)
- [h] https://acetaggen.com/blog/weirdness-exclude-styles-reference-suno-advanced-parameters ;
  https://tinystudio.fm/guides/exclude-styles-cookbook/ (summaries);
  https://github.com/mttkllr/suno-field-guide (read, June 2026, v5.5); bitwize best-practices.md (read)
- [i] https://raw.githubusercontent.com/bitwize-music-studio/claude-ai-music-skills/main/reference/suno/structure-tags.md
  (read; one launch-day v6 observation); https://suno.com/release-notes/lyrics-improvements-on-web (read)
- [j] https://www.flixly.ai/blog/suno-v6-1-vs-v6-ai-music (Dec 2026, summary; one song, two takes a model)
- [k] https://raw.githubusercontent.com/bitwize-music-studio/claude-ai-music-skills/main/reference/suno/models.md
  (read; tests of 2026-09-10 and 2026-09-11)
- [l] https://suno.com/v6.1 (read); https://help.suno.com/en/articles/15140993 (summary)
- [m] https://suno.com/pricing ; https://suno.com/stem-separation ; https://suno.com/tools/audio-joiner (read
  2026-12-19); https://suno.com/release-notes/replace-section (2024-10-10, summary);
  https://help.suno.com/en/articles/3271873 (summary)
- [n] https://www.veena.studio/blog/edit-one-part-of-a-suno-song ;
  https://www.suno-api.io/en/blog/suno-studio-mute-cut-replace-section/ ;
  https://note.com/soundwitches/n/nced2714e567b (summaries); bitwize best-practices.md (read)

## 3. Vocabulary: the company each new word keeps

**How the corpus was built** (measured here). 5,558 different Styles prompts from 1,232 creator
handles, read from about 700 public song pages, about 200 public playlists and Suno's own
music-library pages on suno.com, plus 16 GitHub prompt repositories (last commits 2026-06-16 to
2026-12-14). 3,156 are hip hop prompts (hip hop, rap, trap, boom bap, drill, phonk or 808) from 654
creators; all shares below are on those. Baseline across the 3,156: rock words 20%, EDM 13%, jazz
or lo-fi 19%, live drums 4%, scream or growl 13%, film score or strings 21%, fill, riser or
transition 15%, DJ scratch 10%. (Section 2's table uses an earlier 4,870-song snapshot of the same
collection, all genres, hence its lower scratch base rate.)

**Limits.** No prompt in the corpus was made on v6.1 (models seen: v4.5, v5, v5.5, v6, v6-mini and
four v6-wild). The corpus was collected by searching for these topics, so only the co-occurrence
shares are useful, not raw counts. 92% of the hip hop prompts are for songs with vocals. Shares on
fewer than about 20 prompts are unstable. "Safe" means published in hip hop company, never heard to
work. The song pages behind each count are public Suno pages; their addresses are left out here.

| Word or phrase | Creators, prompts | Company it keeps (baseline in brackets) | Report | Version 4 |
|---|---|---|---|---|
| "guitar stabs" | 22, 33 | rock 27% (20), live drums 6% (4), fills 33% (15) | try | adopted, in the splice |
| "distorted (electric) guitar stabs" | 4, 4 | rock 0%, live drums 0% | safe on thin evidence | adopted, in the splice |
| "guitar riff(s)" | 56, 113 | rock 59%, live drums 18%, scratch 30% (10) | avoid | rejected; "riff" stays banned |
| "down-tuned", "drop-tuned" | 43, 98 | rock 96%, live drums 31%, screams 67%, scratch 33% | avoid | rejected |
| "chug"; "palm-muted" | 39, 66; 30, 45 | rock 89%, screams 64%; rock 98%, screams 60%, fills 44% | avoid | rejected; a draft "down-tuned guitar chug" entry was dropped |
| "power chords" | 20, 27 | rock 93%, live drums 26%, fills 56% | avoid | rejected |
| "nu metal"; "rap metal", "rap rock"; "trap metal" | 52, 153; 75, 150; 27, 59 | rock 100%, screams 54%, scratch 29%; screams 49%; rock 100%, screams 58% | avoid as genre tags | rejected |
| "possessed" | 5, 7 | vocals in all 7; screams 71%, film score 57% | avoid | rejected: a voice word |
| "demonic", "demon" | 29, 51 | screams 37%, rock 24% | avoid | rejected: a voice word |
| "manic", "unhinged", "feral", "frantic" | 101 prompts | rock 32%, screams 28%; usually said of a voice | avoid | rejected |
| "exorcism" | 0 | not found in any prompt | unknown | not written; said as two edits |
| "haunting"; "eerie" | 101, 247; 124, 316 | film score 52%; film score 36% | avoid | rejected |
| "ritual"; "occult", "unholy" | 37, 77; 26 prompts | EDM 31%, film score 39%, chants; EDM 58%, rock 35% | avoid | rejected |
| "dissonant", "detuned", "atonal" | about 277 prompts | rock 21%, EDM 19%; usual partners are piano and bells | try | adopted: one edit and one mood |
| "woozy", "seasick", "disoriented" | 22, 29 | rock 3%, EDM 3%, screams 7%; lo-fi 41% | safe from rock, EDM, voices | adopted in the mood, lo-fi pull noted |
| "warped", "wobble" | 226 prompts | EDM 31%, lo-fi 29% | not recommended | "warped" is in one new edit; watch it |
| one sound answering another | 109, 236 | mostly vocal (chants, ad-libs); fills 26% | safe only between two named instruments (guess) | used: a copy "answering every hit" |
| "off-kilter" (drum programming, percussion) | 24, 36 | rock 11%, EDM 17%, jazz 19%, live drums 3%, screams 6%, fills 17% | safest off-grid word | adopted |
| "off-grid kicks"; "unquantized" | 17, 22; 9, 18 | lo-fi 50% beside MPC or dusty, rock 5%; lo-fi 28% | try, away from MPC, dusty, swing | not in the change list |
| "swing"; "loose", "humanized"; "behind the beat" | 131, 438; many; 42 prompts | jazz or lo-fi 39%; 63%; 62% | avoid | rejected |
| "polyrhythm" | 12, 17 | rock 59%, EDM 65% | avoid | rejected |
| "waltz" | 6, 8 | carnival, folk, polka, music box (guess from 8 uses) | avoid | rejected as a prompt word; Waltz is only the lever's name |
| "6/8"; "3/4 swing", "3/4 time" | 1 creator, 4 prompts; 3, 8 | gospel or film score in 4 of 4; unknown | avoid; unknown | rejected |
| "3-count accent pattern" | 1 prompt (v5.5, with guitars and stuttered fills) | unknown | the one experiment on three against four | not used as worded; the count is said plainly (section 6) |
| "3 over 4", "three against four", "hemiola" | 0 | not found | unknown | version 4's own wording has no published source |
| "sparse" on a named part; "minimal" | 160, 455; 172, 482 | near baseline on every flag | safe | adopted for sparse and bare rolls |
| "negative space" | 11, 16 | EDM 25%, lo-fi 31% | try | kept ("minimal with negative space") |
| "stripped-back", "stripped-down"; "bare" | 17, 21; 10 prompts | mostly a section event (a bridge strips down); film score 57% | cautious | adopted for bare rolls ("minimal and stripped back"), on [q] |
| "sudden beat dropouts", "abrupt dropouts" | 37, 60 | EDM 12%, fills 32% | try, said of the hook | not adopted: a named gap is a suspect in section 2 |
| "abrupt silence", "hard cut", "sudden stops" | 38, 51 | EDM 16%, rock 22%, live drums 2%, fills 29% | try | not adopted, same reason |
| "stutter" (any); "stutter edit" | 90, 195; 13, 17 | EDM 26%, fills 36%; EDM 65%, fills 59%, scratch 24% | avoid | rejected; DJ-worded edits removed |
| "glitch"; "tape stop"; "stop-start" | 174, 432; 38, 71; 27, 36 | EDM 38%, rock 33%; fills 42%; rock 39%, screams 47%, fills 39% | avoid | rejected |
| "jittery", "twitchy", "erratic" | 21, 27 | EDM 15%, live drums 0%, fills 37% | lower confidence | not in the change list |
| "skeletal" on a part | 5, 8 | fills in 3 of 8; "kit" invites live drums | lower confidence | not adopted |
| "industrial hip hop / rap / trap" | 31, 47 | rock 34%, live drums 0%, screams 19% | safest hard genre word | not adopted: "industrial" is off Twitch as too dark |
| "strings", "violin", "orchestra" | many | film score 79% | flagged | one splice strand names orchestral strings (section 7) |

What Suno's own pages say (official, read 2026-12-19): trap metal "keeps the 808, clipped drum
programming and rapid hat figures at the center while adding distorted guitar weight", and "that
extra density makes it more important to leave space" [o]; "start with a hip-hop pulse and bring in
rock textures selectively, perhaps at the hook or bridge" [o]; on three-beat bars, "a prompt can
request both, but it does not confirm the result" and both featured examples are waltzes [p].

The report's reading (guess): write the hit and not the guitarist ("stabs" with "distorted" and a
rarity word; never the tuning, string count or technique). For the possessed mood no word works
without a voice, so describe behaviour: one sound made wrong, interrupted, and answered by a
second. For rhythm the only advice that recurs is structural: say which part stays fixed and which
moves [r]. Its fallback if the guitar word turns the track to rock is a distorted low bass stab
hitting with it [s].

Prompt length in the corpus (measured here): median 401 characters over the 3,156; 313 on v6 (29
prompts). A third-party claim says fewer than 4 tags gives "default Suno" output because the model
fills the blanks (hookgenius.app, summary; echoed by https://github.com/mttkllr/suno-field-guide).
No test was found of whether a shorter prompt gives a sparser arrangement.

Sources: [o] https://suno.com/music-library/genres/trap ; https://suno.com/music-library/genres/rap-rock .
[p] https://suno.com/music-library/collections/songs-in-3-4 ;
https://suno.com/music-library/collections/polyrhythm-music . [q] steady-loop wording that people
publish, no result shown ("hypnotic loop", "repetitive", "minimal", "stripped back"):
https://hookgenius.app/learn/suno-techno-prompts/ ; https://hookgenius.app/learn/fix-suno-repetition/ ;
https://www.mixmasterai.co/suno-prompts/fix/too-repetitive (summaries);
https://github.com/mttkllr/suno-field-guide (read). [r] https://github.com/regiellis/suno-songwriter-agent-skill
(2026-12-13, read). [s] https://github.com/dirtyurch-pixel/Style-Prompt-Forge (2026-10-27, read);
https://github.com/bitwize-music-studio/claude-ai-music-skills (2026-12-14, read). Tested claims on
odd meters and groove words exist only as summaries (melodex.app, jackrighteous.com,
suno-research.vercel.app, a note.com post) and none tests the words above.

## 4. The page

Audited against `app/index.html` at commit 4303c55 in Playwright Chromium at 400 x 900 with touch
on, both colour schemes. Forge-side numbers are measured here; Suno-side counts are estimates,
because Suno's form, the Claude phone app and a real phone clipboard could not be reached.

**The verdict in five lines.**

1. The page asks for feedback on one roll, as a verdict, while that roll is on screen. The owner
   gives feedback on a batch from one pad, as sentences, later, from another app. That is why there
   are a dozen ratings and more than a dozen long notes: a design mismatch, not a lazy user.
2. The roll is disposable. A reload, a pad tap or any switch replaces it and an unrated roll is
   kept nowhere, so a take made ten minutes ago usually cannot be rated at all.
3. One prompt into Suno costs about 20 to 30 actions, 5 to 9 app switches and about 2,000 px of
   scrolling, with two slider values to carry in the head that change on every roll.
4. About 60% of the words and a third of the page are for the builder.
5. The owner steers in four or five plain words (minimal, twitchy, waltz, no fills, less dark). The
   page offers seven palettes and four switches, two of which silently cancel each other.

| Measure | Value |
|---|---|
| Page height on first load | 3,235 px, 3.6 screens (2,920 to 3,235 across pads) |
| Page height after six ratings | 4,793 px, 5.3 screens |
| Controls above the first prompt | 16 |
| How much of the prompt the first screen shows | none |
| Words at first load | 532: 227 are the prompt, 305 are everything else |
| Taps in Forge for one prompt | 4 (5 with the title), at three depths that move with every roll |
| App switches for one prompt | 5 to 9 |
| Touches in Suno (estimate) | 10 to 14 |
| Where the rating keys sit | about 2.7 screens down, nothing sticky |
| Slots a rating has to teach | 22 |

**Ranked problems.**

1. A roll cannot be rated once it has left the screen, and a reload, a pad tap or any of the four
   switches makes it leave.
2. A reload in the middle of pasting gives Lyrics from one roll and Styles from another, silently.
3. The paste loop is long and scattered, and the slider numbers sit under the last field.
4. Feedback is collected per roll as a verdict and eleven chips; the owner gives it per batch as
   sentences, and half of it is wishes the page has no place for. The note box cuts at 240
   characters. Tapping Trash visibly changes nothing; talking to Claude does.
5. The controls do not match the owner's words, and two lie: Space: Sparse with Anthems only gave
   "full" on 30 of 30 rolls; Drums: Plain on Twitch removes what the pad is.
6. The first screen is a menu of eight pads, not a prompt, and a pad tap does not scroll to it.
7. "Saved." is shown when nothing reached the account; the backup is 12,658 characters of JSON.
8. A third of the page is the builder's instrument panel: seed, character counts, multipliers
   ("x1.84" after two ratings), sync diagnostics.

Also measured: Copy buttons 37 px high and the checkboxes 18 px against a 44 px minimum; in the
dark theme the selected segment is 1.36:1 against the page.

**The redesign it proposed.**

- A roll persists across a reload, and every roll that is copied from is logged by itself.
- Changing a control never replaces the prompt; only "New beat" rolls.
- One row of sounds, then three dials in the owner's words: Space (Any, Full, Sparse, Bare), Rhythm
  (Any, Straight, Twitchy, Waltz), Changes (Any, One loop, Sections, Switch). A choice a sound
  cannot honour is greyed with a reason, never ignored.
- A fixed bottom bar: "New beat" and one copy button that walks Lyrics, Styles, Exclude in Suno's
  order and advances on return from Suno. Three taps on one button, no scrolling.
- Sliders fixed to one round pair per sound, so the settings line reads "same as last time" and
  names only what changed.
- A Made list of copied rolls with optional one-tap verdicts (more than one per roll allowed) and
  six reason chips after Trash or Meh.
- "Say what you heard": a tall note stored with the rolls copied since the previous note.
- Never say "Saved" for a write that has not reached the account: "Kept on this phone" and "Saved
  to your account" are two states.
- Third in order: an A/B of the same prompt on the other model, which costs no second paste.

**What it said not to build.** One "Copy all" for Suno (three fields, one clipboard: a blob has to
be cut up by hand on a phone). The page's own dictation or read-aloud (the phone keyboard has a
mic; the capability is not offered in phone apps or Safari). A rebuilt "What it has learned" panel.
Not now: an A/B of two prompts differing in one thing, because with the same seed changing only
Space also changed a median of 4 other slots (0 of 200 pairs were clean). Later, maybe: the page
asking Claude to turn a note into dial changes. And it cannot fill Suno's form or press Create.

## 5. Automation

Nothing here was tested signed in to Suno or with a connector attached.

**What exists officially.**

- **Suno MCP connector** (official): beta, released 2026-10-28, "available on all Suno plans",
  hosted at `https://api.suno.com/mcp`. It is set up once on a computer: open https://suno.com/mcp,
  choose Claude, add the connector, sign in to Suno; no API key. Songs use the plan's credits and
  land in the normal library. Anthropic says a connector added on web or desktop is then available
  on iOS and Android, a sentence about connectors in general. **Unknown:** the tool names and
  parameters, so whether a generation can set Exclude Styles, the three sliders, the model or the
  Instrumental switch; what comes back; rate limits; whether the account has beta access (one user
  report quotes "not yet available for your account"). Third-party tool counts disagree (32, 61,
  63) and are unverified.
- **No public API** (official, via trade press summaries): a closed partner beta with a sign-in
  portal at `platform.suno.com`, no documentation, price or date.

**The `?style=` link** (measured here, unproven). Suno's own Create bundle parses `style`, and
`lyrics` only alongside a `song_id` (a remix of an existing song, which rule 4 rules out). No
parameter for Exclude, sliders or model was found. Both phone apps claim `suno.com/create` links.
Whether `style=` fills a blank Custom form, on web or in the app, is untested; the owner can try
`https://suno.com/create?style=slow%20test%20style%20text` signed in. The bundle also reads
`auto_generate=1`: never put it in a link, it may spend credits.

**Why unofficial routes are out** (official: Suno's Terms, revised 2026-08-10, effective
2026-09-03). Users agree not to "obtain or attempt to access ... any content or information through
any means not intentionally made available", not to use "data mining, robots, scraping, or similar
data gathering or extraction methods", and not to copy a song "by any means other than a download
channel made available by Suno". Cookie-driven wrappers hand a third party the whole account;
resellers generate on their own accounts, so songs miss the owner's library and the owner pays
twice; bulk form-filling extensions are what the CAPTCHA is there to stop. No documented ban for
light personal automation was found, and no statement that it is tolerated. Read literally, the
scraping clause also covers `scripts/take.js` reading one share page per link. Claude in Chrome is
desktop only and pauses at a CAPTCHA; from Suno's side it is a grey area, not recommended.

**Reading results back.** A share page carries Styles, Exclude, Lyrics, model, length, the
Instrumental flag and the sliders (checked on 402 saved public pages). Audio cannot be fetched from
a link, and the Terms allow a copy only through Suno's own Download.

**What a published page could do later.** A page can call the viewer's connectors, including
"controls that invoke connector tools with side effects" (official, Anthropic), so a "Send to Suno"
button and a list of recent takes beside the rating keys are possible once the connector's tools
are known: about a day's work. The page itself can never fetch a Suno page. Whether a page's
connector call works in the Claude phone app is unknown. The report's order: connect and read the
tool list first; build the button only if the connector sets every field, because a take without
Exclude or the sliders is a different experiment from the rated ones.

Sources: https://suno.com/release-notes/suno-mcp-beta (2026-10-28, read); https://suno.com/mcp (read
2026-12-19); https://suno.com/terms ; https://suno.com/community-guidelines (read);
https://suno.com/.well-known/apple-app-site-association ; https://suno.com/.well-known/assetlinks.json
(read); Suno's bundle `/_next/static/immutable/chunks/2uy_7maaw-st5.js` (fetched 2026-12-19);
https://code.claude.com/docs/en/chrome ; https://code.claude.com/docs/en/artifacts ;
https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome ;
https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities (read);
https://www.digitalmusicnews.com/2026/07/03/suno-is-opening-an-api-partner-program/ ;
https://www.musicbusinessworldwide.com/sunos-new-mcp-tool-lets-users-make-songs-inside-chatgpt-claude-and-gemini-as-its-developer-api-gets-a-sign-in-portal-but-remains-in-beta ;
https://composio.dev/toolkits/suno_mcp ; https://kie.ai/blog/what-is-suno-mcp (summaries).

## 6. What version 4 did with it

Nothing below has been rendered or rated. Each item is a change to test, not a result.

- **Three forms, rolled and recorded as a pick** (sections 1 and 2). One loop: Instrumental on, no
  Lyrics, about half of rolls. Sections: Lyrics tags with cues of at most six words and no comma,
  about 40%. Beat switch: about 10%. One seed gives the same Styles, Exclude, sliders and title in
  loop and sections form, so the pair is a one-variable test of the switch and the tags.
- **Exclude cut from 17 or 18 terms to at most 6** (section 2). **Sliders fixed per sound**: Style
  Influence 75 and Weirdness 40 to 65, where they used to be drawn at random on every roll.
- **Three rhythms as a lever** (straight, twitchy, waltz) **and three densities** (full, sparse,
  bare). A bare roll is drums, bass and one sound, with the shortest prompt.
- **A splice lever**: one strand from outside hip hop on about a quarter of rolls, and half on Odd
  and Twitch. The strands include distorted guitar stabs, a live pop punk kit, a southern rock
  slide lick, a psychedelic guitar line, cabaret piano stabs, big orchestral strings and a gospel
  shout. The guard skips its rock, pop, funk, jazz and score word families for the splice text
  only. A roll with a splice gives up its signature and its extra percussion.
- **Vocabulary changes kept to what the owner asked for and what section 3's counts support**:
  "off-kilter drum programming"; "the kick circles in threes against a four-beat snare"; two edits
  for the exorcism ask, written without the voice words ("flipping between two warped versions of
  itself mid-hit", "a dissonant detuned copy of it answering every hit"); the mood "woozy and
  dissonant"; DJ-worded edits removed; neutral titles.
- **The page rebuilt to section 4's design**: the beat first; one fixed copy bar that walks Lyrics,
  Styles, Exclude; only the settings that changed since the last beat; every copied beat logged by
  itself; verdicts and reason chips given later in a Made list; a free-text note about the last
  batch; "Same beat as one loop / with sections" and "Same beat on the other model" buttons; honest
  words about where a tap was kept. Not built: copy-all, in-page dictation, any automation of Suno.
- **Not done, and why.** The critique's advice to stop rewriting vocabulary was followed only in
  part, because the owner asked for guitars, an exorcism edit and DNA mixing in the same message.
  The connector is the owner's decision. `scripts/take.js` is untouched.

## 7. Still unknown

- Whether any text removes fills at all. Seven wordings did not, and no source shows one that does.
- Whether the Instrumental switch being on does it. The loop and sections pair on one seed is the
  first controlled test; it also tests what the switch does to length and to stray voices.
- Whether six Exclude terms behave differently from eighteen, and whether an event word in Exclude
  suppresses, plants or does nothing. Nobody has tested either.
- Whether a cue of up to six words is short enough. Suno's own are one to four.
- Whether Suno reads timing prose as timing at all (critique, experiment 3). The twitchy and waltz
  levers rest on it, and the wording for a count of three has no published source.
- Whether guitar stabs pull the genre to rock when heard, and whether the splice strands that name
  a genre or an orchestra pull harder: section 3's counts say genre tags, "power chords" and
  strings do, and the guard is switched off for exactly that text.
- Whether a bare, short prompt comes back sparser or is filled in with the model's default.
- Whether Style Influence 75 is right (never varied on purpose) and whether Weirdness above about
  60 brings structure drift on the pads that sit there.
- Whether a stored Banger still comes back a Banger on v6.1, and v6 against v6.1 on one block.
- Whether Suno will render a named found sound, or falls back to a piano or a guitar.
- Whether the `?style=` link fills a blank Custom form, on web and in the phone app.
- What the connector's tools and parameters are, whether the account has beta access, and whether
  a connector or a page's connector button works in the Claude phone app.
- What Suno's Create form keeps between takes on the phone (Exclude, sliders, model). If it keeps
  Exclude, the paste loop drops to two copies.
- Where the owner opens the page (the Claude app pop-up or a browser), which decides whether
  anything is being saved today, and whether the dial words are the owner's own.
- Whether the share page's `aug_creativity` key is the Variety slider and `model_name` is what
  tells v6.1 from v6.1-wild; `scripts/take.js` reads neither.
- How long v6.1-wild takes run. Only v6-wild is measured.
