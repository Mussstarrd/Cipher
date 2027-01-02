# 12. The owner's takes

What Suno recorded for takes the owner shared by link, and what the owner said they heard. The
records come from the share pages (`node scripts/take.js <link>`); the audio of a non-public song is
not served to a link in a playable form, so nothing here was heard by anyone but the owner. Links and
song ids are left out on purpose.

## Facts these settle (2026-12-08, v6, phone app)

1. **Instrumental on hides the Lyrics box.** The owner switched it on and the bracket tags
   disappeared; the take's record has `make_instrumental: true` and an empty Lyrics field. So a
   prompt cannot ask for both. Before this, every take was made with the switch off and the tags in
   Lyrics. (Closes research/07 item 18.)
2. **Takes come back short.** 2:43, 1:28, 1:11 with the switch off; 1:55 with it on. The page asks for
   about 3:00. No take's record carries a length setting.
3. **Suno titles a take from the Style field** when no title is pasted: "G Minor Knock", "Piano Stab
   Loop", "String Sample", "Weeping Strings". It reads the key name and the hook noun.

## Takes

| Made (UTC) | Title | Sound | Sections | Instrumental | Length | Sliders (SI / W) | What the owner heard |
|---|---|---|---|---|---|---|---|
| 12-08 02:33 | G Minor Knock | Boss, 136 half-time, low male choir hits | 1 | off | 2:43 | 81 / 43 | "Generic percussion, third bar first beat dramatic tom to kick and lead in reversed"; the second take "has banjos" |
| 12-08 02:37 | Piano Stab Loop | Dark, 170 half-time, sparse, piano stab | 1 | off | 1:28 | 78 / not set | no note |
| 12-08 02:40 | String Sample | Triumph, 94, 1960s weeping strings | 3 | off | 1:11 | 75 / 45 | no note |
| 12-08 02:43 | Weeping Strings | the same Styles and Exclude as the row above | none | on | 1:55 | 75 / 45 | "the length is the same"; no structure without the tags |

All four were made before `reverse cymbal`, `risers`, `country` and `banjo` joined the Exclude list.

## What the owner said next (2026-12-08)

"Everything sounds so similar because everything is always generated in the same octave. It's always
the same voice at the same key in the same octave, it's always the same piano keys in the same octave.
Snares even are always the same note in the same octave. Changing the freq changes everything."

## What followed

- Exclude gained `reverse cymbal`, `risers`, `country`, `banjo` (the first row).
- For an hour a single-section roll used the Instrumental switch and carried no Lyrics. The owner
  objected the same day: the Lyrics field is where a track gets its structure. Every roll now leaves
  the switch off and carries a full form of six to eight section tags (facts 1 and 2; research/07
  5.13 says section count is the main lever on length).
- Every roll now says where the hook sits (a register inside the hook phrase) unless the hook's own
  text does, and three in four say where the snare is tuned.
- Open: whether six to eight sections bring the length to about three minutes, and whether they
  bring more lead-ins; whether
  "southern" beside "proud" pulls country; whether the timing phrases that describe an event
  ("stumbles into the beat", "skips a beat then doubles up") are heard as fills.

## A Banger from an earlier tool (told 2026-12-13)

The owner pasted the Styles of a take made with a generator that predates this one and called it
"an absolute Banger ... a little bit jazzy and funky but hip hop, it's delicious", adding that the
Exclude list kept it from turning into elevator jazz. Not heard by us; the Exclude, Lyrics and
sliders of that take were not given.

```
rap, Laid-back hip hop groove at 100 BPM built from organic drums and warm low-end. Soft, clothy
kick and woody snare in a roomy, intimate space, with loose swung hats and relaxed, percussive
accents. Bass moves in slow, honeyed slides that glue the rhythm together. Sparse, head-nod
arrangement that leans on negative space and pocket, perfect for cruising and freestyling., swing,
slow, electronic, natural, hip hop, light, warm
```

What it shows, against this version's rules:

- It is prose: three sentences about texture (clothy kick, woody snare, roomy space, honeyed
  slides), not a list of decisions. It names no hook at all.
- It carries five words the guard bans as jazz drift: `swing`, `swung`, `warm`, `laid-back`,
  `head-nod`. With an Exclude list beside them the owner heard hip hop with a jazz and funk tint
  and loved it. So "never jazz, never funk" means never elevator jazz; a tint inside hip hop is
  welcome.
- 100 BPM, above the 85 to 95 baseline.

The owner asked for the same prompt with syncopation and "our flavour" added. Five variants went
back in chat on 2026-12-13, each the original with one sentence changed or added (kick early and
snare late; a high snare that twitches; one strong beat left empty; a low chopped choir answering
the snare; all four). Nothing is built into the generator until the owner has heard them.

The owner then said the prompt is months old, from before the Lyrics field carried structure, and
asked for one best rewrite with Lyrics, Exclude and sliders. Sent 2026-12-13: the same prose and
100 BPM with "rap" and "freestyling" removed (they invite a rapper), plus unquantized kick-early
snare-late timing, a high twitching snare, one strong beat left empty, and a choir chop pitched
down an octave as the hook; eight section tags; Exclude without `jazz` or `funk` but with
`smooth jazz`, `elevator music`, `lounge`, `saxophone`, `gospel`; Weirdness 45, Style Influence 75.

## The rewrite failed (told 2026-12-13)

The owner made the rewrite above and said: "That was a massive failure, it just sounded like
funeral music, I hated it completely, there's no head nod or bounce or step to it at all so just
disregard." Not heard by us. What it had that no Banger had: a choir pitched down an octave as the
hook, a soft kick, "slow" and "laid-back", an empty strong beat and a late snare together. Low,
sad and slow with nothing pinned in the drums.

The owner went on: "we need to make our shit have more head nod. We need to occasionally have some
shit that when it comes on, it comes on as an anthem; we don't really have anthems getting
created. Lots of hip hop classics with lots of classic instruments with the keys and the horns and
boom bap and it's great, I love it, but we need some that roll experimental funky noises mixed
together that just create magic."

What followed, the same day, three changes that are rated separately:

- A head-nod line on every roll (`NODS`), and a "No head nod" reason on the page.
- Anthem rolls: about one Boss or Triumph roll in five, or every roll with the page's Anthems only
  switch. Big hook, full beat, the hook first, no grieving sample.
- A fifth pad, Odd: a noise for a hook and a second noise beside it.

Open: none of the three has been heard. "head-nod" and "anthem" came off the banned list for this;
"bounce" did not.

## The first Odd pad (told 2026-12-13, later the same day)

"Odd is close but still far. Still generic ass sounds leaning almost always toward heavy, heavy,
I'm talking 70% plus heavy keys and bells DNA. There is almost always transitional fillers as
well. I want random shit like a peacock squawking reverbed and vocoded to cause some sort of new
gen hip hop crunk club arp sound lol. Trying to make art!" No links; not heard by us.

Read against the prompts those takes came from: most hooks said "tuned into a three-note melody"
or "played as a melody", two scenes said "trap", every roll wrote a minor key, and the pad talked
about stopping and starting. Each of those asks for a pitched instrument or a staged re-entry.

What followed: the pad's hooks became 28 found sounds named as samples, with treatments that
mangle them (vocoder, reverb, gating, stutter, five pitches); no key is written; `piano` and
`bells` joined its Exclude; the stop-start wording went; the one-loop structure is rolled about
half the time; Weirdness went to 60 to 75.

Open: whether Suno will produce a named animal or object sound at all, or substitute a synth;
whether "vocoder" brings a robot voice; whether fillers drop on the one-loop rolls.

## v6.1 and a sixth sound (told 2026-12-14)

"A new suno version dropped ... I feel as though we should have some kind of Drake esque radio
bangers that have unique cadence that can be sweet on ladies, rap with a little singy thuggin but
also have that glitchy technical shit. That real lyricist: hear me catch and ride the beat with my
word play and they think like 'oh shit this is like [three artists, one named by an early
mixtape] all in one'." One of the three names came through garbled and was not guessed at.

What followed: the model names became v6.1 and v6.1-wild (research/13), and a sixth pad, Radio.
The owner raps and sings on these; the prompts stay instrumental. Nothing heard yet.

## Dark and angry, and the rolls are still there (told 2026-12-15)

"I reviewed a couple more but I think I've put my finger on what's wrong besides the constant
transitional rolling drums and snares and shit ... Anything that isn't soulful is just dark and
angry. I don't want [a named rapper] type of angry. I want unique." No links; not heard by us.

Read against the vocabulary as it stood (2,000 rolls a pad): a dark, cold, menacing, tense,
sinister, ominous, eerie or brooding word was on 100% of Dark technical rolls (five such words a
roll), 95% of Moody 808, 72% of Boss and 39% of Odd; 10% of Triumph, none of Radio. Every mood, key
colour and most scenes of the three trap pads were one of those words. And on every pad about three
rolls in four asked for a military snare, a ghost tap, a second tap, hat bursts, skittering hats, a
stutter-step or a stumbling kick: words Suno can play as a roll.

What followed, two changes that are rated separately:

- Temper. The mood is picked first. The dark moods are still there at a low weight (about one
  Dark technical roll in three, one Moody in four, one Odd in six, one Boss in twelve), and a
  dark-worded scene, key, hook or sample feeling is rolled only beside one. Every other roll says
  something else: cocky and grinning, smug and expensive, stately, hypnotic, sly, mysterious,
  weightless, woozy, mischievous. New keys (hypnotic, mysterious and hazy minor, a regal major for
  Boss), three scenes without "dark" for Dark technical, and four hooks from records made
  somewhere else: Bollywood strings and a Bollywood voice, an Arabic string melody, a Turkish reed
  pipe. A "Dark and angry" reason on the page blames the mood, scene, key, hook, sample feeling
  and mix.
- Plain or busy drums. Half the rolls are now plain: a snare with one hit, even or quiet hats, no
  odd percussion (Odd keeps its second noise), and none of the stutter, stumble or burst wording.
  The page has a Drums switch (Mixed, Plain, Busy) and the "Fills" reason blames the choice.

Open: whether the fills follow the busy rolls, or come at every section change whatever the drum
words are; whether a roll without a dark word still knocks, or drifts soft; whether Suno knows
what an old Bollywood, Arabic or Turkish record sounds like. "Hard" is still written about twice
a roll, on the drums and in some scenes; it is the next thing to try if the anger stays.

## Vocal gibberish everywhere, and Odd stops at 50 seconds (told 2026-12-16)

"Everything is flooded with AI vocal gibberish. Same tone. All odd tracks are rendering like 50
seconds and that's it but they are dope as fuck." No links; not heard by us. The first good word
on the Odd pad: found sounds, mangled, on v6.1-wild.

Read against the blocks as they stood:

- The Instrumental switch is off on every roll, so the voice is live. Up to 2026-12-14 that was
  on v6, where takes with choir and chant hooks were rated Bangers; the flood is reported two days
  after the blocks moved to v6.1, which Suno says obeys bracket text more closely (research/13).
- The Lyrics tags named the hook in every section, and for a sampled-voice hook that name was "the
  choir", "the chant", "the vocal chop", "the opera sample": a voice asked for by name four to six
  times a take. About four rolls in ten on Boss, Triumph, Dark technical and Radio have such a hook.
- No section said it was instrumental; only the first line of the field did.
- Odd: its forms were six to eight short tags, half of them "[Hook | the same loop]".

What followed, one change to the Lyrics field and one to Odd:

- A hook's name in the tags is never a voice noun (the low hits, the chop, the old sample, the
  long note, the pad). Every section tag now begins its cue with "instrumental". Exclude on a roll
  without a voice hook reads `vocals, singing, humming`.
- Odd: about half its rolls take a new ten-section form that states eight bars a section.

Open, and only the owner's ear or a share link can close it:

- Whether the gibberish is on rolls without a voice hook too. If it is, the cause is the live
  voice, and the fix is Suno's Instrumental switch on (which hides Lyrics and ends the structure
  tags) or going back to v6.
- Whether the per-section "instrumental" comes back as solos or breaks.
- Whether the long form is any longer than 50 seconds. Our own v6 takes never showed section
  count setting the length (2:43 from one section, 1:11 from three). The other suspects are the
  wild model itself, Weirdness at 60 to 75, and Duration left on Auto.

## The target in one line, and a seventh pad (told 2026-12-18)

"I am essentially looking for a twitchy, offbeat but on beat again, syncopated anomaly rendition
of the JID instrumental 'black Rambo riding in a Lambo'." The line is the hook of JID's "BEAU"
(single, July 2025, from the GDLU Preluxe run).

What could be found about that beat (web search, 2026-12-18; nothing heard by us):

- Producers: Christo and Frankie P (WhoSampled); one lyrics site adds Jay Versace and Ben10k.
- Sample: WhoSampled lists "multiple elements" of Carmen Maki, "Boya Okiku Naranaide" (1970), a
  Japanese record with a woman singing. Which elements, it does not say.
- Listeners' words (user reviews): an Atlanta or southern sound, "bare", "a chopped sample of a
  song", "busy at the chorus", and one calls it rage-inspired.
- Not found: tempo, key, anything about the drums.

Sources: https://www.whosampled.com/JID/BEAU/ ;
https://hiphop-n-more.com/2025/07/jid-releases-new-song-beau-gdlu-preluxe-listen ;
https://www.albumoftheyear.org/user/studentreviewer/album/1374451-gdlu-preluxe/ ;
https://lyricsworldyou.com/?p=100284

What followed: a seventh pad, Twitch. A far-off old record for a hook (two say "an old 1970s
Japanese record"), southern sample scenes, no dark mood, busy drums always, and a timing phrase on
every roll, leaning to the ones that leave the beat and come back. The record and the artist are
named here only, never in a prompt.

Open: everything. In particular whether "1970s Japanese record" comes back as J-pop or anime
music (both are in the pad's Exclude), and whether the timing words come back as the rolls and
fills the owner already hears. The owner has not yet said what the Plain drums test showed.

## The first Twitch takes: kick fills, voices, not enough breaking (told 2026-12-18, later)

"It's giving me a lot of fourth bar 4th beat bass drum boom boom boom boom bass drum boom boom
boom boom f fill-ins. Seems like it's injecting vocal boom bat samples I'm not sure why that's
needed for twitch . And I need some injected glitchiness like freak on a Leash or dreamville or
whatever that's super glitch in The Matrix give you a nasty face headband"

Read here as: boom-bap-style voice samples, and a beat that makes you screw your face up and bang
your head. No links or records of these takes were shared, so which rolls they were is not known.
The references are a late-1990s Korn single and J. Cole's label; both are named here only.

What the prompt had been asking for, read back against that:

- Kick runs. Twitch rolled five shared phrases more often than any other pad, and each one
  describes kicks bunching up into the beat: "the kick jumps in early then lands dead on the one",
  "a twitchy double kick that stumbles into the beat", "the kick skips a beat then doubles up",
  "stutter-step drum pattern", "kicks in tight pairs then a beat of nothing". Plus a signature,
  "the loop trips over itself once a bar and recovers". A kick run at the end of a phrase is a fair
  reading of every one of them.
- Voices. Five of the twelve hooks were sampled voices (a third of rolls by weight, more with the
  Japanese vocal sample at double weight).
- Breaking. Nothing on the pad said the sample breaks; the "twitch" was all in the drums.

What followed (all on Twitch only): those five phrases switched off and the signature removed;
"the same drum pattern in every bar" rolled more; no voice hook, and `vocal chops` in Exclude in
place of `anime`; an edit on every roll saying how the sample is chopped and how it breaks (a
stuck disc, digital stutters, a corrupted file, bit-crush errors, machine repeats, the beat
cutting to silence for an instant), in place of the shared treatment; "nasty and heavy" and
"gritty and heavy" as moods; the distorted 808 and the gritty mix rolled more.

Open: whether the kick runs were the wording at all (the owner hears fills on other pads too, and
has not said what the Plain drums switch does to them); whether "stutter" comes back as a fill,
since published prompts use it that way; whether "digital" and "bit-crushed" pull toward EDM.

## Twitch should have no samples at all (told 2026-12-19)

"Everything in twitch is coming with tons of vocal samples and that s*** shouldn't really have
samples at all I wouldn't think it should be like p h o n k experimental syncopated dreamville
unique sparse rusty pipes and dripping water in a sewer twisted and morphed into a hypnotic a
hypnotic beats"

No links were shared, so it is not known whether these takes were rolled before or after the
second pass (which had already removed the voice hooks but still said "sample", "chopped" and
"record" on every roll).

What followed: the pad was rebuilt on found sounds, the way Odd is. The hook is a sewer or
boiler-room noise (a rusty pipe, dripping water, a chain, a valve, a grate), twisted by an edit
("twisted and morphed into a hypnotic loop" and seven more); no roll says sample, chopped or
record; no key; sparse on two rolls in three; "phonk" in two of six scenes with `vocal chops` and
`cowbell` in Exclude. The label the owner names is kept out of prompts.

Open: whether the voices were the word "sample" at all. If a take from this version still has
them, the next suspects are "phonk" (it travels with Memphis vocal chops) and Suno's Instrumental
switch being off.

## Wild or regular, and two more reference records (told 2026-12-19, later)

"I also wanted to ask your thoughts on whether or not you thought the wild version should be used
instead of the 6.1 regular Pro. And the twitch one and or the odd needs to have DNA from Kendrick
king Kunta and left stroke just went viral. We definitely need some Kendrick DNA"

The second line quoted is from Kendrick Lamar's "HUMBLE." (2017); the first record is "King Kunta"
(2015).

What could be found (web search, 2026-12-19; nothing heard by us):

- "King Kunta": produced by Sounwave and Terrace Martin, who were listening to a lot of Parliament
  while making the album (Spin interview). E minor at 106 BPM (Hooktheory); a karaoke listing says
  about 107 and variable. New layers come in at the chorus and the song goes back to its core for
  the second verse (HotNewHipHop). Nothing found on the drums or the bass sound itself.
- "HUMBLE.": produced by Mike WiLL Made-It with Pluss, made in 20 or 30 minutes, first meant for
  another rapper (NPR, Hypebeast). Described as "little more than primal 808 drums and a sinister
  piano loop" and "tough minimalism". No tempo or key found in sources.

Sources: https://www.hooktheory.com/theorytab/view/kendrick-lamar/king-kunta ;
https://www.spin.com/2015/04/sounwave-interview-kendrick-lamar-to-pimp-a-butterfly/ ;
https://www.hotnewhiphop.com/45664-10-essential-sounwave-productions-news ;
https://www.npr.org/sections/therecord/2017/04/25/525450544/how-mike-will-made-it-and-kendrick-lamar-created-the-years-most-urgent-music-yet ;
https://splice.com/blog/hits-decoded-kendrick-lamar-humble/ ;
https://hypebeast.com/2018/4/kendrick-lamar-humble-beat-mike-will-made-it-gucci-mane-npr-interview

What followed, on Twitch and Odd only: a blunt four-hit figure hammered over and over (an edit on
Twitch, a noise treatment on Odd), a signature where the hook and the 808 hit together, an 808
bassline that is the lead on about one roll in six, and on Twitch a 100 to 108 BPM tempo on about
one roll in seven. The piano loop and the funk bassline themselves are not asked for: both pads ban
them. The artist and the records are named here only.

On the model: Suno's own words are that v6.1 is "best for precision and staying close to your
prompt" and v6.1-wild "best for creative exploration and greater variety between takes"
(https://roo.beehiiv.com/p/suno-v6-1-vs-v6-1-wild ; no independent comparison exists yet). The only
evidence of ours is the Odd pad on wild: "dope as fuck", and stopping at about 50 seconds. Not
changed: Odd stays on wild, every other pad on the regular model. Open test: one Twitch block on
both models.

## High-pitched plucked wire, and too dark (told 2026-12-19)

"Hell no. It's all super high-pitched it just sounds like somebody plucking the highest pitch
piano chord wire ever or guitar wire or whatever sounds f****** awful needs to be less dark more
artistic and unique"

No links were shared and the owner did not say which pad; it followed the Twitch rebuild and the
reference-DNA change to Twitch and Odd, and is read here as Twitch.

What the Twitch prompt had been asking for: metal noises (a pipe clanging, a grate rattling, a
valve squealing, a dragged chain, a steam hiss) as the hook; "pitched up an octave" or "pitched up
high and thin" on about four rolls in ten; edits that replay the hook "at five different pitches"
or bend its pitch; a "metallic hit" as percussion. That is a description of a high plucked wire.
And for the dark: "phonk" on a third of rolls, "sewer" in the two commonest hooks, "industrial",
"nasty and heavy", "gritty and heavy", the distorted 808 and the gritty mix rolled more.

What followed (Twitch only): water and hollow sounds that boom in place of the metal; the hook
never pitched up and pitched down on about eight rolls in ten; slow edits (reverb, a gated pulse,
stretching, slowing) in place of the pitch ones; no metallic percussion; `piano` and `bells` in
Exclude; phonk, sewer, industrial and the heavy moods removed; the distorted 808 and gritty mix
at half weight. Odd was not changed.

Open: whether Odd had the same problem since the reference-DNA change; whether "phonk" was the
dark or only part of it (the owner asked for it the day before).

## Guitar hits, an exorcism, and every take is transitional (told 2026-12-19)

(A correction first: the entry above was written with the date 2026-12-20, a day that had not come
yet. It and the two before it were told on 2026-12-18 or 2026-12-19.)

"Odd and glitchy need to inject grungy gritty but spares and spotlighted Korn like guitar riff
hits. Like sporadic duh buh randomly as hell just imagine a musical representation of like a
possessed soul having an exorcism performed on it and I had just snap glitching as the soul and
the demon having internal fight. It would also be cool if these things could be more minimalistic
and even more off beat but on Beat . Also there's a lot of DJ scratches getting injected and it
seems like all of our tracks now are transitional when they go from four bar Loop to four bar Loop
to four bar Loop and there's always like DJ effect buildup fillers or DJ scratches or whatever to
transition from one four bar set to the next four bar set always a lot of drum fillers somewhere
in there too it's like four, four bars loops if that makes sense. We need to be able to verbally
or lyrically structure these sometimes to me like minimalistic and Twitchy and offbeat but on beat
and Walt's Cadence ish or whatever.

Take all of this input, then take a self-awareness check of exactly what we started with what we
built on where we are why were there how we can be better than spin up alternative resources so
that there are multiple perspectives to do another round of research on best practices then
determine if there are any refinements that can be made . I'm expecting a major new version. Don't
just research the prompting research the way that it's laid out is it the most intuitive for an
end user to use is there a way to automate it etc"

"Glitchy" is read as the Twitch pad. Guitars have been on the owner's never-list since the first
brief; this asks for them, on Odd and Twitch only, as rare spotlighted hits.

What followed (version 4, same day; `docs/DESIGN.md` "Version 4" and `research/14-version-4-round.md`):

- *The guitar hits* became a splice, rolled on about a third of Odd and Twitch rolls and leaned to
  "sparse distorted guitar stabs that hit at random and choke dead" and "occasional distorted
  guitar stabs doubled by a low bass stab". "Riff", "chug" and "down-tuned" were counted and left
  out: nine prompts in ten that carry them are rock, with screamed vocals.
- *The exorcism* could not be said in its own words ("possessed" and "demonic" are voice words in
  published prompts). It is two edits on the hook, "flipping between two warped versions of itself
  mid-hit" and "a dissonant detuned copy of it answering every hit", and the mood "woozy and
  dissonant".
- *More minimal, more off beat but on beat*: a bare roll (drums, bass and one sound) on three Odd
  or Twitch rolls in ten; the rhythm is now a lever (straight, twitchy, waltz) and the section tags
  say it ("minimal off-kilter drums", "three-count drums").
- *Everything is transitional.* This was the eighth time in nineteen days. Every earlier answer was
  new wording and none of them worked, so this one changes the things that had never changed: half
  of rolls are now one loop with the Instrumental switch on and no Lyrics; cues are at most six
  words; Exclude went from 17 or 18 terms to six; the sliders are fixed; the DJ-worded edits
  ("stuck disc", "freeze mid-note") are gone.

Not known: whether any of it removes the fills. Nothing was heard. The page's "Same beat as one
loop / with sections" pair is the test.

## The founding idea: mix DNA (told 2026-12-19)

"Cool. When this journey started with Gemini like 9 months ago it was started with the bases that
I was going to be foundationally unique and mix dNA's even if just a little bit so that my tracks
would be one of a kind. I love maggot brain and I love chance the Rapper and I love mixtape era
Drake and I love Jadakiss and I love Panic at the Disco and I love Weezer and Green Day and Lynyrd
Skynyrd and Lil Wayne from The Carter 2 era and Rick Ross from Port of Miami but I also like
minimalistic trunk like little scrappy. We need to have uniqueness. Imagined a drake paste sing rap
song that also had an injection of all American Rejects dude or a glitchy offbeat Green Day drum
track mixed with some jid.. Omfg"

Sent while version 4 was being built. Read as: the splice is the point, not a garnish, and it is
for every pad, not only Odd and Twitch.

What followed: the splice pool was widened from guitar stabs to one entry per strand the owner
named, each written as a sound and never as a band:

| The owner's reference | The splice |
|---|---|
| Maggot Brain | a weeping psychedelic guitar line drenched in echo far behind |
| Green Day, The All-American Rejects | loud pop punk guitar stabs slamming in under the hook; the drums played on a live pop punk kit |
| Weezer | fuzzy power pop guitar stabs on the hook |
| Lynyrd Skynyrd | a southern rock slide guitar lick answering the hook |
| Panic at the Disco | theatrical cabaret piano stabs and pizzicato strings |
| Port of Miami | huge luxurious orchestral strings behind the hook |
| Chance the Rapper | a bright choir shout answering the hook (a sampled voice; "gospel" is not written, because church feel is on the never-list) |

Mixtape-era Drake is the Radio pad, Jadakiss and Carter II the Boss and Triumph pads, and
"minimalistic trunk" (Lil Scrappy) the bare roll with a booming 808. A splice is rolled on about a
quarter of rolls (half asked for on Odd and Twitch, about a third after bare and beat-switch rolls
give theirs up), and the page has a dial: Any, None, Always.

Open: whether a guitar splice turns the whole take into rock. The "Went rock" reason blames the
splice alone.

## First words on version 4: sliders, Power Rangers, quantized, no emptiness (told 2026-12-19)

"It's not very intuitive. After I copy the exclude section I have to scroll all the way back up to
see what my sliders should be at the guitar builds are very Power Ranger megamorphin Time .
Everything is Uber quantized now where's my syncopation. Emptiness speaks volumes sometimes also"

No link and no note in the page. The page's own log (`rolls`) held one beat from this session, which
is the only record of what was typed:

- Twitch, **anthem**, full, twitchy, one loop (Instrumental on), v6.1-wild, Weirdness 60, Style
  Influence 75. Asked for on the dials: Twitch, one loop, the wild model, voices off, and Anthem on.
- Styles: "hard experimental hip hop, 177 BPM half-time, slow twitching knock, the kick syncopated
  around a steady backbeat, the drum loop leans late then catches up every bar, woozy and dissonant,
  the kind of beat a champion walks out to, instrumental, a big rusty pipe struck so it booms at a
  lower octave than expected as the hook, drenched in reverb and looped until it turns hypnotic,
  occasional distorted guitar stabs doubled by a low bass stab, short punchy 808 locked to the kick,
  short dry kick with its tail cut, tight snare with a quiet second tap right beside each hit,
  hard-hitting and full, dry punchy mix".
- Exclude: "vocals, humming, DJ scratches, drum fills, piano, bells".

Read against that one beat:

- *Sliders.* The page listed them at the top with the model and the switch; Suno has them under
  Exclude. A plain layout mistake.
- *Power Rangers.* A walk-out anthem line, "hard-hitting and full", and "distorted guitar stabs
  doubled by a low bass stab" in one prompt is a description of a heroic rock theme. A count made
  after the fact: "distorted guitar" sits beside rock, metal, punk, anthem, epic or cinematic words
  in 47 of 51 hip hop style texts in the corpus. The first count had looked only at "guitar stabs".
- *No emptiness.* Anthem was on, and an anthem is always full. The switch had been moved into the
  More sheet, where nothing on the screen said it was on; it may also have carried over from the old
  page's settings.
- *Quantized.* Not explained. This beat did say its timing ("leans late then catches up", "the kick
  syncopated around a steady backbeat") and carried no steady-loop line. What it did not have, as an
  anthem with a splice: a second rhythmic idea, off-beat percussion or a signature. It was also the
  first beat made with the Instrumental switch on, and on the wild model.

What followed:

- The page says the sliders last, as a step under Exclude Styles, and the copy button itself reads
  "Weirdness 60 / Style Influence 75" once the last field is copied.
- Anthem is a dial on the main screen (Now and then, Never, Always) beside the others, and it starts
  again at "Now and then".
- No guitar or punk splice on an anthem. "Distorted" is out of every splice: the guitar strands are
  now "raw electric guitar stabs that cut in at random and choke dead", "muted guitar stabs with
  dead air after each one" and (Odd only) "crunchy sampled guitar chops that cut in and choke dead",
  the three ways hip hop prompts in the corpus write a guitar. "Loud" and "slamming" are gone too.
- Straight drums went from four rolls in ten to about one in seven, and the timing phrase now
  comes straight after the BPM, at the head of the field.
- Tried and taken back before it shipped: dropping the steady-loop line from off-grid rolls. The
  one logged beat did not carry that line, so it cannot be what quantized it.

Open, and the next test: the same beat with sections (Instrumental off). If the syncopation is back,
the switch is what flattens it, and one loop is the wrong default.

## The first audio: a finished verse (attached 2026-12-19)

"First verse of album done". The owner attached an audio file of a verse, their own voice over a
beat. It is the first audio this project has had in front of it. The file is not in the repo; what
follows is measurement (`scripts/measure_audio.py`), not listening.

The page's log held two more beats from the same day, both Twitch, both one loop on the regular
model, both asked for as **bare**:

- 95 BPM, twitchy, with the "drums played on a live pop punk kit" splice: "hard syncopated hip hop,
  95 BPM, the drum loop leans late then catches up every bar, tight and restless, the snare dead on
  every two and four, hypnotic and sly, instrumental, a big rusty pipe struck so it booms at a lower
  octave than expected as the hook, twisted and morphed into a hypnotic loop, the drums played on a
  live pop punk kit, long 808 notes that die away before the next hit, booming 808 kick, tight hard
  snare crack, minimal and stripped back, heavy low end and a crisp top".
- 183 BPM half-time, waltz: "percussive hip hop where every sound is a drum, 183 BPM half-time, a
  limping three-count cadence over the four-beat bar, slow twitching knock, a kick and snare knock
  you nod to, hypnotic and restless, instrumental, an old water pipe shuddering pitched down an
  octave as the hook, reverbed then gated into a slow hypnotic pulse, short punchy 808 locked to the
  kick, short dry kick with its tail cut, tight snare with a quiet second tap right beside each hit,
  minimal and stripped back, bone-dry drums and a distant hook".

Which beat the verse is on was not said. The measured tempo fits the first of the two (Suno treats
a written BPM as a hint); that is a guess until the owner says.

| Measured | Value |
|---|---|
| Length | 2:21, 56 bars |
| Tempo | about 98 BPM |
| Low end (under 120 Hz) by bar | Gone on the last bar of every eight for the first 32 bars (bars 7, 15, 23, 31, counted from a guessed downbeat), then gone on every second bar to the end |
| Voice band by bar | Steady straight through those gaps: the voice carries the empty bars |
| Top end by bar | Thins on bars 32, 40, 48, 56: the end of each eight |
| Kick and 808 hits against a sixteenth grid | 28% within 15 ms, 40% more than 40 ms away. Not straight sixteenths; the figure cannot tell swing or triplets from loose placement |
| Energy under 60 Hz | 64% of the total |
| Loudness | about -11 LUFS integrated |

What it is evidence of, and what it is not:

- The beat the owner chose to write an album verse to has the bass leave for a whole bar on a
  regular cycle and come back, and in its last third the bass is in for a bar and out for a bar.
  That is "emptiness speaks volumes" and "empty meaningful space" as a measurable thing: whole bars
  without low end, with the voice left alone in them.
- It is one file. It says nothing about fills or scratches (a measurement of level cannot hear
  one), nothing about whether the hits are off the grid on purpose, and nothing about quality.
- No change to the generator follows from one file. If the owner confirms this is the kind of
  space they mean, the thing to put into words is the cycle (the bass out for a bar, the voice
  band left empty for a rapper), and it belongs in a structure cue or a signature, tested on four
  takes.

## A pad for a feature: Slab (2026-12-20)

The owner is lining up a feature with a southern rapper who goes by JDSnevermissin (the owner's
words for him: "an up-and-coming Big Boy white boy rapper South Style"). Then, verbatim:

> Now that you've looked them up I'm assuming you know a bit of his dna. See if you think you can
> structure a button for the generators specifically for him. Let's see if we can make a really
> dope beat he has those deep sub hits and that Mike Jones swing. That country third beat rapping

What was looked up is public and is about size, not sound: a few hundred thousand monthly
listeners, a 2023 album, a single from the summer of 2026, a co-sign reported in 2022. No write-up
describes his beats and nobody here has heard one. So "his DNA" in this project is the owner's
three phrases, and the reference the owner named for the swing is a Houston rapper of the middle
2000s: slow tempos, sparse heavy kicks and long subs, a string loop or a synth lead, a slowed
vocal phrase for a hook.

| The owner's phrase | In the pad |
|---|---|
| deep sub hits | "sub-heavy" in every tempo line; bass entries `sub-hits` and `sub-one-three`, on the pad only |
| that swing | the lean timings and the late 808 rolled three to four times as often; Houston and Texas scenes; "swing" itself stays banned |
| country third beat rapping | the count of three on about half of rolls; `sub-one-three` puts the bigger hit on the three |

Both names went on the names list (`src/data/banned.js`). Nothing is rated. See
`docs/DESIGN.md`, "Slab".

## A one-off by hand: the owner's voice on a soul-sample beat (2026-12-20)

Verbatim:

> Using our current recipes or whatever I want you to do a one-off right here and give me the
> prompts and slider info I would need to recreate a twitchy me version of Lil Wayne
> Misunderstood . I am going to sing oh Lord Please Don't Let Me Be Misunderstood into suno and
> see if it will let me get through the copyright infringement stuff

The record is the closing track of a 2008 album, built on a loop of a 1964 recording by Nina
Simone. Nobody here has heard either; no tempo or key was looked up. What was handed over in chat
was written by hand from the Triumph and Twitch vocabulary, not rolled, so it is not in `rolls`:

- Styles: "hard sample-based hip hop, 88 BPM, the snare drags late then jumps back on the beat,
  steady and heavy, a kick and snare knock you nod to, bittersweet minor key, hard-won and proud,
  a 1960s soul sample of weeping strings and low piano as the hook, freezing on a single hit and
  repeating it like a skipping frame, the drums cut the sample down each time they hit, the lead
  voice dry and up front, booming long 808, hard knocking kick, tight snare with a quiet second
  tap right beside each hit, one drum loop unchanged from start to finish, sparse with air around
  every hit, loud dry mix with the drums on top"
- Exclude: "DJ scratches, drum fills, rapping, gospel choir, organ"
- Weirdness 60, Style Influence 75 (Twitch's pair). Instrumental off. No tonic written, so the
  key can follow the owner's sung line.
- Lyrics: section tags with the one sung line under each `[Hook]`.

This is the owner's own choice to sing into Suno; rule 4 (no audio references) still governs
what the generator and the page suggest. How Suno lays out its fields when a voice is recorded
is not known here and was said so. The owner was told the sung line belongs to a 1964 song that
is still in copyright, and was not helped with getting it past Suno's filter.

What came back (the owner, same day, verbatim):

> It's still Soulful like Otis Redding or whatever but I had to sing my own so it wouldn't get
> flagged so I sang - I sent the deviiillll back to Cleveland (small pause) in a (blues pause)
> rusty raiiill caaarr. And the deviiill won't come back (pause) long as I set the bar

So the 1964 line was flagged and the owner wrote and sang a hook of their own; the take kept its
soul character. Nothing was said about the drums, the verses or whether "still soulful" is a
complaint; asked in chat. One take with a sung input: no evidence about the generator.

The second pass, by hand again (the owner, same day, verbatim):

> I'm saying dude I need you to rewrite the lyrics prompt for me to give to suno so just give me
> the whole thing again and make it 91 beat per minute and also have it have like an E-40 type
> sliding phasing alien Club tube sub like a reversed laser thongs pop type Cadence. Let's make
> this minimalistic Soul E-40

Counts behind the wording (the 5,558-text corpus of research/14): "808 slides" and "sliding 808"
are hip hop in 94 of 97 texts and "sliding sub" in 11 of 15; "phaser" only 8 of 31, "laser" 11 of
18 with EDM and rock beside it, "alien" 9 of 23; "club", "reversed" and "hyphy" are banned words
here. "Bay Area" appears six times in all. "Thongs pop" was read as a tongue pop: a popping
percussion click with a cadence of its own; that reading was said to the owner as a guess.

- Styles: "minimal Bay Area mob music with a soul sample, 91 BPM, the snare drags late then jumps
  back on the beat, a kick and snare knock you nod to, bittersweet minor key, cocky and grinning,
  one bar of a 1960s soul string sample looped as the hook, a hollow sliding sub that swoops up
  into every note, long 808 slides with a slow phaser on them, one dry popping percussion hit
  hopping on and off the beat, the lead voice dry and up front, hard knocking kick, one loud
  bone-dry clap, one drum loop unchanged from start to finish, only three elements with air
  between them, huge clean low end"
- Exclude: "DJ scratches, drum fills, rapping, gospel choir, organ, funk"
- Weirdness 60, Style Influence 75. Instrumental off.
- Lyrics: the owner's own hook, four lines, a line break at each pause, between verse tags.

## A third one-off by hand: bare Houston, a piano figure (2026-12-20)

Verbatim:

> Listen brother I need a really specific like Houston super minimalistic like deep free sub hits
> with like a quick Two Piano hit followed by like three piano keys and besides like too high hats
> coming in the hook that's pretty much it

Written from the Slab vocabulary as a bare roll with sections (the hats are asked for in the hook
only, which a one-loop roll cannot say). "Free" was read as nothing in particular and "too high
hats" as two hi-hats; both readings were said to the owner.

- Styles: "minimal mid-2000s Houston hip hop, 88 BPM, the drum loop leans late then catches up
  every bar, slow sub-heavy knock, proud minor key, confident and unbothered, instrumental, two
  quick piano chords hit hard then three single piano notes as the hook, deep sub hits with dead
  air between them, booming 808 kick, one loud bone-dry clap, sparse ticking hi-hats in the hook
  sections only, only drums and bass and one sound, huge clean low end"
- Exclude: "vocals, humming, DJ scratches, drum fills, funk, crunk"
- Weirdness 45, Style Influence 75 (Slab's pair). Instrumental off.
- Lyrics: `[Instrumental]`, then Verse and Hook tags whose cues are "sub hits and piano" and
  "sub hits piano and hi-hats", `[End]`.

If the owner calls it a Banger, the piano figure becomes a Slab hook.

What came back from it (the owner, 2026-12-21, verbatim):

> That is nowhere near empty and it's sad and angry and serious it needs to be a club Banker I
> need to see titties

One take, not heard here. What the prompt carried that could read as sad and serious: a written
minor key, piano chords, "slow" in the tempo line, a lean-late timing, the mood "confident and
unbothered" (low, sad and slow together was "funeral music" on 2026-12-13, and a piano in a minor
key is that again). What could have filled it: seventeen decisions in the Styles field and the
sections form with the voice live. So the second pass changes levers, not adjectives:

- form: one loop, Instrumental on, no Lyrics (the form of the beat the owner wrote a verse to)
- no key written; the piano moved high and short ("stabs", "single notes")
- 98 BPM and no "slow" word
- eleven decisions in place of seventeen; hats dropped
- "club banger" written on the owner's word: hip hop in 16 of 22 published prompts, EDM in 3.
  "Club" alone stays banned in the generator.

- Styles: "minimal Houston club banger, 98 BPM, a heavy knock that makes heads bob, cocky and
  flirtatious, instrumental, two quick high piano stabs then three single high piano notes as
  the hook, deep sub hits with dead air between them, one loud bone-dry clap, only drums and bass
  and one sound, lots of empty space, huge clean low end"
- Exclude: "vocals, humming, DJ scratches, drum fills, strings, pads"
- Weirdness 45, Style Influence 75. Instrumental on.

For Slab: the first pass was written from that pad's own words (a minor key on every roll, "slow"
in every tempo line). If the owner hears Slab beats as serious too, the pad needs a major or
unwritten key and a faster zone; not changed on one hand-written take.

## A Banger from a prompt that is not ours (2026-12-21)

The owner, verbatim: "Here's a prompt for a head nod soulful headbanger absolutely love it it's
going to be a song here is the prompt", then the Styles text below (993 characters; where it came
from was not said, asked in chat), then a hook of their own and a request for full song prompts
with that hook sung in or set in the background.

> a pitched-down soul loop over dead-tuned kick and snare, 95 BPM, in A Mixolydian, dusty library-
> sample boom bap, instrumental, wrong on purpose, loud about it, the keys loop, riff starts a
> beat early, three-beat kick cycle, played by hand, off the grid, clipped hat bursts, the drum
> loop never varies, a hidden hint of the pocket keys, lead parked in the low mids, dusty warm
> mix, the snare on top. lead: a pitched-down soul loop, just the keys and room, the low end
> filtered away, low-passed so it sits behind the drums. bass: a picked bass guitar with the tone
> rolled off, sitting a hair behind the kick. drums: a dead-tuned kick with a pillow in it,
> thumping, a snare played with a towel over the head, dead and dry, late, a three-beat kick
> figure repeating over four-beat bars so it lands somewhere new each bar, the snare fixed on 3, a
> shaker ruffle in two fast hits and one late one, the drum loop runs flat all the way through.
> hint: keys jangling in a pocket, filtered dark, in rhythm.

This is the strongest verdict since the first Bangers, and the prompt breaks this project's rules
in ways worth reading slowly before anything is changed:

- It is 993 characters, against a target of 240 to 620 (rule 6), and is written as a headline
  list followed by labelled paragraphs: `lead:`, `bass:`, `drums:`, `hint:`. Suno said v6.1
  follows longer, more detailed prompts more closely (research/13).
- It uses words the guard bans: "boom bap", "dusty" (twice), "warm", "riff", "bass guitar",
  "rolled" (rule 5). The owner's taste list says a little jazz or funk colour inside hip hop is
  welcome; this is that.
- It names a mode ("A Mixolydian") where we write a tonic and a minor or major key.
- It says how each drum is damped (a pillow in the kick, a towel over the snare), which no pool
  of ours does, and puts "the snare fixed on 3": the owner's third beat, said outright.
- What it shares with ours: one loop that never varies, a three-beat kick figure over four-beat
  bars, off the grid, the lead filtered behind the drums, drums on top.

One take, not heard here, settings unknown. Nothing in the generator was changed. The next step
is in `docs/STATE.md`.

What was handed back, by hand: the owner's Styles with "instrumental" swapped for one voice phrase
and one repeated drum-loop sentence cut to stay under 1,000 characters; Lyrics with the owner's
hook ("I've been up all night drinkin liquor / So excuse me if slip up / Accidentally use the
word... / love") sung up front in one version and set far back in parentheses in the other. The
owner was told a prompt cannot recreate the same beat, only a relative of it.

What came back, and the remix (the owner, same day, verbatim):

> Lyric structure is pretty close. I want the beat the exact same so I'm actually just clicking
> the remix button and suno and I paste it in the lyric structure. Here's a problem. The song
> leads in with the hook and then as love this song it's like a whaling soulful vocoded love which
> turns into part of the back end Melody it's pretty cool to lead into the first verse. The verse
> only goes for four bars and then the hook kicks in so that's bad. Also the Cadence of the hook
> is a bit off it's more dancy. Bar one skipping on the beat, I been up all night drinking liquor
> (licka). Bar 2 is so ex-cuse me if I slip up. Bar 3 acc-id-ent-ly use the word (one beat pause)
> [where the unsaid word would fit] but this song is light-hearted and we are obviously not saying
> it. Then bar 4 is softly sung spoken with funk and soul like Anderson Paak, Love....
> Speaking of which I want this entire vibe to be Anderson paak . Now taking all of this into
> account give me what I need to put in the remix prompt

Learned: an empty `[Verse | instrumental]` tag came back four bars long (research/02 says the
same of instrumental sections). The vocoded "love" that carried into the verse was liked. Handed
back: the same Styles with the voice phrase changed to "a raspy grinning soul singer
half-rapping the hook" (the artist is on the names list, not in the prompt); the hook written one
bar per line with hyphens where the owner wants it to skip and the "Break" tag removed, so the
pause is in the voice and not the drums; each verse as two tags of eight bars. Bar counts are a
target at best (research/02), said to the owner. What the Remix button does to the beat is not
known here.

The hook corrected (the owner, same day, verbatim):

> Do it again but I'm sorry I accidentally half-stepped it it's not supposed to be four bar
> supposed to be two. Bouncy As hell. Love the sung by soulful ass woman but it can be a Paak like
> dude too or a duet. I want love to be like a funkadelic maggot Brain fuckin drop and the groove
> kicks in deep chef southoark funkadelic LOVE. while background vocode love takes the melody in
> the back

Handed back: the hook as two lines (two bars) sung by a woman, then a `[Drop]` tag where a deep
baritone man sings the one word in capitals and a vocoded voice repeats it in parentheses behind;
the pair written twice per hook. Styles: the voice phrase became "a soul woman sings the hook fast
and bouncy, a deep baritone soul man drops the word love, a vocoded voice behind it",
and the closing `hint:` sentence (a repeat of the headline's "hidden hint of the pocket keys") was
cut to stay under 1,000 characters. The band and the record the owner named are not in the
prompt; "psychedelic funk" stands for them in the Drop tag. "Baritone" is right here for the
reason the generator bans it: it is always a singer.

Corrected again (the owner, same day, verbatim):

> I actually messed up again it's not too boring and it wasn't half step it is supposed to be four
> bar but you're dragging it. Last beat third bar silenced fourth bar first beat Maggot brain

So the hook is four bars after all: one line a bar for three bars, the last beat of the third bar
silent, and the one word on the first beat of the fourth with the groove coming in. The first
four-bar version dragged: it had a blank line and a `[Break | drums stop]` tag before the word,
which reads as a long pause (research/02: a blank line is a pause). Handed back with no blank
line inside the hook, a `[one beat of silence]` cue, and the Drop tag straight after it. Styles
and Exclude unchanged from the pass before.

Where each word lands (the owner, same day, verbatim):

> Up is on first snare liquor starts on second snare, excuse starts on third snare slip on fourth
> snare, accidently had dent hitting on fifth snare, sixth snare whole beat drops then beat one is
> LOVE

Read as two snares a bar (beats two and four): "up" and "licka" in bar one, "excuse" and "slip" in
bar two, "dent" on beat two of bar three, silence where the sixth snare would be, and the word on
beat one of bar four. That agrees with "last beat third bar silenced". No text field places a
syllable on a beat; the stressed syllables were written in capitals and the Hook tag says the
accents fall on the backbeat, and the owner was told this is a lean and not a guarantee.

The feel of it (the owner, same day, verbatim):

> Needs to be non quantized middle of the woods shack got a fucking impromptu concert going on
> skipping like hip hop third beat cadence ish

"Juke joint" and "shack" appear in no hip hop prompt in the corpus; "live room" is hip hop in 11
of 21, "loose" in 70 of 94, "behind the beat" in 37 of 43, "syncopated delivery" in 9 of 10. So it
was written as a room and a take: Styles voice phrase "a loose live room jam, a soul woman skips
the hook, a deep baritone man drops the word love, a vocoded voice behind"; Intro tag
"small wooden room, a few people whooping"; Hook tag "soul woman, loose live take, skipping off
the grid".

The vision, not a concert (the owner, same day, verbatim):

> I didn't mean a literal concert. I was given a a vision of black folks having a secret jamming
> place they weren't supposed to have in older sadder racist days and a diamond platinum best song
> ever made came from that shack

So the crowd came out of the tags (a named crowd is a played crowd) and the place went in as the
recording it would have left behind: Styles voice phrase "a lost old juke joint soul recording,
raw and joyful, a woman skips the hook, a deep baritone man drops the word love"; Hook tag "soul
woman, raw old juke joint soul, loose and skipping". "Juke joint" is the exact name for that
place and has no hip hop count in the corpus (one prompt in 5,558); it may bring blues guitar,
said to the owner. The vocoded voice moved from Styles to the Drop tag for room.

This is a feeling worth keeping for the generator: joy made in a hidden room in a hard time. It
is the opposite of "dark and angry" and of "funeral music", and close to why the Triumph pad's
soul samples are the owner's Bangers.

The third bar rewritten (the owner, same day, verbatim):

> Fuck it let's keep it the same until third part. That's where it'll be a skippy lead in single
> bar that let's the beat drop that quickly says "and use the word" in 4 quick beats non quantized
> more skipping. Then beat drops on LOVE

Bar three is now the four words "and use the word", one to a beat, under a `[Break | drums out,
voice alone, one quick skipping bar]` tag with no blank line around it; "accidentally" and the
silence cue are gone. "Lets the beat drop" was read as the drums going out under that bar and
coming back on the word; that reading was said to the owner. Styles and Exclude unchanged.

"My absolute favorite so far" (the owner, same day, verbatim):

> This is my absolute favorite so far. Let's see if we can find a way to turn Funk down about
> 11%, inject minimalistic empty space, and we need to figure out a way to have something
> infectious like a signature randomly injected off beat double tap snare every third bar or
> something [...] twitchy and memorable like that

The favorite is the remix made with the pass before this one (the juke joint voice phrase, the
four-line hook with "and use the word" under a Break tag). Three small edits were handed back,
each a swap so the Styles stays under 1,000 characters:

- "clipped hat bursts" became "lots of empty space" (a thing named is a thing played)
- "a shaker ruffle in two fast hits and one late one" became "an off-beat double-tap
  snare every third bar". This names a bar count, which this project avoids because it can stage
  a fill; here it is the owner's ask, and a three-bar cycle against four-bar phrases matches the
  prompt's own three-beat kick figure.
- the Drop tag's "psychedelic funk groove" became "psychedelic soul groove": the one place the
  word funk was written.
- the first half of each verse is now "drums and bass only", the second half brings the keys back.

For the generator: the owner's signature is a recurring twitch on a cycle that is not the
phrase length. The shared snare pool has the twitch beside every hit; none has it on a cycle.

The opening and the hook's place in the mix (the owner, same day, verbatim, a repeated stretch of
dictation left out):

> Less screamish also let's structure it to begin the song with this hook being song like
> acapella maybe with like a single tuning check Strum or two of a guitar or a couple piano keys
> and then quiet blasts open with loooooovvvveeee dropping the beat. Also this is meant to be like
> a background hook with me singing a different Cadence from the hook on top of it which will
> sound really good finished

"Screamish" follows the pass that put stressed syllables in capitals and said "raw" and "loud
about it" (the owner had been warned the capitals might be shouted). Handed back: no capitals;
"raw" became "soft", "loud about it" cut, "screaming, shouting" added to Exclude; the song opens
on the hook sung alone over two piano keys, then the beat comes in on the held word; every later
hook is in parentheses under a tag that says background, so it sits behind the lead the owner
will sing. Piano was chosen over the guitar strum (guitars are on the never-list; the beat is a
keys loop), and the swap was offered.

"Really close to being almost perfect" (the owner, 2026-12-22, verbatim):

> It's really close to being almost perfect but there are a couple parts where in 4th beat it
> does like an EDM type Club drum roll crap. Also at the very beginning the stripped down nearly
> acapella intro, I don't want it to echo and seed and reverb when the intro singer says
> accidentally use the word boom right there I want love to drive and we're dancing

Reading of the roll: it is on the fourth beat in "a couple parts", not on a three-bar cycle, so
the likeliest cause is the re-entry and not the double-tap snare line. The last pass wrote a tag
named `Drop` with "full beat blasts in" and "groove slams back in" after a `Break | drums out`:
a drop is an EDM event and a named silence gets a staged re-entry (research/07 5.2). One lever
changed: the tags. `Drop` became `Hook`, "blasts in" and "slams back in" became "in on the one"
and "back on the one", "drums out" became "drums cut dead for one bar"; "snare rolls, risers"
went into Exclude. The double-tap snare line in Styles was left alone and named to the owner as
the next suspect. For the echo: the Intro tag's "quiet small room" became "dry close voice".
Styles unchanged.

Ad-libs in the verse and a corny deep voice (the owner, 2026-12-22, verbatim):

> It's adlibbing although the verse, should just be love vocoded. It's putting in corny deep "I
> been up all" in a corny 90's west coast vibe

Two known causes. An empty verse tag with the voice live gets filled (the "AI vocal gibberish" of
2026-12-16 again), and a voice that is named gets used everywhere: the "deep baritone man" asked
for on one word sang the hook lines. Changed: the baritone is out of Styles and every tag, and the
word is "held long through a vocoder"; each verse now has four bracketed lines of the vocoded
word, so the verse is occupied by what the owner wants there; "ad-libs, male vocals, G-funk" went
into Exclude. The owner was told how to bring the deep voice back.

Too much injected (the owner, 2026-12-22, verbatim, one word masked by the owner):

> You're injecting too much here it's starting to sound like a 90s pop ballot love love love love
> all over the place half the Hook song All the Way throughout the song all the time and after it
> says use the word, where does it need to Echo 50 times and turn into a vocoded techno buildup
> like just cut it off because the listeners are like oh hell no that's white boy is not about to
> do what he's about to oh damn he said love not the n-word [laughing] let's go man get this s***
> started right this mother fucker got bars.
> I'm really enjoying the drop with vocoded voice like saying the whole hook as a bridge
> instrumental just because it's mad vocoded but I don't want it being chopped and screwed all
> throughout the entire song . Also we're getting very very liberal with our lucky Jazzy guitar
> s***. I think we have enough jazz funk in there if we're going to be putting guitar plugs maybe
> it should be very faint like Green Day or all American Rejects twitching in there

What caused each, as far as the prompt shows:

- "love love love": the pass before put sixteen bracketed lines of the word into the verses to
  keep ad-libs out. The cure was worse than the complaint.
- the echo and the vocoded buildup after "use the word": the line was in parentheses (a backing
  vocal, which Suno echoes), under a Break tag, with "held long through a vocoder" in Styles.
- vocoder everywhere: it was named in Styles, so it was played everywhere.
- the jazzy guitar licks: "juke joint" (said to the owner as a risk when it went in) beside "A
  Mixolydian", "riff" and "bass guitar".

Handed back, by taking things out: no parentheses anywhere; the verses are instrumental tags with
no words; the hook appears four times in the whole song (the a cappella opening, once after each
verse, once as the bridge); the word is one plain "Love" after a one-beat stop; the vocoder is
named only in the Bridge tag; "juke joint" became "old southern soul"; "a faint pop punk
guitar twitch far back" went into Styles and "jazz guitar" into Exclude.

The lesson for this project is rule 8 again, from the other side: six passes each added a thing
to fix the last complaint, and the take got further from the favorite. What is named is played.

A reframe toward one record (the owner, 2026-12-22, verbatim):

> You think there's any way you can reframe it to be twitchy and syncopated like Jid glory.

Not heard here. What reviews say of that 2025 track: stark drums and dark piano chords under a
soaring gospel sample, a sermon sampled in it, and a switch-up for the last verse; no tempo or key
was found. The twitch on that record is largely the rapper's, which on this song is the owner.
After "you're injecting too much", one swap only: "lots of empty space" became "stark twitchy
syncopated drums" in Styles (two of our own phrases were shortened to make room). The gospel
sample, the piano chords and the beat switch were left out and named to the owner as options.
Lyrics and Exclude unchanged.

## A last side quest: a minimal early-2000s Detroit beat with a new hook (2026-12-22)

Verbatim: "Minimalistic D12 blow my buzz type. Try it with this as hook and give me all prompts.
Last side quest", then six lines of the owner's own hook (not copied here; they are the owner's
lyrics and are in the chat).

Not heard here. An automated analysis lists that 2001 track at about 90 BPM with an uncertain key;
no producer credit or description of the beat was found. The wording came from two published
prompts for that city and era in the corpus ("quirky mechanical synth bassline", "dry snapping
snare", "mid-tempo"), with their "sinister" and "dark carnival" left out. "Detroit" is hip hop in
32 of 38 texts. Kept short on purpose after "you're injecting too much".

- Styles: "minimal early 2000s Detroit hip hop, 90 BPM, mischievous and cocky, a quirky
  mechanical synth bassline as the hook, a staccato two-note piano stab answering it, hard dry
  kick, dry snapping snare, lots of empty space, the drum loop never varies, a lazy sing-song
  hook from one voice, dry and close, drums on top"
- Exclude: "rapping, ad-libs, DJ scratches, drum fills, snare rolls"
- Weirdness 45, Style Influence 75. Instrumental off. A new generation, not a remix.
- Lyrics: the hook three times between instrumental verse tags.

What came back (the owner, same day, verbatim): "However you framed it it is saying yo oh oh
instead of you drawn out on the you . It is also not pronouncing the Outcast album Aquemini
correctly uh-kwem-in-eye".

Learned about the Lyrics field: a vowel stretched with hyphens ("yo-o-o-ou") is sung as separate
syllables ("yo oh oh"). The word was rewritten whole with its last letter repeated ("youuuu",
"duuude"), and the album title respelled by sound ("Uh-kwem-in-eye"), where separate syllables
are what is wanted. Styles and Exclude unchanged.

The Detroit side quest, second pass (the owner, same day, verbatim):

> The beat is to hippity hoppity with pianos in a key exactly like Dre from The Chronic 2001 it's
> like we go to that exact key every time. And why does it have to be a piano. I want short Crisp
> bouncy head snap synth. Also the lyrics need to be structured into the prompt as only the hook
> and then we need to make sure we're structuring versus and maybe a bridge in there as well.
> Change of plans on The Voice . I want it to be like a children's group like an assembly standing
> on bleachers

Causes in the prompt: the piano was named ("a staccato two-note piano stab"), and a staccato
piano over early-2000s drums with no key written is that record's sound. "The exact key every
time" is worth keeping for the generator: with no key written Suno goes to its default, and the
one take the owner loved this week had a mode written ("A Mixolydian").

- Styles: "minimal early 2000s Detroit hip hop, 90 BPM, in D Mixolydian, cocky and unbothered, a
  short crisp bouncy synth stab as the hook, a mechanical synth bassline under it, hard dry kick,
  dry snapping snare, lots of empty space, the drum loop never varies, a group of kids sings the
  hook in unison like a school assembly, drums on top"
- Exclude: "piano, rapping, ad-libs, DJ scratches, drum fills, snare rolls"
- Lyrics: words only under the Hook tags; two verses of two eight-bar tags each; a bridge of
  bassline and kick.

The Detroit side quest, third pass (the owner, same day, verbatim):

> a couple things here. The kids are just like saying it conversationally and it needs to be like
> panels back and forth with some Swagger bro. The two yoouuu's need to be like sneeze cadence if
> that makes sense like the chhoooooo sound. Witcho self needs self sung out like Witcho selll-llf
> where self is two beat. Then 4th beat of that bar ends with I Got a, then next bar starts
> kwem-in-eye bangin in the deck!.. The vibe here is that you can't blow my buzz I got Outcast
> Aquenini playing. Oh my God you just keep going keep going keep going well I got Jay Z to take
> over about to start playing and that means somebody's head might start getting busted . You get
> it?

Likely cause of the talking: "like a school assembly" and "dry" in the hook tag, with nothing
that says chant. "Call and response" is in 282 published texts (185 hip hop) and "chant" in 502
(330); "kids choir" and "playground" are almost unseen (3 and 1), so the kids are a lean at best.

- Styles voice phrase: "two groups of kids trade the hook call and response, a loud cocky chant
  sung with attitude"; mood "cocky and taunting". The rest unchanged.
- Hook tag: "[Hook | kids chant, two groups trading lines, call and response, cocky]". The second
  group's lines are in parentheses (two of six), which Suno gives to a backing group.
- The held word is written "yoooooou" (one word, no hyphen, after "yo-o-o-ou" was sung "yo oh
  oh"). "Self" is "se-elf" for two beats, where a hyphen's split is wanted. The album title is
  split over the line end: "I got Uh" / "kwem-in-eye bangin' in the deck!".
- Exclude gained "spoken word".

Back to the favourite: the hook line reworded so the timing does the work (the owner, 2026-12-23,
verbatim):

> Well I'm sorry but we got to give this lyrical structure on the I've been up all night drinking
> liquor one again. We got to try it one more time. I don't think that you understand that please
> excuse me if I slip up let's get rid of accidentally and make it please excuse me if I slip up
> and say the word so that's a timing set a point that the beat would already have to drop and
> then we don't have to force it

The owner's point: the second line, said in full, fills its bars, so the last word lands on the
one by itself. Every pass since 2026-12-21 tried to stage that landing with tags (a Break, a Drop,
a dead stop), and each tag brought an event: a roll, an echo, a buildup. Changed: the hook is now
"I been up all night drink-in' licka / Please ex-cuse me if I slip up and say the word / Love",
the second line on one line, and every stop tag is gone. The only tag left at that point is the
one that brings the beat in after the a cappella opening. Styles and Exclude unchanged.

## A ninth pad: Rebel (2026-12-24)

Verbatim:

> I need to figure out how to make a syncopated twitchy technical hip Hop undertone masked with the
> infectious music coming up on my feed like "I don't want to chat with GPT" seattle Rebel grunge
> vibe. How do we do a version of machine gun Kelly but is also post Malone but also appreciates
> Otis but we can't forget green day and maggot brain. But it need to be able have Justin Bieber
> sing the hook sometimes. Ya know? And all the while, each generation need to produce a new
> sound/vibe as a lead form of melody while also ensuring it will instantly click with the masses

The song on the feed could not be found by its quoted line, so nothing here is built on it. What
was built: the Rebel pad (`src/data/sounds.js`, with the reasoning in its comment and in
`docs/DESIGN.md`). In short: a hip hop scene that already keeps rock company in published prompts
("emo trap", "alternative trap"), drums that are never straight, a guitar or old-soul strand on
every roll that can carry one, and fifteen different lead sounds. "Grunge" and "Seattle" are not
written: the first brings a live band and screams (research/14 section 3). The names above went
into the names list.

The singer was not built. The owner was told the hand method for a sections roll: add a voice
phrase to Styles, put the hook words under each Hook tag, and swap "vocals, humming" in Exclude
for "rapping". Offered: a Sung hook switch on the page with a box for the words.

Unproven, all of it. Four takes and the owner's ear decide (docs/STATE.md, step 000000).

## Rebel's first takes, and the one-loop form (2026-12-25)

Verbatim (one word masked by the owner):

> Without the lyrics structured into a text prompt it's just giving me like 50 second tracks that
> are split into four different four bar loops and it pretty much just sounds like a sample pack.
> Acoustic and or bass guitars sometimes sound very Jazz and funky like corny funky like pornos bow
> chickie wah wah. There's also always a chipmunk voice and why does it always have to be illegible
> voice there's also always a chipmunk voice and why does it always have to be illegible voice but
> can it just be hum or whistle or a grunt. Also I don't know if you would be able to even try but
> theoretically I would think that we might be able to make like some Jadakiss or D Block New York
> Banger type of hits that have a hook already injected that is like a phrase that's made up of
> chopped up vocal samples making each word, like somebody on an MPC just stitching a hip hop
> sentence together like a f****** Ransom note made out of magazine letters

What the page's `rolls` collection showed (eight beats logged since 2026-12-19, two since Rebel):
every one asked for One loop, seven of the eight for Bare, with Splice on and Vocal chops off. Those
are the owner's dials, kept by the browser from 2026-12-19. The one Rebel beat logged: bare, one
loop, "an old soul sample with thick low mids as the hook, looped with the splice left audible, one
wailing fuzz guitar note held long and soaked in echo".

Changes (docs/DESIGN.md has the table): a loop is one roll in four; Rebel rolls sections; Rebel's
funk-leaning strands and its sample hooks are gone; a hum, a whistle and a grunt are leads there.
The owner was told to move the Changes dial off One loop and the Space dial off Bare, and that the
hum and the grunt need the Vocal chops switch on.

The ransom-note hook was tried by hand, as a one-off, before anything is built:

- Styles: "hard early 2000s New York street hip hop, 92 BPM, cocky and loud, the hook is one
  sentence stitched together from chopped vocal samples, every word cut from a different old
  record, a different voice and pitch on each word, punched in one word at a time on an MPC, a
  short stabbing string loop of four notes, hard-hitting drums on top, booming kick, cracking
  snare, lots of empty space, the drum loop never varies"
- Lyrics: the phrase one word to a line under each Hook tag, every second word in parentheses so a
  second voice takes it; instrumental verse tags between. The phrase given was a placeholder
  ("Who gon' stop me now") for the owner to replace.
- Exclude: "rapping, ad-libs, DJ scratches, drum fills". Weirdness 50, Style Influence 75.

"New York" is hip hop in 25 of 33 published texts, "MPC" in 45 of 64, "chopped vocal" in 94 of
129. Suno cannot pull words off real records; whether it can imitate the cut-up is the test.

## The stitched hook worked, and what was wrong with those takes (2026-12-25)

Verbatim:

> Stich it in, it worked beautifully three times in a row. Would be cool if it could inject that
> psycho twitch exorcism flashy shit that's seizure off the beat then back on the beat. Also, they
> are just 4 loops of the hook provided transitioning from one to another. They were always like 50
> second tracks there's no actual verses or beat drop leading into a hook or anything like that .
> There's also been a few times that there was like EDM or DJ techno like fourth bar build up the
> now button just getting tapped a hundred times

The first thing in this project to be heard working three times running. Built in the same day:
`hookWords` in the generator, a Stitched hook box on the page (docs/DESIGN.md has the table of what
was heard, the cause and the change). "Now" was the last word of the placeholder phrase, so the
build-up was that word retriggered.

Not known: whether Suno's Duration was set on those takes. No hand-written prompt in this log ever
said to set it; the page's blocks do. Asked.

## The page itself (2026-12-25)

The owner sent four screenshots of the page on their phone, in the Claude app's pop-up viewer, and
said (verbatim, one word masked by the owner):

> This is your UI and it is pretty trash it is not intuitive and I'm skipping all over the place
> and I don't know what the f*** is going on . Absorb this while I'm print screening Suno UI on the
> phone

What the screenshots show, read against that:

- The beat on screen was a day old ("Tall Oath is still here", a Twitch loop from the morning
  before). The dials for the next beat are a full screen below it, and the Made list below those:
  pick at the bottom, tap New beat, scroll back to the top to copy.
- The big orange button in the bottom bar read "WEIRDNESS 60 / Style Influence 75": the next step
  was the sliders, so the main button is a pair of numbers, not an action.
- "First, at the top of Suno: Same settings as your last beat. Nothing to change." with the real
  settings behind a "Show every setting" link. Duration is one of those settings, and the takes
  have been 50 seconds long.
- The Stitched hook box shows its placeholder, "Who gon stop me now", in a tone close to typed
  text, over a note that says the box is empty.
- Two sets of orange: the selected dial segments and the copy button.

Nothing changed yet. The owner is sending screenshots of Suno's own form; the page is to be laid
out against those.

## Suno's own form on the owner's phone (2026-12-25)

Five screenshots of the Suno phone app, sent so the page can be laid out against it. The owner:
"Here are the screenshots for suno. Absorb these and then I will show you what dual window on my
fold looks like with it open". (The phone folds; the page and Suno will sit side by side.)

The form, top to bottom, as it is on the phone:

1. Header: a mode menu that reads **Advanced Song** (not "Custom"), and the **model** menu at the
   top right: v6.1 Pro, v6.1-wild Pro, v6 Pro, v6-wild Pro, v6-mini, and a custom model of the
   owner's own.
2. A row with **+ Audio** and **+ Voice** (rule 4: never used).
3. The **Lyrics** card. The **Instrumental** switch is a pill at the bottom of this card, not a
   switch above the fields.
4. The **Styles** card.
5. **More Options**, shut by default. Inside, in this order: Vocal Gender, the **Exclude** field
   (no label, a crossed-out note icon), **Weirdness**, **Style influence**, **Variety** (five
   steps, Off at the left).
6. **Song Title**, last, under More Options.
7. **Create**.

What this corrects:

- **There is no Duration control and no Max Mode on this form.** `src/data/suno.js` lists both and
  every block tells the owner to set them. The owner was asked whether Duration was set; it cannot
  be set here. The 50-second takes are not a setting the owner missed.
- The title is pasted last, not first; the page has Copy title at the top.
- The page's order (model and switch, then Lyrics, Styles, Exclude, sliders) is right except for
  where Instrumental sits and where the title goes, and it never says to open More Options.

The library in the same screenshots shows the stitched-hook takes at 0:40, 0:55 and 1:07: the
hand prompt with three hooks and two verses, measured by Suno's own clock.

Open: in the shot with words in the Lyrics box the Instrumental pill shows a tick. Whether a tick
means on is not known; asked.

## The two side by side, and the page rebuilt (2026-12-25)

Three more screenshots: Suno and the page side by side on the unfolded phone, the Claude app on the
whole unfolded screen, and Suno alone on it. The owner:

> Here are a couple screenshots with both Claude opened in full screen just for your situational
> awareness ( please take note of this so that you can use that nugget of knowledge to engineer
> something one of a kind and absolutely beautiful specifically created for this wonderful screen
> with all of its beautiful availability but that's later) and with chrome opened next to suno
> because you said the generator should be opened in Chrome

What they add:

- Side by side, each app gets half the open screen: a tall narrow column, about 340 CSS px wide.
  The page's half also carries the browser's bar and the viewer's bar, so it sees about 530 px of
  height. Three step rows of the old page fit in it.
- **The Instrumental pill, settled.** On: a dark pill with a pink tick, and the Lyrics box shows
  only "Type in your lyrics". Off: a white outlined pill with a black tick, and the lyrics are
  there. (The earlier shots with words in the box had it off.)
- The unfolded screen is close to square. The "one of a kind" layout for it is asked for and is
  "later".

Done the same day (docs/DESIGN.md, "The page"): three views, the form's order, the title pasted
last, one lit button, Duration and Max Mode out of the generator. Nothing about it is confirmed by
the owner yet.

## A one-off: silence, "get up", the beat back in (2026-12-25)

The owner, verbatim (voice-typed; a television scene they named is left out of the prompt):

> I wanted one to have the track drop to complete silence and then just have a rash before spring
> voice say get up and then the Beat Drops back in. [...] in the darkness his old Master says get
> up and that's the only thing that kept that boy alive and I can relate to that resilience and I
> want it to be chopped into a track but I'm trying to let the reigns go of what the creative path
> to that actual track but I need the beat to go to silence and I needed to say get up

Read "a rash before spring voice" as a raspy, hoarse voice. The beat was left to the generator
(`node cli.js --sound triumph --changes sections --no-splice --seed 37`: a 1970s soul sample that
sounds pleading, three-count kick, gritty and triumphant). Changed by hand, and nothing else:

- "instrumental" out of the Styles, `[Instrumental]` off the top of the Lyrics.
- Every verse and hook tag starts "instrumental".
- One section between the second verse and the second hook:
  `[Spoken Word | a cappella, one old man's raspy voice, low and close, dry, no music]` with the
  line `Get up.` under it, then `[Hook | instrumental, full beat starts on the one]`.
- Exclude: `rapping, singing, ad-libs, risers, DJ scratches, drum fills`.

The stop is written only as "a cappella" in that one tag: tags named Break, Drop or "dead stop"
each brought a roll, an echo or a build on the love-song takes. Not heard yet.

## The rebuilt page: first word (2026-12-26)

Verbatim (the voice typing repeated a clause; given once):

> Provide our most update to link and then I want you to figure out how to restructure the UI so
> that it is more intuitive. There should be like a drop-down for me to select the main Vibe or DNA
> or whatever., right now the page just loads into I'm not even sure what genre is picking out the
> gate or if it's randomized or what

The sound was a row of chips on the second view, and a first visit rolled a beat from any of the
nine with only its name in a line of small type. Now: a Vibe drop-down is the first thing on the
page, "Any" says it is random, choosing a vibe rolls a beat of it at once, and every beat is headed
"Random pick: <sound>" or "Vibe: <sound>".

## A one-off: the come-out track, a happy beat under end-of-the-world bars (2026-12-27)

The owner brought the first seven lines of a verse (their own; not copied here) and asked for one
hand-made set of prompts, with Suno rapping the words. The musical ask, verbatim:

> think of [two rappers named] like beginning days we're talking apocalypse on some super happy
> s*** with some balance usually very minimalistic and has bounce . This needs to be the come out .
> Like a public service announcement . [...] I need it to be prompted so that it's a full song and
> not just like three transitions for 50 seconds. Also if this is the signature one that should
> have wild used instead of the regular model let me know that . We may need to be a bit more
> specific on the lyrics field structuring to get the cadences [...] and we may need to add on to
> the exclusions field. Please don't let me down and just end up giving me some b******* generic
> ass keys and some b******* boom bap chipmunk gibberish vocal

What was given (not heard yet):

- Model v6.1, not wild: Suno's own menu says v6.1 has the better vocals, and this is the first
  take here where the words are the point. Instrumental off. Vocal Gender (in More Options) Male.
- Styles: "satirical midwest hip hop, 96 BPM, sunny F major key, playful and sarcastic, a cheerful
  whistled tune of five notes as the hook, a short staccato pizzicato string figure answering it,
  a round sub bass on a simple two-note figure, hard dry kick, dry snapping snare, a hard head-nod
  beat, lots of empty space, the drum loop never varies, one nasal animated male rapper, sarcastic
  and clear, every word enunciated, dry vocal up front". Word counts in the corpus: playful
  151/248, sarcastic 27/38, satir- 23/27, midwest 26/37, nasal 34/53, staccato 83/133, pizzicato
  12/18, whistl- 29/55 hip hop.
- Exclude: `vocal chops, pitched-up vocals, autotune, piano, DJ scratches, drum fills`.
- Sliders 50 / 75 / Off.
- Lyrics: a spoken a cappella announcer line, the owner's verse with each line ending on its
  rhyme (two long lines split at the inner rhyme, the number spelled out, no word changed), a
  crowd chant hook made from the first three words of the verse with the answer in parentheses, a
  four-bar instrumental bridge, the announcer again, `[End]`.
- Length: Suno's phone form has no length control, so the song is as long as its words. Until
  verses two and three exist, the first verse sits in their places.

### Correction the same day: an instrumental, the bars are only the brief

The owner: "I don't want you to put those lyrics in it like wrapped by a computer I want you to
build an instrumental and just use those lyrics As like creative inspiration." The entry above was
a misreading: the owner is the voice, as on every pad. Second pass (not heard yet):

- v6.1, Instrumental off, sliders 50 / 75 / Off.
- Styles: "playful minimal midwest hip hop, 94 BPM, the kick jumps in early then lands dead on the
  one, a hard head-nod beat, sunny F major key, cocky and grinning, instrumental, a cheerful
  whistled tune of five notes as the hook, a short staccato pizzicato string figure answering it,
  a deep detuned sub bass on a simple two-note figure, hard dry kick, dry snapping snare, lots of
  empty space, the same drum pattern in every bar, drums on top".
- Exclude: `vocals, humming, piano, vocal chops, DJ scratches, drum fills`.
- Lyrics: `[Instrumental]`, then twelve tags that each state a bar count (an intro and outro of
  four bars with the whistle alone, three verses of two eight-bar tags with the whistle out, three
  eight-bar hooks with the whistle up front, a four-bar bridge of drums alone), `[End]`. Twelve is
  over rule 6's ten: the ask is a full-length song and section count is the only length lever on
  the owner's form.

### What came back, and the third pass (2026-12-27)

The owner on the instrumental above, verbatim:

> It goes past hip hop entirely and lands in toddler dance realm. That s*** was smooth garbage . No
> syncopation no signature twitch no bounce no random seizure snare that just buzzes in or snare
> kick back or snare kick back glitch or any of that. It's just a very generic whistle I didn't
> care for it

The cause is in this repo's own guard. That Styles text, written by hand, said "playful", "sunny"
and "cheerful": all three are in the pop family of `src/data/banned.js`, and `findDrift` flags all
three. A hand-written prompt was never run through the guard. From now on it is: run
`findDrift` on any Styles text before it goes to the owner.

The whistle was heard once, under those three words, so the Rebel pad's whistle lead has not had a
fair take; it stays as it is until one comes back from the generator.

Third pass (not heard yet), built from the generator's own phrases, and guard-clean:

- v6.1, Instrumental off, Weirdness 60, Style influence 75, Variety Off.
- Styles: "hard syncopated hip hop, 92 BPM, the snare drags late then jumps back on the beat, a
  hard head-nod beat, restless D minor key, cocky and grinning, instrumental, a phone dial tone
  bent into a simple four-note tune as the hook, the hook skips and repeats a split second at a
  time, short punchy 808 locked to the kick, short dry kick with its tail cut, snappy military
  snare with a ghost tap beside each hit, a quick snare buzz dropped in at random, the kick skips a
  beat then doubles up, sparse ticking hi-hats, lots of empty space, drums on top".
- The one phrase not from the generator: "a quick snare buzz dropped in at random" (the owner's
  "random seizure snare that just buzzes in"). The steady-loop line is left out to make room for
  it, and `drum fills` is out of Exclude for the same reason.
- Exclude: `vocals, humming, piano, whistling, risers, DJ scratches`.
- Lyrics: the same twelve sections with bar counts; the lead is called "the dial tone".
- Not known: how long the second-pass take ran. Asked.

### The third pass came back: the beat is right, and it is 50 seconds (2026-12-27)

The owner, verbatim:

> The new one is very hip-hop it's very energetic and bouncy like Swizz Beats almost period it's
> only 50 seconds.

Read as approval of the sound (to be confirmed) and a failure on length.

- **Sound.** The first hand prompt built only from the pools' twitch wording, on "hard syncopated
  hip hop" with a dial-tone lead, came back bouncy. One take; whether the random snare buzz was
  heard is not known yet, so that phrase stays out of the pools.
- **Length.** Twelve section tags that each stated a bar count gave 50 seconds, the same as one
  loop, as Odd's ten-section form, and as the stitched hook's two-part verses. That is four
  wordings of the Lyrics box and no change. By rule 8 it is no longer a wording problem: on v6.1,
  with no sung words, nothing written in the Lyrics box has set the length. The only takes of ours
  over a minute and a half were on v6 (2:43, 1:55, 1:28).
- **What the owner was given.** Two levers that are not words. (a) Suno's own Extend on the take
  they like (Suno's help: the three-dot menu on the song, then Extend, the next part written in the
  Lyrics field), three times, one verse and one hook each, same Styles and Exclude. (b) The same
  prompt once on v6, to learn whether the cap is the model. Extend's screen on the owner's phone
  has not been seen; asked for a screenshot if it differs.
- Suno's help pages could not be read from here (the host is outside this environment's network);
  the Extend steps above are from a search summary of the official page.

### The owner's answer on length, and the fourth pass (2026-12-27)

> I have other songs with the same model that ended up being much longer like 2 minutes 2 minutes
> and 20 seconds even. Just give it another go with the tiny tweaks that I told you we'll see if we
> can strike gold from scratch

So the model is not the cap, and the entry above overreached: this log itself has a 2:21 file from
2026-12-19, measured, most likely a one-loop v6.1 take. What is known is only that length on v6.1
runs from 0:40 to about 2:20 and that cue wording has not moved it. Extend and the v6 test were
not wanted; the owner asked for a fresh take.

Fourth pass (not heard yet): the third pass again, Styles and Exclude and sliders untouched, with
one change in the Lyrics: the last two tags, `[Outro ...]` and `[End]`, are gone. The guess being
tested: with nothing under them, the tags are run through in a few bars each, and the song stops
when it reaches the end marker. Sorted by tag count our lengths read 2:43 (one tag), 1:11 (three),
about 0:50 (ten and twelve), and 1:55 and 2:21 with no tags at all. This breaks rule 2's "`[End]`
last" on purpose, for one hand-made test; the generator is unchanged.

Asked for: both takes' lengths from each Create, and a link to one of the two-minute songs, so
what was typed for it can be read.

### The fourth pass came back, and the fifth (2026-12-27)

The owner, verbatim:

> Still only 50 seconds and it's still full of fillers and DJ scratches on the fourth beat and it's
> still transitioning every four bars and it's a bit too hardcore hip hop it's like the cowbells
> slamming and the new school run DMC type MPC underground type vibe and not the bear strip down
> bounce I'm hoping for it. I'd like there to be like a sliding tuba except subwoofer type of main
> base hit like one of those sub hits that's like a laser running out of energy

- **Length.** Taking `[Outro]` and `[End]` off did nothing: 50 seconds again. That guess is dead.
  Every v6.1 take here with section tags and no sung words has been about 50 seconds.
- **Fills and scratches.** Partly self-inflicted: passes three and four took `drum fills` out of
  Exclude, dropped the steady-loop line, and asked for "a quick snare buzz dropped in at random"
  and a kick that "skips a beat then doubles up". The hook line "skips and repeats a split second
  at a time" is of the family research/14 section 2 names as scratch company. `DJ scratches` was
  in Exclude and scratches came anyway.
- **"Too hardcore ... Run DMC ... underground", cowbells.** The scene was "hard syncopated hip hop"
  with a military snare, a dry kick and "a hard head-nod beat". No cowbell was written.
- **The page's log, read the same hour** (37 rolls, no new verdicts or notes): since 2026-12-25 the
  owner has copied 29 beats, eleven of them stitched hooks with their own phrases (some long),
  the last seven all beat switch, bare, waltz. Which takes ran two minutes is not known; the
  stitched ones carry words, and words are the one thing known to lengthen a take. Asked.

Fifth pass (not heard yet), a change of form and not of wording: **Instrumental on, nothing in
Lyrics**, in the generator's bare one-loop shape. The 2:21 file of 2026-12-19 was most likely a
bare one-loop v6.1 take; the owner has also had 50-second takes in this form (2026-12-25).

- Styles (guard-clean): "sparse minimal trap, 92 BPM, the snare drags late then jumps back on the
  beat, a kick and snare knock you nod to, cocky and grinning, instrumental, long sliding 808 hits
  that bend down in pitch as they die away, a phone dial tone bent into a simple four-note tune as
  the hook, short dry kick with its tail cut, tight snare with a quiet second tap right beside
  each hit, only drums and bass and one sound, heavy low end and a crisp top".
- The one phrase not from the pools is the bass, the owner's "laser running out of energy":
  "sliding 808" is hip hop in 79 of 82 published texts, "pitch bend" in 21 of 36. If it is heard
  and liked it becomes a bass entry.
- Exclude: `vocals, humming, DJ scratches, drum fills, cowbell, piano`. Weirdness 45 (it was 60;
  research/07 section 9 puts structure drift above about 60), Style influence 75, Variety Off.

### The fifth pass came back: the sub is there, the feel is wrong (2026-12-27)

The owner, verbatim:

> Sub bass came but it's like a gangster track, not a Pharrell or Swizz or Timbaland or whatever

- **The sliding sub was heard** ("long sliding 808 hits that bend down in pitch as they die
  away"). One take; whether it is the laser sound they meant was not said.
- **"Gangster".** The scene was "sparse minimal trap", with "a kick and snare knock you nod to" and
  "heavy low end". The third pass, on "hard syncopated hip hop", was "like Swizz Beats almost".
- Length and fillers with the Instrumental switch on: not said. Asked.
- **The target, named for the first time:** three producers of stripped club hip hop around 2000
  to 2005. What they share that can be written without a name: dry drum-machine drums, a clap
  where the snare would be, kicks that dodge the beat, one odd small sound, a lot of air, nothing
  dark. The words the corpus uses for it ("club", "futuristic", "synth stabs", "glossy") are all
  in the guard's EDM and pop families, and "early 2000s" keeps nu-metal company there, so none is
  used.

Sixth pass (not heard yet), same form (Instrumental on, no Lyrics, bare), guard-clean, every
phrase but the bass from the pools:

- Styles: "percussive hip hop where every sound is a drum, 92 BPM, the drum loop leans late then
  catches up every bar, the kick syncopated around a steady backbeat, mischievous and quick,
  instrumental, long sliding 808 hits that bend down in pitch as they die away, a phone dial tone
  bent into a simple four-note tune as the hook, short dry kick with its tail cut, one loud
  bone-dry clap, only drums and bass and one sound, dry punchy mix".
- The timing, nod, kick and mix are the ones on the owner's Radio Banger of 2026-12-15
  (`lean-catch`, `kick-around`, `dry-short`, `dry-punch`).
- Exclude and sliders as the fifth pass.

### The full verse arrived (2026-12-28)

The owner sent the come-out verse again, now 24 lines, with no other word. The lines are theirs
and are not copied here. No verdict on the sixth pass came with it, and the two open questions
(length with the Instrumental switch on, whether the fillers went) are still open.

What the verse says about the beat, read as a brief:

- **Two movements.** Sixteen lines on one rhyme chain, fast and sneering (the newsreader). Then
  eight lines that turn: the rhyme changes, the lines go long and then very short, and the subject
  is a blast you feel in your clothes and an empty room afterwards.
- **The second movement is the sliding sub's.** The owner asked for a sub hit "like a laser
  running out of energy" before sending these lines; the lines describe that hit. The beat for
  them is the sub and dead air, drums out.
- **Length is now a number.** Twenty-four lines are 24 to 28 bars, 63 to 73 seconds at 92 BPM,
  before any hook. A 50-second take cannot hold one verse.

Nothing new was sent to Suno. Told the owner: the sixth pass stands until it is heard; when the
first movement's sound is right, the second movement can be an Extend of that take with the drums
taken out, which would also make the take long enough. Offered, not built.

### The sixth pass came back (2026-12-28)

The owner, verbatim: "Still gangster and still 50 seconds".

- **Length, closed as a prompt problem.** Six hand prompts on this track, section tags and no
  Lyrics at all, 50 seconds every time. Suno's own pages (research/13, addendum) name no length
  control and say a short take is made longer with Extend, under Remix. The owner was told so
  plainly. Why their other songs ran two minutes is still not known; a share link to one was
  asked for again.
- **"Gangster" twice.** Both gangster takes were bare, with the long sliding sub as the only bass
  and no key written. The one take heard as "like Swizz Beats almost" (third pass) had busy
  twitching drums, hats, a short punchy 808 and a written key. The same Styles gave "too hardcore"
  on the next Create, so take-to-take spread is wide.

Seventh pass (not heard yet), Instrumental on, sparse instead of bare, guard-clean:

- Styles: "percussive hip hop where every sound is a drum, 92 BPM, the drum loop leans late then
  catches up every bar, the kick syncopated around a steady backbeat, mischievous and quick,
  instrumental, a phone dial tone bent into a simple four-note tune as the hook, short punchy 808
  locked to the kick, one long sliding sub hit that bends down in pitch as it dies away, short
  dry kick with its tail cut, tight snare with a quiet second tap right beside each hit,
  syncopated percussion accents in the gaps, sparse ticking hi-hats, the same drum pattern in
  every bar, the hook rests for half of every bar, dry punchy mix".
- The change: the drums carry it again (percussion in the gaps, hats, the twitch snare, a short
  808 on the kick: the drum engine of the owner's Radio Banger of 2026-12-15), and the sliding
  sub is one hit and no longer the bass line. Exclude and sliders unchanged.
- If this is gangster too, it is not a wording problem either (rule 8): the next lever is the
  key (none has been written since the third pass) or the tempo, one at a time.

### "Start from scratch" and a brainstorm of three (2026-12-28)

The seventh pass was not run. The owner read its first words and stopped, verbatim:

> Dude I don't want every sound to be a drum what are you doing start from scratch man f******
> obviously you need to pull in a second or even a third resource that you guys can brainstorm how
> to structure this because we're going f****** nowhere and you're wasting my time and it's
> starting to piss me off I need the Twitchy I need to f****** bounce I need the crispness I need
> the empty space that's also filling I need no f****** fillers I need a f****** knob on a tube
> Twisted in a way that's never been Twisted before so that it makes some sort of f****** new
> Peter Frampton vocoded story of OB thrice f****** song from heaven

- **The scene phrase was read as an instruction.** "percussive hip hop where every sound is a
  drum" is a pool entry (Odd and Twitch). The owner reads the Styles text; a phrase that says
  something they do not want is wrong for them whatever Suno does with it.
- **A new lead, named:** a talk box (the tube; the 1970s rock guitarist they named), bent in a way
  not heard before, carrying a melody with lift. "story of OB thrice" is read here as two
  early-2000s melodic post-hardcore bands; that reading is a guess and was told to the owner.
- **The list restated:** twitchy, bounce, crisp, empty space that is also filling, no fillers.
- **What was done:** three independent agents were briefed from one shared file (the owner's
  words, all seven passes and verdicts, the rated Bangers, the outside prompt the owner loved,
  the constraints): a producer's musical spec, a corpus reading of how published prompts carry
  "gangster", the target and a talk box, and a forensic review of this log for what separates
  praise from trash in structure. Their findings and the eighth pass follow.

The owner corrected the reference the same hour: "The song ballad of obie trice". Not two bands:
one track from a 2006 Detroit rap album. Its credits (Discogs, via a search summary) list the
label's rapper-producer as producer, a keyboardist on "Synthesizer [Vocoder]" and a session player
on guitar and bass; a magazine review called the album's production "gloomy". So the lead asked
for is a wordless vocoder or talk-box line that carries the melody, new and lifted, and the mood
of that track is not what is wanted. The three agents were sent the correction.

### The eighth pass, from the brainstorm (2026-12-28)

The three reports are condensed in `research/15-brainstorm-2026-12-28.md`. The eighth pass (not
heard yet) is built on them: Instrumental on, no Lyrics, v6.1, Weirdness 60, Style influence 75,
Variety Off.

Styles (986 characters; the guard flags "bouncy" and nothing else, lifted on purpose for this one
prompt on the counts in research/15):

> a vocoder synth lead carrying the tune over a steady dry drum machine beat, 95 BPM, in D Mixolydian, bouncy off-kilter hip hop, instrumental, cocky and grinning, wrong on purpose, the lead starts a beat early, three-beat kick cycle, the lead lands between the kicks, empty space between the hits, the drum loop never varies, crisp clean mix, the snare on top. lead: one thin synth note pushed through a vocoder tube, a mouth shaping it into open vowels, the filter knob twisted open and shut inside every note, three clipped notes climbing to one long note that bends upward, then it rests for half of every bar. bass: short punchy 808 notes sitting a hair behind the kick. drums: a small dry drum machine kick with its tail cut, a tight dry snare cracking on 2 and 4, a three-beat kick figure repeating over four-beat bars so it lands somewhere new each bar, a quick double-tap snare between the beats every third bar, quiet steady hi-hats, the drum loop runs flat all the way through.

Exclude: `rapping, funk, EDM, jazz, piano, cowbell` (no fill or scratch word, on purpose).

- New against every earlier pass: the labelled long form of the outside prompt the owner loved,
  the lead named first, a written mode, a vocoder lead described by what is done to it (the
  owner's "knob on a tube twisted"), the owner's own double-tap snare every third bar, hats back.
- Left out on purpose: the sliding sub (in both gangster takes; it returns when the feel is
  right, or in the Extend for the verse's turn), "talk box", and every word research/15 lists as
  a gangster carrier (knock, hard, heavy, head-nod, stripped, drags).
- The test asked of the owner: two Creates, four takes, unchanged; for each take, is the vocoder
  lead there, is it bounce or gangster, are there fills at the ends of bars.

### The eighth pass came back: the worst yet (2026-12-28)

The owner, verbatim:

> It's 20 times wrong it sounds like shaft bought a toddler's funk dJ mixing station and his
> toddler just use the presets to put together the gayest Loop structure ever thank you for
> nothing. There's no emptiness that fills the space there's no syncopation disregard vocoded all
> together you took it way too literally I just meant it in a sense of ground breaking. In this
> instance using words that never otherwise would have been put together to create something new
> that otherwise never would have been created that maybe normally wouldn't fit in an instrumental
> but if it's glitchy and syncopated enough that fits in just as right as wrong as it is

What this take proves, against research/15:

- **"Bouncy" stays banned.** The corpus reader found it clean on gangster, dark and fill company
  and it was lifted for this one prompt. Heard: "toddler", "funk". Its 24% funk and 24% pop or
  kids company is what came back. Company in published prompts called this one wrong.
- **"Vocoder" brought funk too**, with a major-leaning mode ("in D Mixolydian") beside it: "Shaft".
  The mode goes; a plain minor key was on the one praised take.
- **The labelled long form did not help** on its one outing: "presets", "Loop structure", "no
  syncopation", "no emptiness". A 986-character prompt that spells out every drum is not empty.
- **The vocoder was never the ask.** "Peter Frampton vocoded" was a figure of speech for
  groundbreaking: a sound that does not belong in a beat, made to fit by how glitchy and
  syncopated it is. That is this project's Odd pad, said again.
- **The method failed as well as the words.** Eight passes, and after the one praised take (the
  third) every pass changed many things at once. The reviewer in research/15 said so; the eighth
  pass then did it again.

Ninth pass (not heard yet): back to the third pass's Styles, the only praised one, with the lead
changed and the phrases that have a record of bringing fills taken out. Instrumental on, v6.1,
Weirdness 60, Style influence 75, Variety Off. Guard-clean, every phrase from the pools.

> syncopated hip hop, 92 BPM, the snare drags late then jumps back on the beat, restless D minor key, cocky and grinning, instrumental, a typewriter clatter sample as the hook, flipping between two warped versions of itself mid-hit, a phone dial tone answering it in the gaps, two odd noises trade hits across the bar, every sound short and dry with air between, short punchy 808 locked to the kick, short dry kick with its tail cut, snappy military snare with a ghost tap beside each hit, syncopated kick pattern, lots of empty space, drums on top

Exclude: `vocals, DJ scratches, drum fills, piano, bells, cowbell`.

- Kept from the third pass: the tempo, the timing, the key, the mood, the short 808, the dry
  kick, the military snare with its ghost tap, the space and mix lines, Weirdness 60.
- Out: "hard" and "a hard head-nod beat" (the fourth take was "too hardcore ... Run DMC";
  head-nod keeps old-school and scratch company, research/15); "the kick skips a beat then
  doubles up" (the phrase switched off on Twitch on 2026-12-18 for a kick run on the fourth
  beat, and the fourth take had "fillers ... on the fourth beat"); the random snare buzz; the
  ticking hats; the section tags.
- The lead: two Odd-pad noises that do not belong in a beat, a typewriter clatter (the verse
  opens on a news reporter) and the dial tone answering it, with the Odd signatures "two odd
  noises trade hits across the bar" and "every sound short and dry with air between": that is
  the emptiness that fills, written as call and answer.

### The ninth pass landed, and the owner asked for a bank (2026-12-28)

The owner, verbatim:

> The last one was good I liked it . I should have point now that I think we're consistently
> enough making this that we should make like a big Bank so we can create a bunch of these . I
> wonder if we could inject this DNA into like some boom bap Chicago shit, or with the radio
> hits... We're making very good progress with the uniqueness of the leads and the cadences are
> beginning to be very very unique cluttered Twitchy seizure drums and snares and it's lovely

One praised take of that prompt (how many Creates were heard is not known). What it had that the
eight failures did not all have together: a scene of two plain words, the timing straight after
the BPM, a written minor key, two found sounds as lead and answer with the Odd pad's two lines
after them, a short 808, a dry kick, the military snare with its ghost tap, one rhythm phrase,
"lots of empty space", "drums on top", the Instrumental switch on, Weirdness 60, and no head nod
line, no steady-loop line, no snare tuning, no register, no hats, no percussion line.

What was built for it (the generator, not another hand prompt):

- **Anomaly, the tenth pad**: that prompt with its two noises changed on every roll. 30 leads (the
  Odd pad's found sounds without the ones a mouth makes, plus six new ones that clatter or tap) and
  16 answers ("<noise> answering it in the gaps"). Everything else leans hard to the praised
  take's own choice (each is the most common pick in its slot) with one or two neighbours that have
  a praised record (the plain twitch snare and the two-note 808 of the rated Radio Banger, the
  late-lean timing). One loop, Instrumental on, v6.1, Weirdness 60, the take's own Exclude.
- **The Anomaly DNA as a lever** (`dna: true`, the page's "Anomaly DNA: Every vibe" dial, `--dna`):
  any pad keeps its own lead, scene, key and mood and takes the answer noise, the two lines after
  it and that take's drums. This is the owner's "inject this DNA into ... Chicago ... or the radio
  hits": Vibe Triumph or Radio with the dial on. No pad carries it unasked, so nothing rated so
  far has changed. Untested by ear: a soul chop with a door buzzer answering it is a guess.
- Not changed: the hand prompt's one-thing-at-a-time debt. The bank varies the two noises, and
  now and then one drum phrase; a verdict on an Anomaly beat is the first evidence about which
  of those matter.

### A one-off around the owner's own recording: a cart's squeaking beep (2026-12-29)

The owner attached a 9-second phone recording and asked, verbatim:

> i have a one off audio sample of beeping on a E-cart that sounds like trillville some cut. it's
> like a squeweking mattress sounding beep beep eee uuu eee uuu it's awesome. give me a one off
> set of prompts to accomodate this sample to make a fucking banger that focuses veery heavy on
> the sample

This is the owner bringing a sound of their own to Suno, by their own choice; rule 4 still governs
what the generator and the page suggest. The audio is not in the repo. Measured only
(`librosa`, nothing heard):

- 30 beeps in 8.95 seconds, each about 0.22 s long with 0.07 s between, on a grid of 0.2935 s
  (fit 0.98): 204 beeps a minute, which is **102 BPM with every beep an eighth note**.
- The beep moves between two pitches a half step apart, about 2,820 and 2,950 Hz (a slightly
  sharp F7 and F#7): the "eee uuu". F# minor holds both as its tonic and leading tone.
- 73% of the file's energy is under 300 Hz: handling or motor rumble, about 5 dB louder than the
  beep through the first six seconds. The file peaks at 0.34 of full scale.
- "Bed-squeak" is a Jersey club word in every published use (3 of 3 texts in the corpus), so the
  prompt says "a squeaking beep sample" and not what it sounds like.

Given to the owner:

- A cleaned copy made from their file: rumble filtered out under 1.5 kHz, 14.6 dB louder, cut on
  the beat to two bars (16 beeps) and repeated once: four bars, 9.4 seconds, the grid fit 1.00.
- How Suno's own page says to build from a sound (`suno.com/tools/beat-maker`, read 2026-12-28):
  "Record it or upload it, and build from there"; under Remix, "Sample builds a track from a slice
  of audio"; and "Record or upload audio on Create, then use Extend with Instrumental on". The
  Sample and Extend screens on the owner's phone have not been seen by us.
- Styles (486 characters, guard-clean): the praised Anomaly take with the lead changed to the
  sample, the tempo and key moved to fit it, the hook "dry and loud up front", no second noise:

> syncopated hip hop, 102 BPM, the snare drags late then jumps back on the beat, restless F# minor key, cocky and grinning, instrumental, a squeaking beep sample as the hook, dry and loud up front, the squeak seesaws between two pitches in one steady loop, every sound short and dry with air between, short punchy 808 locked to the kick, short dry kick with its tail cut, snappy military snare with a ghost tap beside each hit, syncopated kick pattern, lots of empty space, dry punchy mix

- Exclude `vocals, DJ scratches, drum fills, piano, bells, cowbell`; Weirdness 60, Style
  influence 75; Instrumental on.

### "An entire song", and the written-out form (2026-12-30)

The owner's words are at the top of `research/16-length-2026-12-30.md`. Which takes they were
hearing (the squeak one-off or the Anomaly bank) was not said; both are one loop with the
Instrumental switch on.

Done: `research/16` (what published wordless takes that ran long had typed in Lyrics); the
`full-song` structure for every roll with the Anomaly DNA and sections; the Anomaly pad rolls it
unless one loop is asked for. Page version 47. For the squeak beat, by hand, the same form with
the squeak kept under the verses (the owner wanted that take "very heavy on the sample"); its
Styles, Exclude and sliders unchanged, Instrumental off:

```
[Instrumental]

[Intro]
[the squeak alone]

[Hook]
[the squeak up front]
[full beat]

[Verse 1]
[minimal off-kilter drums]
[the squeak looping under them]

[Hook]
[the squeak up front]
[full beat]

[Verse 2]
[minimal off-kilter drums]
[the squeak looping under them]

[Hook]
[the squeak up front]
[full beat]

[Outro]
[the squeak alone]

[End]
```

Not heard. Asked for: the length of each take, and whether a voice came in now that the switch
is off.

### The squeak is too high, and its key was read wrong (2026-12-30)

The owner, verbatim:

> My wife says the beeping is too high pitched and it's more like nails on a chalkboard but I
> can't get suno to screw it at all. Anyway you can down pitch the sample or make it less alarm
> and more like warble waved possibly

**Correction to the entry of 2026-12-29.** That entry gave the beep's pitch as F and F# near
2,820 to 2,950 Hz and the key as F# minor, from a pitch tracker. Reading the partials of each
beep says otherwise: every beep is the same buzzer tone, a harmonic series on about 879 Hz with
the fundamental all but missing (partials near 1,780, 2,630, 3,515 and 5,280 Hz: the 2nd, 3rd,
4th and 6th), so it is heard as **A**, with E the loudest partial. The "eee uuu" is a change of
timbre and not of pitch: side partials come and go in a four-beep cycle (about 2,780; 3,290;
2,357 with 3,120; 2,780 Hz, close to F, G#, D with G, F). Those all sit in A minor. The loudest
energy is at 2.6 to 3.5 kHz, where the ear is most sensitive: the "nails on a chalkboard".
Lesson: on a buzzer or any found sound, read the spectrum of single hits before naming a key.

Sent back, made from the cleaned two-bar cut (`ffmpeg`, the `rubberband` filter; measured, not
heard; the audio is not in the repo). All are four bars at 102 BPM, 9.4 seconds:

| File | What was done | Measured |
|---|---|---|
| low | one octave down, same rhythm, top rolled off at 5 kHz | heard pitch A4, loudest at 1.3 kHz, 10% of energy above 2 kHz (it was 97%) |
| warble | two octaves down, a 5.5 Hz pitch wobble, light doubling, top rolled off at 3.2 kHz | A3 moving about 40 cents either way, loudest at 660 Hz, nothing above 2 kHz |
| screwed | tape-style half speed: one octave down and half as fast | 16 beeps where there were 32: each beep a quarter note at 102 BPM |

Styles for these: the 2026-12-29 text with the key changed to "restless A minor key", "a
squeaking beep sample" changed to "a low beep sample" and "the squeak seesaws between two
pitches" to "the beep seesaws between two tones" (guard-clean, 471 characters). "Warbling" was
left out of the text: 8 of its 26 published uses are jazz or lo-fi. In the Lyrics, "the squeak"
becomes "the beep".

### A second recording of the owner's: a choir loop with a pulse in it (2026-12-30)

The owner attached a 15-second file and asked, verbatim:

> ingest or interpret or wahtever you do with this sample. and then make me the prompts i need
> for a one off to make this an infectious banger. It almost sounds like a pulse monitor in a
> hospital room in a soul god heaven recovery room where something impossible has just happened
> and been born. it has bounce and need to have confidence and infectious love bounce

Measured (`librosa`; partials read beat by beat, not a pitch tracker; nothing heard; the audio is
not in the repo):

- Exactly 15.000 seconds with sound from the first sample to the last: a loop. Its level repeats
  every 0.9375, 1.875 and 3.75 seconds, so it is **16 beats at 64 BPM, or 32 at 128**.
- **Two chords, half the loop each.** The first 7.5 seconds sit on B (B1 and B2 under D#5 and
  F#4, with A#5 passing), the second on G# (G#1 and G#2 under D#, G#4 and B): B major to G#
  minor. The key is B major (or its relative, G# minor).
- **The pulse.** A C#5 blip and a D#5 blip come round once every beat of 64, about half and
  eight tenths of the way through it, and a high B6 (1,975 Hz) lands on or just before beats
  1, 2, 4, 6 and 8 of the first half. That is the "pulse monitor": about 64 a minute.
- No hits: the swells make weak onsets. 4.5% of the energy is under 80 Hz (the B1 and G#1
  under the chords), where an 808 would sit. The file peaks at 0.46 of full scale.

Given to the owner:

- A copy with everything under 85 Hz filtered out (0.2% left there) and 5.8 dB louder; the same
  length.
- Styles (503 characters, guard-clean), from the pools' own phrases. "Soulful" and "reversed"
  are banned here (jazz and reverse-cymbal company) and were left out; so were "short" and "dry"
  (`research/16`); "knock", "hard" and "heavy" (`research/15`); and "bounce" (rule 5), which is
  asked of the drums instead: half-time under the loop, a late snare, the drums ducking the
  sample, an 808 that moves between the loop's two notes.

> mid-2000s soul sample hip hop, 128 BPM half-time, the snare drags late then jumps back on the beat, bittersweet B major key, tender and confident, instrumental, a soul choir sample as the hook, the sample sounds majestic and huge, the drums cut the sample down each time they hit, tuned 808 moving between two notes, booming 808 kick, tight snare with a quiet second tap right beside each hit, tight 16th hi-hats, syncopated kick pattern, one drum loop unchanged from start to finish, huge clean low end

- Exclude `lead vocals, rapping, DJ scratches, drum fills, gospel, ambient` ("choir sample" is
  gospel in 8 of its 11 published uses, and church feel is on the never-list). Weirdness 45,
  Style influence 75. Instrumental off, with the written-out song form and the hook called "the
  sample".

### The choir one-off, second pass: street, not soul (2026-12-30)

The owner, verbatim: "i nned it to be like street dreams styles p gangster not boom bap soul".
Whether a take was heard or the wording was read was not said. Read as: late-1990s and
early-2000s New York street rap, menace with money on it (the title and the rapper stay out of
every prompt, rule 1). "New York" and "east coast" were not written: their company is boom bap,
which is what the owner does not want.

This time "gangster" is the ask, so the pass is built from the words that carried it
(`research/15`: knock, hard, heavy, head-nod, stripped, "drags") and from what both takes the
owner called gangster had in common (2026-12-28): a long 808, a stripped beat, no key written.
Soul wording is gone (the scene, "a soul choir sample", "tender", the major key, the drums
ducking the sample). Lyrics, sliders and the audio are unchanged.

> gritty street hip hop, 128 BPM half-time, slow heavy knock, the snare drags late then jumps back on the beat, a hard head-nod beat, menacing and confident, instrumental, an old choir sample as the hook, the sample sounds like a warning, booming long 808, hard knocking kick, tight hard snare crack, quiet steady hi-hats, one drum loop unchanged from start to finish, minimal and stripped back, gritty raw mix

Exclude `lead vocals, rapping, DJ scratches, drum fills, boom bap, soul`. Guard-clean, 411
characters.

### The choir one-off, third pass: a light side and a dark side with the Anomaly DNA (2026-12-30)

The owner, verbatim:

> I didn't care for either version. I want this to be a yin and yang or light and dark but both
> with the anomaly dna cadence and what not. I want that sample constant and then I want to
> generate a light side and then a dark side so that I can chop them at a certain point to make
> anomaly vers of dreams and nightmares meek mill but my flavor with the jid dreamville seizure
> twitch empty fills space etc

Why the two earlier versions missed was not said, nor how long they ran. The reference is a
record in two halves, a reflective first half and a hard second one with a cut between them;
the owner will make the cut themselves from two takes.

Two prompts that differ in three phrases only, so the takes can be cut together: the key colour
and mood (B major, raw and victorious; G# minor, sinister and sharp: the loop's own two chords,
so the same notes), what the sample sounds like (majestic and huge; like a warning) and the
answering noise (a sonar ping; a crow caw). Everything else is the praised Anomaly take word for
word with `DNA.trade.other`: the scene, the late snare, the two lines, the 808, kick, snare,
feel, space and mix. No treatment on the hook: the owner wants the sample left as it is. Tempo
"128 BPM half-time" (the loop's own; the praised take was 92). Same Lyrics on both sides (the
written-out song form, the hook called "the sample"), Exclude `lead vocals, rapping, DJ
scratches, drum fills, piano, bells`, Weirdness 60, Style influence 75.

> syncopated hip hop, 128 BPM half-time, the snare drags late then jumps back on the beat, hard-won B major key, raw and victorious, instrumental, an old choir sample as the hook, the sample sounds majestic and huge, a sonar ping answering it in the gaps, the two sounds trade hits across the bar, every sound short and dry with air between, short punchy 808 locked to the kick, short dry kick with its tail cut, snappy military snare with a ghost tap beside each hit, syncopated kick pattern, lots of empty space, drums on top

> syncopated hip hop, 128 BPM half-time, the snare drags late then jumps back on the beat, dark G# minor key, sinister and sharp, instrumental, an old choir sample as the hook, the sample sounds like a warning, a crow caw answering it in the gaps, the two sounds trade hits across the bar, every sound short and dry with air between, short punchy 808 locked to the kick, short dry kick with its tail cut, snappy military snare with a ghost tap beside each hit, syncopated kick pattern, lots of empty space, drums on top

Told the owner: cut where the 15-second loop comes round, and that the loop can be re-timed to
about 92 BPM if the cadence drags at this tempo.

### The light and dark sides came back: voices, and two film themes (2026-12-30)

The owner, verbatim:

> Let's shoot for it being 90 beat per minute . There were some voices leaking in and it just
> seemed like it was a bit too cinematic both ways one was like a theme song for The Joker and
> the other was like theme song for like the dawn of a new beginning. I need to have that crisp
> distracted seizure syncopated dNA that I love so much

What those two prompts had that the praised take did not, each a likely cause:

- **Voices.** The Instrumental switch was off (the written-out Lyrics), the hook was called "an
  old choir sample", and Exclude said `lead vocals` instead of `vocals`. This is the first word
  back on the written-out form and it is a voice; the lengths were not given. It was not an
  Anomaly pad beat, so the pad is left as it is until one of those is heard.
- **Film themes.** "the sample sounds majestic and huge" and "like a warning", "hard-won ...
  raw and victorious", "dark ... sinister and sharp", a choir, and 64 BPM. The dark-worded side
  came back as a villain's theme and the triumph-worded side as a sunrise.

Fourth pass, back to the praised take word for word (its treatment line and `noises-trade`
included), Instrumental **on** and no Lyrics as that take was, Exclude `vocals` first:

- The loop re-timed from 64 to 90 BPM with its pitch kept (`rubberband`): 10.667 seconds, 16
  beats, the chord change at the half, the same partials, measured.
- The lead is named by what the owner hears in it, in the pad's own idiom, with no voice word:
  "a heart monitor beep sample". No line says how the sample feels.
- The sides differ in three phrases: "bittersweet B major key, cocky and grinning" with a phone
  dial tone answering; "restless G# minor key, tense and hungry" with a door buzzer. No dark
  key word and no triumph word on either.
- Exclude `vocals, DJ scratches, drum fills, orchestra, piano, bells`. Weirdness 60, Style
  influence 75.

> syncopated hip hop, 90 BPM, the snare drags late then jumps back on the beat, bittersweet B major key, cocky and grinning, instrumental, a heart monitor beep sample as the hook, flipping between two warped versions of itself mid-hit, a phone dial tone answering it in the gaps, two odd noises trade hits across the bar, every sound short and dry with air between, short punchy 808 locked to the kick, short dry kick with its tail cut, snappy military snare with a ghost tap beside each hit, syncopated kick pattern, lots of empty space, drums on top

> syncopated hip hop, 90 BPM, the snare drags late then jumps back on the beat, restless G# minor key, tense and hungry, instrumental, a heart monitor beep sample as the hook, flipping between two warped versions of itself mid-hit, a door buzzer answering it in the gaps, two odd noises trade hits across the bar, every sound short and dry with air between, short punchy 808 locked to the kick, short dry kick with its tail cut, snappy military snare with a ghost tap beside each hit, syncopated kick pattern, lots of empty space, drums on top


### A take on the choir loop came back at 1:26, and a video prompt was asked for (2027-01-01)

The owner sent a Suno take named as a remix of the 90 BPM choir loop, a selfie and a photo of
their desk, and asked, verbatim:

> Need ya to give me prompt to give suno video to have claymation of me mixing this beat at my
> station and like going super saiyon as the beat drops

Measured, not heard: the take is **86 seconds**, the longest wordless v6.1 take on record here.
The low end is in from the first second, leaves from about 0:43 to 0:57, comes back at 0:57,
leaves again at about 1:13 and returns at 1:19. Which side it is (light or dark), what was typed
for it and whether a voice came in were not said; asked.

Given: one video prompt (a stop-motion clay figure of the owner at the desk, lit blue and
purple, who bursts into a gold glow with hair standing up when the drums come back), written
from the two photos, with no show or character named. We have not seen Suno's video screen.
No generator change.

### A one-off: a western hook over a twitching waltz (2027-01-02)

Before it, on the video prompt: "It's blocking it for impersonation", then "I took the selfie
out and it still locked it". Told: the desk photo has real people in it, and the gold hair and
aura are a known character's look; given a version with neither. No word back.

The owner, verbatim:

> Id like a one off set of prompts to build instrumental track around this "even enemies turn
> to old friends, be at ease then as we hold hands, and we walk our way right down into the sun"
> but I want it like John Wayne on some Ring of Fire type of vibe but with a syncopated twitchy
> Waltz on beat off beat empty space fills the space . I wanted to be like a New York back
> alley trap anthem chopped together and when the hook comes it's literally just like an old
> soulful simple acoustic being played with like that John Wayne swag singing the chorus to the
> apocalypse. Then it drops I to loop of chopped fragments of the hardest shit Jid would ever
> wanna be on

Given, by hand (the sung-hook method of 2026-12-20 and 24: a voice phrase last in Styles, the
words under the Hook tags, the voice terms out of Exclude, sections, Instrumental off). v6.1,
Vocal Gender male, Weirdness 60, Style influence 75, Variety Off. Exclude
`rapping, ad-libs, DJ scratches, drum fills, funk, orchestra`.

> hard syncopated hip hop, 90 BPM, the kick circles in threes against a four-beat snare, restless E minor key, confident and unbothered, an old western ballad sample chopped into short stabs as the lead, flipping between two warped versions of itself mid-hit, every sound short and dry with air between, short punchy 808 locked to the kick, short dry kick with its tail cut, snappy military snare with a ghost tap beside each hit, lots of empty space, drums on top, on the hook the drums cut out and a lone deep weathered man sings slow over one plain acoustic guitar

The guard flags only "guitar" and "sings", both the ask. No name, no "country", "trap",
"anthem", "soulful" or apocalypse word (film-theme risk). Lyrics: Intro (the acoustic alone),
Hook (the three lines, drums out), Verse 1, Hook, Verse 2, Hook, End; verses are three-count
drums and the chopped ballad. Risks named to the owner: an acoustic has come back "corny
funky" before (hence `funk` in Exclude); "sample" and "chopped" can bring voices into the
verses. No generator change.

### The western hook came back as country rock (2027-01-02)

The owner, verbatim:

> It's going country rock like kid rock, not rusty ass cowboy folk with trap back bone.
> Minimalistic, no fillers, no dj crashes, needs to be a backwoods sermon from a dude with
> half a can of dip in his lip and no fuckin time for insults or racism because we're too far
> gone. Let JID demon out. Minimalist

Likely carriers: "hard", "western ballad", "acoustic guitar", "sings". Length and voices in
the verses were not said. Second pass, bare: scene "sparse minimal trap" (the trap backbone,
asked for), the lead one low picked string with no "guitar", "western", "ballad", "sample" or
"chopped", "flipping between two warped versions" out, "lots of empty space" swapped for the
bare pool's "minimal and stripped back", and the hook voice half-spoken like a field recording.
No "sermon", "preacher", "country", "folk" or "demon" written (church, rock and voice company).
Exclude `rapping, DJ scratches, drum fills, electric guitar, rock, cymbal crashes`. Lyrics
unchanged but the Intro cue, now "one picked string alone", and the verse cue "one low
picked string". The lexicon has no counts for the new voice words: a guess, said as one.

> sparse minimal trap, 90 BPM, the kick circles in threes against a four-beat snare, restless E minor key, tense and hungry, a low detuned acoustic string picked once and choked dead as the lead, every sound short and dry with air between, short punchy 808 locked to the kick, short dry kick with its tail cut, snappy military snare with a ghost tap beside each hit, minimal and stripped back, drums on top, on the hook the drums cut out and a tired old man half-speaks low and gravelly over one slow hand-picked acoustic like an old field recording

"Plucked" was caught by the guard (pop family) after the first draft and is "picked" above.

### The bare western pass was liked; vintage and clips asked for (2027-01-02)

The owner, verbatim (their verse draft came with it, about 40 lines, and is not kept here):

> I like it but it's very quantized and polished. The vocals and singular strumming or picking
> or whatever should have like a Gladys knight vintage to it and then the beat itself should be
> more assembled jargan of clips from this vintage apocalypse anthem to create like a Kanye
> Power type ballad beautiful twisted dark fantasy.

The first liked take of this one-off. Three asks, so three phrases changed and the rest kept
word for word (said to the owner as three):

- **Quantized:** the timing is `three-count` ("a limping three-count cadence over the four-beat
  bar") in place of `three-against`.
- **Vintage:** the hook is "the old recording plays whole ... crackling and worn", in the idiom
  of the juke joint phrase that made the owner's favorite remix (2026-12-21).
- **Clips:** the lead is "clips of a lost old juke joint recording chopped into short stabs"
  in place of the one picked string. Chopped voices in the verses are wanted here.

No name, no "vinyl" (banned), no fantasy or apocalypse word. Guard-clean. Exclude and sliders
unchanged. The verse is about 40 bars, 1:47 at 90 BPM: said to the owner, with Extend as the
way there if the take is short.

> sparse minimal trap, 90 BPM, a limping three-count cadence over the four-beat bar, restless E minor key, tense and hungry, clips of a lost old juke joint recording chopped into short stabs as the lead, every sound short and dry with air between, short punchy 808 locked to the kick, short dry kick with its tail cut, snappy military snare with a ghost tap beside each hit, minimal and stripped back, drums on top, on the hook the drums cut out and the old recording plays whole, a tired old man half-speaks low and gravelly over one slow hand-picked acoustic, crackling and worn

### The third western pass: the voice and the loose timing stuck, the drop echoes (2027-01-02)

The owner, verbatim:

> Change the lyric to walk right into the Sun and make that be said fourth beat of second bar
> as opposed to Rolling it off first beat third bar. Redneck in it is there . When the Beat
> Drops its echoing . When the Beat Drops its echoing gives it an EDM feel . Be helpful if I'm
> going to be able to easily stem this so I can chop it into an actual beat is right now it's
> just a sons of Anarchy loop on suno. Non-quantization stuck so that's good but the seizure
> with the snare being quite there and it'd be cool if it could like waltz or third beat
> Cadence jitter on and off beat . Minimalistic empty space fill space please

Kept: the voice phrase and `three-count` (both praised). Changed, each for one ask:

- **The lyric:** the hook is two lines, the new last phrase on the end of the second line so it
  lands inside that bar. Said plainly: a line break is the only lever; Suno takes no beat number.
- **Echo at the drop:** `echo` and `reverb` into Exclude (in place of `electric guitar` and
  `cymbal crashes`), and the mix is the pool's "loud dry mix with the drums on top".
- **The snare's seizure:** the praised take's "the snare drags late then jumps back on the
  beat" added after the three-count.
- **Space:** "lots of empty space" added beside "minimal and stripped back".

Stems: we have not seen a stems control on the owner's phone; asked for a screenshot of the
take's menu. Read "the seizure with the snare being quite there" as "not quite there".

> sparse minimal trap, 90 BPM, a limping three-count cadence over the four-beat bar, the snare drags late then jumps back on the beat, restless E minor key, tense and hungry, clips of a lost old juke joint recording chopped into short stabs as the lead, every sound short and dry with air between, short punchy 808 locked to the kick, short dry kick with its tail cut, snappy military snare with a ghost tap beside each hit, minimal and stripped back, lots of empty space, loud dry mix with the drums on top, on the hook the drums cut out and the old recording plays whole, a tired old man half-speaks low and gravelly over one slow hand-picked acoustic, crackling and worn

### The western one-off from scratch: the old recording on the hook, the alley in the verses (2027-01-02)

The owner, verbatim (sent to the first session, which had not seen the four western passes
above; they were merged in before this was answered):

> Try Again from scratch just using my initial guidance because we were close last night but I
> think we muddy the waters a bit too much. Ultimately I want like Dusty staticky found style
> sample recording, no dj, no fillers, I want Johnny cash vibes drop into back alley reporting in
> Chicago at new year's midnight when it's mayhem. Hip hop mayhem infectious

No verdict on the fourth pass beyond this. Read with the third verdict ("just a sons of Anarchy
loop", "Redneck in it is there", "Non-quantization stuck"): the old man and the acoustic were
in the verses too, because the verse lead was clips of that same old recording. So the two
worlds are split: the old recording is the hook only, and the verses are the praised Anomaly
take with two noises from a city street at midnight (a car horn as the lead, a firework bang
answering). "Reporting" read as "recording".

Kept word for word: the voice phrase (praised), `three-count` (praised), the snare's drag, the
Anomaly drums, the Exclude `rapping, DJ scratches, drum fills, rock, echo, reverb`, the sliders,
Vocal Gender male. Changed: the scene is "syncopated hip hop" and the mood "cocky and grinning"
(the praised take's, for "hip hop mayhem infectious"; "sparse minimal trap" and "tense and
hungry" are out); the lead and the answer; "minimal and stripped back" and the mix line are out
for length; the hook recording is "worn staticky" (the owner's word; "dusty" and "vinyl" are
banned, and "crackling and worn" is folded into it). "A firework bang" is one bang on purpose: a
string of them is a snare run. "Staticky" and "firework" are unchecked: the corpus is gone.
Lyrics: Intro (static and one slow acoustic), Hook (the owner's two lines, drums out), Verse 1
(three-count drums and the car horn), Hook, Verse 2, Hook, End. 637 characters, guard-clean.

> syncopated hip hop, 90 BPM, a limping three-count cadence over the four-beat bar, the snare drags late then jumps back on the beat, restless E minor key, cocky and grinning, a car horn sample as the lead, a firework bang answering it in the gaps, two odd noises trade hits across the bar, every sound short and dry with air between, short punchy 808 locked to the kick, short dry kick with its tail cut, snappy military snare with a ghost tap beside each hit, lots of empty space, on the hook the drums cut out and a worn staticky old recording plays whole, a tired old man half-speaks low and gravelly over one slow hand-picked acoustic
