# 10 — Hit anatomy: 56 records by ten artists, twelve archetypes (research for suno-forge)

Research date: 2026-11-30. All sources accessed 2026-11-30.

Companion data file: `research/10-archetypes.json` (the archetypes in section 2 as strict JSON).

Does not repeat `research/07-suno-practice-2026-11.md` (how Suno reads a prompt) or
`research/08-chart-hiphop-sound.md` (frequencies, chart tempo statistics, cadence tables, timing in
milliseconds). Where a point here leans on one of those, it is a one-line pointer.

Artist, producer and record names appear in this file **only as research**. None may enter a prompt
(CLAUDE.md rule 1). Every string in `10-archetypes.json` other than `fromRecords` is free of them
(machine-checked, see section 6).

## 0. How this was researched, and what the labels mean

Direct page fetches were blocked in this session (the same as files 07 and 08: hosts outside the
session's allowed network domains). Every sourced claim therefore rests on **search-engine snippets
of the named page**. The URL is given so each can be confirmed with one click.

Each row of the record tables carries three status codes:

- **C** = credits (producer, year, sample source).
- **T** = tempo and key.
- **S** = the description of the sound (drums, bass, lead, space, trick).

and each code is one of:

- **V = VERIFIED**: a search snippet of a named source states it. "V(weak)" means one automated
  database, one backing-track listing or one fan site, with nothing to cross-check it.
- **R = RECALLED**: from my own memory of the record as a listener and analyst. Plausible, unchecked.
- **U = UNSURE**: I could not verify it and do not trust my memory of it. Do not build on it.

Read the S column with care. Almost every drum, bass and space description is **RECALLED**: no public
source describes kick placement on these records. Where a phrase in a description is in quotation
marks it comes from a source.

Tempo databases disagree with each other all the time, mostly by a factor of two (half-time against
full-time reading of the same groove). The tables give the written tempo and the felt tempo. Key
readings disagree even more; "unclear" in the key column usually means the tools disagree, and on
several of these records that disagreement is itself the finding (see section 3, property 6).

Scorecard for the 56 rows: credits verified on 50; tempo verified on 27 (many of them
weak), recalled on 2, unsure on 27; sound description unsure on 12.

---

## 1. The records

### 1.1 Lil Wayne

| Record (year) | Producer(s) | Tempo and feel | Key or mode | Drums | Bass | Lead or hook sound | Signature | Space | Arrangement trick | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| **A Milli** (2008) | Bangladesh | 151-152 written, felt 76 (half-time); backing-track listing says 76 | unclear: tools say F#, G minor, D# minor; the beat has almost no pitched content | 808 kick in a lurching off-beat pattern; one dry clap on the felt backbeat; a machine-gun burst of snare ticks at a fixed spot in the loop; almost no hats | the long tuned 808 kick is the only bass | one spoken phrase chopped from a 1990 rap remix, filtered, retriggered all bar long | the stuttering two-syllable chop | no chords and no melody instrument at all; everything between chop, 808 and clap is empty | no hook section; the one-bar loop never changes, sections are made by muting the 808 or the chop | C:V T:V S:R (source confirms "a couple 808 sounds and a vocal sample repeating") |
| **6 Foot 7 Foot** (2010) | Bangladesh | about 79 felt (about 158 written), half-time | UNSURE | 808 booms around the downbeats; hard clap on the felt backbeat; a clipped vocal grunt ticks "like a metronome" where hats would be | 808 kick as bass, two pitches | a 1956 calypso work-song call chopped into a three-syllable hook, plus a pitched grunt | the chopped call counting upward | again no chords; chop, 808 and clap with air between | chop mutes for stretches so drums carry alone | C:V T:R S:R (the "rhythmic grunt as metronome" is from a source) |
| **Lollipop** (2008) | Deezle, Jim Jonsin | 74 (Hooktheory); half-time feel of 148 | D minor (Hooktheory) | slow sparse kick; finger snap or soft clap on the backbeat; light even hat ticks | long clean sub 808 notes following the synth line | a thin buzzing synth line stepping through a truncated minor scale, repeated | the slow snap under a robotic croon | very open: verses are snap, sub and one synth line | a rock guitar solo late in the song (outside the owner's taste) | C:V T:V S:R ("repetition of a truncated minor scale" is from a source) |
| **Go DJ** (2004) | Mannie Fresh | 79 (backing-track listing), fast hats over a slow pulse | UNSURE | drum-machine 808 kit: busy even hats, hand claps, booming kick | 808 kick tail as bass | a staccato synth-string figure and a siren-like synth line (detail UNSURE) | the chant hook, an interpolation of a 1990s New Orleans group chorus | moderate; the kit is busy, the pitched parts are thin | none recalled | C:V T:V(weak, one listing) S:U |
| **Right Above It** (2010) | Kane Beatz | 152-153 written, felt 72-77 (tools disagree) | minor; tonic disputed (D# minor, F# minor, A# minor) | half-time trap: 808 kick, snare on beat 3, even sixteenth hats, bursts of parade-style snare | sustained 808 on chord roots | a triumphant synth-brass fanfare with rising string-synth runs | the victory fanfare | dense in hooks; verses thin to drums, 808 and a faint held note | fanfare sits out the start of verses and returns whole | C:V T:V S:R |
| **Uproar** (2018) | Swizz Beatz, Avenue Beatz | 99 (one database), straight | UNSURE | hard straight kick and snare with stacked claps; shouted ad-libs used as percussion | short low hits locked to the kick | a fuzzy stop-start synthesizer riff reworked from a 2001 rap single (same source: a 1969 synthesizer cover record) | the stop-start riff | the riff has holes; one-beat stops | full stops on single beats | C:V (sample relationship disputed between sources) T:V(weak) S:R |

### 1.2 J. Cole

| Record (year) | Producer(s) | Tempo and feel | Key or mode | Drums | Bass | Lead or hook sound | Signature | Space | Arrangement trick | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| **No Role Modelz** (2014) | Phonix Beats; additional production J. Cole | 100 (two databases; one says 102), straight | minor; A# minor (two tools) or C minor / F minor | thudding kick, loud clap on 2 and 4, sparse hats | sub doubling a dark low riff | a low dark two-bar synth riff with a bright high pluck answering | the beat cuts out under a presidential speech sound bite | verses nearly empty: kick, clap, bass riff | full drop-out under the sound bite | C:V (the Memphis hook interpolation is RECALLED) T:V S:R |
| **MIDDLE CHILD** (2019) | T-Minus, J. Cole | 124 written (Beatport, C minor), felt 62 half-time | C minor (one store listing) | half-time trap: 808 kick, clap on beat 3, fast even hats | long gliding 808 | the brass-section stem of a 1973 Philadelphia soul record, looped, with reverb added to make it "airy" and "bigger" | the regal horn loop | horn phrase then gap; verses strip to 808 and hats | horns muted in verses and returned for hooks | C:V T:V(weak, one listing) S:R (horn stem and reverb are from sources) |
| **Power Trip** (2013) | J. Cole | 100 (backing-track listing), straight and heavy | minor (informal chord chart: B-flat minor) | heavy slow kick, big reverbed snare on the backbeat, minimal hats | a pulsing detuned low synth throb | a 1972 flute record sampled and darkened into a wobbling low loop | the lurching throb | wide: kick and snare far apart with the throb between | none recalled | C:V T:V(weak) S:R |
| **Wet Dreamz** (2014) | J. Cole (RECALLED) | UNSURE; straight boom-bap | UNSURE | a famous 1973 drum break: loose kick and snare, open hat | simple bass under the loop | a 1970s soul group record pitched up ("the chipmunk treatment") and looped | the squeaky sped-up soul loop | moderate; loop is continuous | none recalled | C:V (samples) / R (producer) T:U S:R |
| **a lot (21 Savage feat. J. Cole)** (2018) | DJ Dahi, J. White Did It | UNSURE (recalled as about 146 written, felt 73) | UNSURE | soft half-time trap: kick, clap on beat 3, light hats | sustained 808 under the loop | a soldier band's soul cover of a 1971 hit, looped whole: a pleading sung phrase over warm chords | the sung loop itself | the loop fills the mids; drums are sparse and tucked under it | none recalled | C:V T:U S:R |
| **m y . l i f e** (2021) | Jake One, Wu10, J. Cole | UNSURE | UNSURE | trap drums with a hard 808 (detail UNSURE) | 808 | a gospel-style sung hook over a soul vocal sample bed; interpolates a 2002 New York rap chorus | the churchy sung hook against hard drums | UNSURE | UNSURE | C:V T:U S:U ("bluesy production" is the only sourced description) |

### 1.3 BigXthaPlug

| Record (year) | Producer(s) | Tempo and feel | Key or mode | Drums | Bass | Lead or hook sound | Signature | Space | Arrangement trick | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| **Texas** (2022) | Aimonmyneck, Blondobeats, Blazerfxme | 72.5 (backing-track listing), about 145 written, half-time | E-flat minor (same listing) | half-time southern trap: 808 kick, sharp clap on beat 3, even hats | booming long 808 | a pedal-steel lick sample (the owner dislikes guitar leads; the transferable part is one bent, sliding phrase) | country twang over 808 | lick, then air; the baritone voice fills the low mids | none recalled | C:V T:V(weak) S:R ("pedal-steel-sampling" is from a store blurb) |
| **Mmhmm** (2023) | Bandplay, Charley Cooks | 125 (one transcription site); feel UNSURE | B-flat minor (same site) | hard programmed trap drums and clap laid over an old record | a new 808 under the old record's riff | the riff of a 1979 disco-soul record, looped | a deep hum answering the loop | little: the loop runs constantly | none recalled | C:V T:V(weak) S:R |
| **The Largest** (2024) | Bandplay, Tony Coles (one source credits Bandplay alone) | UNSURE | UNSURE | Memphis and Texas style trap drums under a sample flip (detail UNSURE) | 808 | a flipped early-1970s soul-band record (sample source credited as a 1971 song; one listing conflicts) | old record, new boom | UNSURE | UNSURE | C:V (sample credit conflicts across listings) T:U S:U |
| **All the Way (feat. Bailey Zimmerman)** (2025) | BandPlay, Charley Cooks | UNSURE | UNSURE | trap drums under a country song (detail UNSURE) | 808 | a sung country hook over strummed guitar (outside the owner's taste; listed because it is the biggest chart record) | country chorus, rap verses | UNSURE | UNSURE | C:V T:U S:U |
| **Change Me** (2024) | UNSURE | UNSURE | UNSURE | a review groups it with "northeast styled sample flipping to Memphis and Texas boom" | 808 | a chopped soul sample (which record: UNSURE) | UNSURE | UNSURE | UNSURE | C:U T:U S:U (one review line only) |

### 1.4 JID

| Record (year) | Producer(s) | Tempo and feel | Key or mode | Drums | Bass | Lead or hook sound | Signature | Space | Arrangement trick | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| **Surround Sound** (2022) | DJ Scheme, Christo, Nuri | UNSURE | UNSURE | hard drums and 808 under a soul loop; a slower, heavier second beat | 808 | the opening of a 1965 soul ballad, played first on its own and then looped as the beat | the sung soul phrase everyone already knows from a 1999 rap classic | the loop breathes where the singer breathes | beat switch to a second beat (RECALLED; search did not confirm it) | C:V T:U S:R |
| **151 Rum** (2018) | Nice Rec, Christo | 130 written (two listings), felt 65 with double-time rapping | E minor (Beatport) | restless: fast hats, hard snare, driving kick | heavy; a source calls the beat "heavy on bass" | an eerie pitched choir-like vocal sample, looped | breathless pace over a slow pulse | little | none recalled | C:V T:V S:R |
| **Never** (2016) | Christo, Childish Major | UNSURE | UNSURE | first beat sparse; second beat harder | 808 | first beat: "dramatic minimalism"; second beat: "something twisted and wailing" (a critic's words) | the switch | first half is mostly air | beat switch, listed among the best in the genre | C:V T:U S:V (critic's description) / U for instruments |
| **Off Deez (feat. J. Cole)** (2018) | ChaseTheMoney; additional production Dro Fe | UNSURE (listings conflict: 85 and 108) | UNSURE | stuttering hats, clap, distorted kick | a blown-out distorted 808 that is most of the beat | a tiny dark bell or pluck figure; almost only bass and drums | the distorted 808 | large; the top of the beat is nearly empty | none recalled | C:V T:U S:R |
| **Dance Now** (2022) | Christo, Aviad | UNSURE | UNSURE | hard drums, 808 | 808 | a wordless men's devotional melody from a 2014 folk recording, chopped | the wordless chant chop | the chant leaves gaps for the drums | none recalled | C:V T:U S:R (sample and "chopped" are from sources) |

### 1.5 Connor Price

| Record (year) | Producer(s) | Tempo and feel | Key or mode | Drums | Bass | Lead or hook sound | Signature | Space | Arrangement trick | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| **Spinnin (with Bens)** (2022) | Christian Sagum, 100graham (one fan-facts site) | 140 written, B minor (automated, from research/03), felt 70 | B minor (automated) | tight, fully on-grid trap: short clicky kick, bright snap or clap, crisp hats | clean rounded 808 that glides at phrase ends | a bright short-decay pluck or bell riff, one bar (lane-level description from research/03, not a per-song source) | the riff alone for two bars, then everything at once | made by mutes: drums vanish for a beat and return | stop-start mutes | C:V(weak) T:V(weak) S:R |
| **Violet (with Killa)** (2022) | UNSURE | UNSURE | UNSURE | UNSURE (see the lane notes in research/03) | UNSURE | UNSURE | first Canadian gold single | UNSURE | UNSURE | C:U T:U S:U |
| **Trendsetter (with Haviah Mighty)** (2023) | UNSURE | UNSURE | UNSURE | UNSURE | UNSURE | UNSURE | UNSURE | UNSURE | UNSURE | C:U T:U S:U |
| **Buddy (with Hoodie Allen)** (2022) | UNSURE | UNSURE | UNSURE | UNSURE | UNSURE | UNSURE | UNSURE | UNSURE | UNSURE | C:U T:U S:U |

### 1.6 T.I.

| Record (year) | Producer(s) | Tempo and feel | Key or mode | Drums | Bass | Lead or hook sound | Signature | Space | Arrangement trick | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| **What You Know** (2006) | DJ Toomp; additional keys Wonder Arillo | 147-148 written (three tools), felt 74 half-time | minor; E-flat minor (two tools) or B-flat minor | 808 kick, cracking snare on beat 3, even sixteenth hats with brief stutters; the drums were reworked to hit harder | 808 sub on the chord roots | towering sustained synth-brass and saw-string chords replaying the melody of a 1970 soul record, slow and wide | the slow majestic synth chords over fast hats | the chords are long, so the drums can stay sparse beneath them | none; one loop, hook written "within 10 minutes" | C:V T:V S:R (replayed soul melody, the synth-and-sampler build and the reworked drums are from sources) |
| **Bring Em Out** (2004) | Swizz Beatz | 98.6 (two listings), straight | UNSURE | drumline style: rattling snare figures, big kick, claps | short low hits with the kick | a two-word shout chopped from a 2003 rap album track, with blaring horn stabs | the chopped shout as the hook | stab, then drums alone | the beat stops for the shout | C:V T:V S:R |
| **Rubber Band Man** (2003) | David Banner | 77 felt (one automated reading), about 154 written | D# major (automated, 68% confidence) | 808 kick, clap, slow half-time pulse | 808 | an ascending organ riff, called "hypnotic" and "pure halftime show" by reviewers | the climbing organ | the riff climbs then stops; a gap before it restarts | none recalled | C:V T:V(weak) S:V (organ riff) / R (drums) |
| **U Don't Know Me** (2005) | DJ Toomp | UNSURE | UNSURE (recalled minor) | heavy 808, snare on beat 3, even hats | 808 | menacing synth-brass stabs with a tense string-synth line | the stabbing brass | stabs with gaps | none recalled | C:V T:U S:R |
| **Top Back** (2006) | Mannie Fresh | UNSURE | UNSURE | drum-machine 808 kit | 808 | regal brass fanfare stabs; critics call the beat "regal" | the regal stabs | UNSURE | UNSURE | C:V T:U S:R ("regal" is from a source) |
| **Whatever You Like** (2008) | Jim Jonsin | about 150 written, felt 75 (RECALLED) | UNSURE | slow half-time kick and clap, even hats | clean sustained 808 | a bright airy saw-synth arpeggio and pads (leans pop and trance: a drift warning, not a model) | the glittering synth | moderate | none recalled | C:V T:R S:R |

### 1.7 Ludacris

| Record (year) | Producer(s) | Tempo and feel | Key or mode | Drums | Bass | Lead or hook sound | Signature | Space | Arrangement trick | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| **Stand Up** (2003) | Kanye West; co-production Ludacris | 99 (one automated reading), straight | minor (automated, low confidence) | stomping kick, hand claps on 2 and 4, almost no hats | a squelchy low synth riff that is also the hook | the same four-note low synth riff with chanted stabs | the stomp and the riff; a source calls the beat "catchy but not particularly ostentatious" | big gaps between riff notes | none recalled | C:V T:V(weak) S:R |
| **Move Bitch** (2002) | KLC | 89 (three listings), straight | UNSURE (recalled minor) | pounding kick, parade snare, crash hits | low hits doubling the stabs | ominous orchestral stabs: low brass and strings hitting together | the shouted chant hook over the stabs | stab, then drums | none recalled | C:V T:V S:R |
| **Southern Hospitality** (2000) | The Neptunes | UNSURE; straight | UNSURE | dry stuttering kick pattern, loud clap, no reverb | short synth bass notes with the kicks | a staccato detuned synth stab on a few notes | the dryness: every hit stops dead | very empty; the stab leaves holes | none recalled | C:V T:U S:R |
| **Rollout (My Business)** (2001) | Timbaland | UNSURE; straight | UNSURE (a backing-track cover is in D minor) | stutter-step kicks, snappy snare | short low notes | a blaring staccato synth-horn fanfare riff | the horn riff | riff and kick take turns | none recalled | C:V T:U S:R |
| **What's Your Fantasy** (2000) | Bangladesh | UNSURE; straight | UNSURE | 808 kick pattern, claps | 808 | a plucked staccato string-synth riff (detail UNSURE) | the plucked riff | UNSURE | UNSURE | C:V T:U S:U |
| **How Low** (2010) | T-Minus | UNSURE (recalled half-time) | UNSURE | sparse 808 kick, claps | big sub 808 | one line from a 1987 rap record pitched up and down as the hook | the pitched vocal line | large; drums and sub with the vocal line between | the beat cuts for the pitched line | C:V (sample from one weak source, also RECALLED) T:U S:R |

### 1.8 Jadakiss

| Record (year) | Producer(s) | Tempo and feel | Key or mode | Drums | Bass | Lead or hook sound | Signature | Space | Arrangement trick | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| **We Gonna Make It (feat. Styles P)** (2001) | The Alchemist | UNSURE; straight boom-bap | UNSURE | hard kick, snare on 2 and 4 | plain bass under the loop | a string-and-horn fanfare from a 1978 soul record, looped | the triumphant fanfare loop | loop is continuous; drums punch through it | none recalled | C:V T:U S:R |
| **Why (feat. Anthony Hamilton)** (2004) | Havoc | UNSURE; straight | UNSURE | plain knocking kick and snare | simple low notes | a tuned-mallet figure from a 1976 progressive rock record, used "throughout" | the mallet loop under a sung hook | moderate | none recalled | C:V T:U S:R (sample is from sources; "mallet" is RECALLED) |
| **Knock Yourself Out** (2001) | The Neptunes | UNSURE; straight | UNSURE | dry, tight kick and clap | short synth bass | staccato synth stabs (detail UNSURE) | UNSURE | dry and open | UNSURE | C:V T:U S:U |
| **Time's Up (feat. Nate Dogg)** (2004) | Scott Storch | UNSURE; straight | UNSURE | hard clap, knocking kick | low piano or synth bass | a staccato minor piano and string-synth riff (detail UNSURE) | UNSURE | UNSURE | UNSURE | C:V T:U S:U |
| **Who's Real** (2009) | Swizz Beatz (one listing adds Snagz) | UNSURE | UNSURE | stomping club drums with claps | short low hits | a chant hook over synth stabs (detail UNSURE) | the call-and-answer chant | UNSURE | UNSURE | C:V T:U S:U |
| **The Champ Is Here** (2004) | Green Lantern (RECALLED, not confirmed) | UNSURE; straight | UNSURE | pounding kick and snare | low hits | a crowd chant looped from a boxing film | the chant | chant, then drums | none recalled | C:R T:U S:R |

### 1.9 Usher

| Record (year) | Producer(s) | Tempo and feel | Key or mode | Drums | Bass | Lead or hook sound | Signature | Space | Arrangement trick | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| **Yeah! (feat. Lil Jon and Ludacris)** (2004) | Lil Jon | 105 (Wikipedia, sheet music 104), straight | G minor (published sheet music) | booming 808 kick, hand claps on 2 and 4, thin hat ticks | 808 hits with the kick | a piercing high four-note synth riff, the same every bar | the synth riff | nothing between the high riff and the low 808: the middle is left open | none; the riff only drops out and returns | C:V T:V S:R |
| **U Don't Have to Call** (2001) | The Neptunes | 100 (two listings), straight | A-flat major or its relative F minor | dry snappy kick and snare, tight | short bass notes | staccato keyboard chord stabs | the dry stab pattern | stabs with holes | none recalled | C:V T:V S:R |
| **Love in This Club (feat. Young Jeezy)** (2008) | Polow da Don | 137-138 written (two listings), felt 69 | C major (Hooktheory only) | slow half-time kick and clap, even hats | sustained 808 | wide, slowly swelling saw-synth chords (leans trance: a drift warning) | the synth swell | little; the chords fill everything | none recalled | C:V T:V S:R |
| **Caught Up** (2004) | Dre & Vidal | 110 (two listings), straight | major; tonic disputed | driving live-feel kick and snare | active bass line | punchy horn-section stabs (leans funk: a drift warning) | the horn stabs | little | none recalled | C:V T:V S:R |
| **Confessions Part II** (2004) | Jermaine Dupri (co-written with Bryan-Michael Cox) | 138 listed (one site), felt 69 | UNSURE (three tools, three answers) | slow 808 kick, clap on the backbeat, even hat ticks | sustained 808 | a plucked harp-like synth arpeggio with soft strings | the plucked arpeggio | open; few hits per bar | none recalled | C:V T:V(weak) S:R |
| **Lil Freak (feat. Nicki Minaj)** (2010) | Polow da Don, Blac Elvis | UNSURE | UNSURE (recalled minor) | stomping kick and clap | heavy low hits | a "manipulated" chunk of a 1973 soul hit, darkened into an ominous riff | the darkened soul sample | the riff leaves gaps | none recalled | C:V T:U S:R |

### 1.10 Drake

| Record (year) | Producer(s) | Tempo and feel | Key or mode | Drums | Bass | Lead or hook sound | Signature | Space | Arrangement trick | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| **Started from the Bottom** (2013) | Mike Zombie (RECALLED; additional production 40, RECALLED) | 86 (four listings), backbeat on 2 and 4 | ambiguous: A-flat major, E-flat minor and E Lydian are all reported | snappy snare or clap on the backbeat, skittering hats, kicks in off-beat pairs | 808 hits few and far between | a short hazy piano-and-pad figure that sounds filtered and partly reversed | the eerie two-bar loop | large: long stretches of hats and one kick | drums cut in and out under the loop | C:R T:V S:R |
| **God's Plan** (2018) | Cardo, Yung Exclusive, Boi-1da (and 40, RECALLED) | 77 felt / 154 written (four listings) | E minor (most consistent reading) | even trap hats, soft clap, a punchy kick that still sounds full when the bass leaves | warm sub 808 | muffled low-passed pad chords with a soft pluck on top | the warm muffled chords | the pad is quiet, so the drums sit in open air | the bass drops out at 2:41 and the kick carries alone | C:V (partial) T:V S:R (the 2:41 bass drop-out is from an engineer's review) |
| **Nonstop** (2018) | Tay Keith, No I.D., Noel Cadastre | 155 written / 77 felt (four listings) | UNSURE (G, G-flat minor and F# minor reported) | tight ticking hats, dry clap, kick doubling the 808 | a deep 808 line with long gaps is most of the beat | a murmured 1995 Memphis rap phrase looped low in the mix; almost no melody | the 808 pattern and the murmur | huge: 808, clap and air | 808 drops away for bars at a time | C:V T:V S:R |
| **0 to 100 / The Catch Up** (2014) | Boi-1da, Vinylz, Frank Dukes (first beat); Nineteen85, 40 (second beat) | UNSURE | UNSURE | hard clipped kick and snare, sparse hats | sub hits with the kick | a custom-made keyboard sample "chopped", "sped up" and given drums; second beat built on an unreleased electronic beat | the murky sped-up loop | first beat tight; second beat slow and mostly air | beat switch into a slow second beat | C:V T:U S:R (the chop, speed-up and second-beat source are from sources) |
| **Headlines** (2011) | Boi-1da, 40 | 151 written (one listing), felt 76 | F# minor (same listing) | half-time kick and clap with parade-style snare bursts | 808 | a stabbing bright synth-chord riff | the synth stabs | moderate | none recalled | C:V T:V(weak) S:R |
| **Nice for What** (2018) | Murda Beatz (co-producers RECALLED, not checked) | 94 (one blog analysis), straight | F minor (same blog) | a 1986 New Orleans break: rattling snare pattern and hand claps, hard edits | sub under the break | a sung phrase from the end of a 1998 soul-rap ballad, sped up and chopped | the sped-up sung chop | created by cuts: the beat is chopped away and slammed back | hard cuts, stutter edits and a break-down of chopped breaks | C:V T:V(weak) S:R |

### 1.11 Notes on selection

- **Usher** is an R&B singer; the six rows are the records whose instrumentals a rapper could use,
  plus two (a trance-leaning one and a funk-leaning one) kept as **drift warnings** because they are
  among his biggest hits.
- **BigXthaPlug's** biggest chart record is a country collaboration with a strummed-guitar hook. It is
  listed for honesty and used for nothing. His sound for this project is the soul-loop-and-808 one.
- **Connor Price**: only one producer credit could be found and no per-song description. The lane
  notes in `research/03-artist-vocabulary.md` are the best available source and are a listening
  analysis, not a sourced one.
- One record is in through a feature (the 2018 Atlanta single that carries a J. Cole verse). Three
  others carry two of the ten artists at once and are listed under the lead artist only.
- Several sample sources are jazz, funk, disco or progressive rock records. That does not make the
  beats jazz or funk: in every case the producer took **one short object** (a horn stem, a flute
  phrase darkened, a mallet figure, a bass riff) and put hard dry drums under it. The lesson for the
  generator is in the `avoid` lists: name the object, never the genre it came from.

---

## 2. Archetypes

Twelve recipes distilled from the tables. The same twelve are in `research/10-archetypes.json`. The
JSON holds only the neutral strings; the "felt tempo" and "confidence" lines below are in this file
only.

`bpmWritten` is the tempo to write in a prompt. `halfTime: true` means the snare is felt on beat 3
of that written tempo (so the body moves at half of it).

### 2.1 One-word chop over a bare 808 (`one-word-chop-bare-808`)

- **From:** Lil Wayne - A Milli; Lil Wayne - 6 Foot 7 Foot; Ludacris - How Low; T.I. - Bring Em Out; Drake - Nonstop; Jadakiss - The Champ Is Here
- **Era and region:** 2004-2018; Atlanta, New Orleans, Memphis
- **Tempo:** write 148 to 158, half-time. 74 to 79 felt. Two of the six source records run the same recipe in straight time at about 98.
- **Confidence:** Strong. Five of six have verified credits and samples (one sample from a single weak source); three have verified tempos.
- **Drums:** The kick is a long tuned 808 that lands off the beat as often as on it and leaves one strong beat of every bar empty. One dry clap or cracking snare on beat 3 of the half-time count, identical every bar. Hats are few or absent; a clipped grunt or rim tick keeps time in their place. A short burst of fast snare ticks sits at the same spot in every bar as a fixed part of the loop. The drums are the loudest thing in the mix and the chop sits just under the clap.
- **Bass:** The 808 kick is the only bass: one or two pitches, each note held until it dies. Each 808 note ends before the next one starts for at least half the bar. On small speakers the 808 is heard by its gritty upper edge.
- **Candidate leads:**
  - one spoken word chopped from an old rap sample, pitched down and retriggered all bar long
  - a two-word shout chopped short and hit like a drum
  - a work-song call chopped into three syllables, each on its own pad
  - a pitched-down grunt used as a metronome tick
  - a single baritone choir syllable cut hard at both ends
  - a slurred half-speed phrase with the end of each word cut away
  - one low brass blat sampled and replayed as a one-note riff
  - a crowd chant looped from a film scene, clipped and dry
  - a murmured street phrase looped low under the drums
- **Signatures:** the chop is the only pitched thing above the bass; the same syllable two or three times in a row, then a hole; a one-bar loop that stays identical all song; sections are made only by muting the 808 or the chop; the chop is filtered dull in verses and opened up for the hook.
- **Space:** Everything between the chop, the 808 and the clap is empty air. Whole bars of drums alone, and whole bars of the chop alone. Beat 1 or beat 3 is left to the 808 tail with nothing on top.
- **Mood:** swagger, defiance, menace, hunger, cold
- **Avoid (so it does not drift):** chord progression, pads, piano chords, sung melody, melodic vocal run, synth arpeggio, four-on-the-floor kick, snare lead-in at bar ends, sidechain pumping, DJ scratches

### 2.2 Majestic synth-brass southern trap (`regal-synth-brass-trap`)

- **From:** T.I. - What You Know; T.I. - U Don't Know Me; T.I. - Top Back; T.I. - Rubber Band Man; Lil Wayne - Right Above It; J. Cole - MIDDLE CHILD; Ludacris - Rollout (My Business)
- **Era and region:** 2001-2019; Atlanta and the Gulf South
- **Tempo:** write 124 to 156, half-time. 62 to 78 felt. The verified readings are 124, 147 to 148, 152 to 153 and about 154 written.
- **Confidence:** Strong on credits (all seven verified). Tempo verified on four. Instrument detail is recalled except the looped soul horn stem and the organ riff.
- **Drums:** Half-time: 808 kick on beat 1 with one or two extra kicks late in the bar, cracking snare on beat 3. Hats tick in even sixteenths with a brief double-speed stutter at a fixed spot in the bar. The snare is tight, bright and dry, closer to a military field snare than a clap. Drums stay identical bar to bar while the brass does the moving.
- **Bass:** Long 808 notes on the chord roots, each held under the brass chord above it. The 808 slides down into the last note of the phrase. The sub is steady and loud, a little below the snare in level.
- **Candidate leads:**
  - a wall of synth brass holding slow three-note chords
  - a sampled soul horn section looped with a long hall tail
  - low trombones and tuba playing a four-note fanfare in unison
  - an ascending organ riff, one hand, climbing a scale and stopping
  - a baritone choir holding one wordless chord per bar
  - a horn-like synth swelling into each chord
  - a sawtooth string synth doubling the brass an octave up
  - a soul horn stab pitched down until it drags
  - a tubular bell struck once at the top of each phrase
- **Signatures:** a slow regal melody of three to five long notes over fast hats; the fanfare answers itself: phrase, gap, lower phrase; the brass sits out the first bars of a verse and returns whole; a soul melody replayed on synths; big hall tail on the lead and bone-dry drums.
- **Space:** Long held chords leave rhythmic space, so the drums stay sparse beneath them. A full bar of 808 and hats alone between fanfare phrases. Verses strip to drums, 808 and one faint sustained note.
- **Mood:** triumph, proud, swagger, defiance
- **Avoid (so it does not drift):** festive marching band, brass band, trumpet solo, big band, movie trailer, supersaw trance lead, bright pop major, jazz chords, funk horn riffs, cymbal swells, timpani

### 2.3 Sped-up soul loop over hard straight drums (`sped-up-soul-triumph`)

- **From:** Jadakiss - We Gonna Make It; J. Cole - Wet Dreamz; Drake - Nice for What; JID - Surround Sound; Drake - 0 to 100 / The Catch Up
- **Era and region:** 2001-2022; New York, North Carolina, Atlanta, Toronto
- **Tempo:** write 86 to 100, straight time. Straight time, backbeat on 2 and 4. Only one of the five has a tempo reading (94); the range is that reading plus recall.
- **Confidence:** Samples verified on all five. Tempo UNSURE on four.
- **Drums:** Straight time: hard kick on 1 and the and of 2, loud snare on 2 and 4. The snare is a thick sampled crack with its original room still on it. Hats are a loose eighth-note tick lifted with the snare, uneven by nature. Kick and snare are louder than the loop and cut it down each time they hit.
- **Bass:** A plain sub note under each kick, following the roots of the loop. The low end of the loop is filtered away so only the new bass is heard.
- **Candidate leads:**
  - a 1970s soul string-and-horn fanfare pitched up and looped
  - a soul singer's two-word phrase pitched up until it squeaks
  - a soul ballad piano intro chopped into four pieces and reordered
  - a group harmony ooh sped up and cut away mid-breath
  - a soul horn stab and the gasp before it, as one chop
  - a slowed baritone soul phrase dragging behind the beat
  - a gospel choir shout chopped to a single chord hit
  - the last bar of a soul song looped so it hangs unresolved
- **Signatures:** the loop is one or two bars and audibly cut: the splice is heard; the chop restarts mid-word; a pitched-up sample against heavy, slow, dry drums; the loop goes silent and the drums carry alone for a bar; hard-edited and radio clean.
- **Space:** The loop has a hole where the singer breathes and it stays empty. Verses filter the loop down to a dull murmur under the drums. Single-beat full stops before the loop restarts.
- **Mood:** triumph, proud, hunger, grit
- **Avoid (so it does not drift):** jazzy soul, electric piano, walking bass, saxophone, brushed drums, lounge, smooth, lo-fi, sweet string pad, funk rhythm guitar, DJ scratches, vinyl crackle

### 2.4 Old soul loop under a new southern 808 (`soul-loop-southern-boom`)

- **From:** BigXthaPlug - Mmhmm; BigXthaPlug - The Largest; BigXthaPlug - Change Me; BigXthaPlug - Texas; J. Cole - a lot (21 Savage feat. J. Cole); J. Cole - m y . l i f e
- **Era and region:** 2018-2025; Texas, Memphis, Atlanta
- **Tempo:** write 125 to 150, half-time. 62 to 75 felt. Verified readings are 125 and about 145 written; the rest are UNSURE.
- **Confidence:** Credits and samples mostly verified; drum and tempo detail weak. One review describes the style as northeastern sample flipping joined to Memphis and Texas boom.
- **Drums:** Half-time drums laid on top of an old sample: 808 kick, sharp clap on beat 3. Hats in steady quiet sixteenths, lower in level than the loop. The clap is layered with a tight snare so it cracks through the sample. The kick pattern is simple and heavy: beat 1, then one late kick near beat 3.
- **Bass:** A booming long 808 retuned to the loop, replacing the old bass. 808 notes glide between two pitches at the end of the phrase. The 808 is the loudest element and the loop sits a little behind it.
- **Candidate leads:**
  - a 1970s soul band riff looped for two bars with thick low mids
  - a deep male hum answering the loop
  - a pleading sung soul phrase looped whole
  - a single bent, sliding note phrase from an old country-soul sample
  - a soul horn section pitched down a third so it drags
  - a baritone gospel choir chord chopped on the beat
  - a soul organ chord held and cut hard
  - a chopped tenor wail from an old live take
- **Signatures:** an old warm sample under a new cold 808; the low mids are full: a baritone presence; the loop is recognisable inside two seconds; a hum or grunt answers the hook; the sample is the only music; nothing is played on top.
- **Space:** The loop runs constantly, so space comes from muting the drums. The 808 leaves beat 2 and beat 4 empty. Hook and verse differ only by the 808 going silent for a bar.
- **Mood:** swagger, proud, grit, triumph
- **Avoid (so it does not drift):** slap bass, disco hats, funk groove, jazz guitar, country strumming, acoustic guitar lead, party chant, bright synth pluck, four-on-the-floor kick

### 2.5 Staccato stutter-step minimal (`dry-stutter-minimal`)

- **From:** Ludacris - Southern Hospitality; Jadakiss - Knock Yourself Out; Usher - U Don't Have to Call; Ludacris - Stand Up; Ludacris - What's Your Fantasy; Ludacris - Rollout (My Business)
- **Era and region:** 2000-2004; Virginia, Atlanta, Chicago
- **Tempo:** write 92 to 105, straight time. Straight time. Verified readings are 99 and 100; the low end of the range is recall.
- **Confidence:** Credits verified on all six. Sound detail is recalled, weakest on two of them.
- **Drums:** Kicks come in tight pairs a sixteenth apart, then a hole where a kick is expected. One loud bone-dry clap or snare on 2 and 4. Hats are sparse; a rim click or tongue-click sound ticks in their place. Every drum is short and dead, with its tail cut. The pattern is two bars long and repeats exactly.
- **Bass:** A short synth bass note doubling some of the kicks, always clipped. The low riff and the hook riff are the same line an octave apart. The silence between bass notes is as long as the notes.
- **Candidate leads:**
  - a detuned staccato synth stab on two notes
  - a squelchy low synth riff of four notes
  - a plucked key hit muted short
  - a blaring synth-horn blat, one note, repeated
  - a plucked string-synth figure, dry and clipped
  - a baritone choir stab cut to a sixteenth
  - a low piano note hit hard and choked
  - a tuned wood-block knock playing the riff
- **Signatures:** the riff is three or four notes and shorter than one bar; more silence than sound inside each bar; every hit stops dead, bone dry; the drum pattern is as much the hook as the riff; one odd percussion one-shot where a hat would be.
- **Space:** A full beat of total silence, twice a bar. The riff and the kick take turns and rarely hit together. Every sound is short; the gaps are the sustained part.
- **Mood:** swagger, cold, defiance
- **Avoid (so it does not drift):** funk guitar, slap bass, disco, funk horn section, swing feel, reverb wash, pads, house piano, electro, techno

### 2.6 Stomp-and-shout drumline club (`stomp-and-shout-drumline`)

- **From:** T.I. - Bring Em Out; Lil Wayne - Uproar; Jadakiss - Who's Real; Ludacris - Move Bitch; Ludacris - Stand Up; Drake - Headlines
- **Era and region:** 2002-2018; New York, Atlanta, New Orleans
- **Tempo:** write 89 to 100, straight time. Straight time. Verified readings are 89, 98.6, 99 and 99. One source record uses the same snare language in half-time at 151 written.
- **Confidence:** Credits verified on all six; tempo on five. Drum detail recalled.
- **Drums:** Straight time: a stomping kick on 1 and 3 and a hard snare on 2 and 4. The snare is a snappy military field snare: one bright dry crack, tuned high. A quiet second snare tap sits right beside the main hit, like two hands. Hand claps are stacked on the snare, slightly spread in time. Hats are minimal and the kick and snare carry everything.
- **Bass:** Short hard low hits locked to the kick, one pitch for most of the bar. A low brass or synth blat doubles the bass on the stabs.
- **Candidate leads:**
  - a shouted two-word phrase chopped from a rap sample
  - low brass and low strings hitting one ominous stab together
  - a fuzzy stop-start riff from an old synthesizer sample
  - a crowd chant on one pitch
  - blaring low horn stabs on the off-beats
  - a baritone choir shout, one syllable, on beat 1
  - trombones sliding into a single low note
  - a siren-like synth bend held for two beats
- **Signatures:** the hook is a shout, with rhythm doing the work of melody; the stab lands with the kick and the bar after it is bare; the whole beat stops for one beat and slams back; the drums sound like a drumline in a gym: dry, loud, close; one riff, one bar, all song.
- **Space:** Stab, then three beats of drums alone. One-beat full stops with total silence. Verses are kick, snare and a single low note.
- **Mood:** defiance, swagger, menace, triumph
- **Avoid (so it does not drift):** festive marching band, brass band, whistles, carnival, party horns, tom fills, snare rolls, big band, air horn, EDM horns

### 2.7 Tiny high riff over 808 and claps (`high-riff-808-clap`)

- **From:** Usher - Yeah!; Lil Wayne - Go DJ; T.I. - Rubber Band Man; Ludacris - What's Your Fantasy
- **Era and region:** 2000-2004; Atlanta, New Orleans
- **Tempo:** write 96 to 108, straight time. The model record is 105 straight. Two of the four source records sit at 77 to 79 felt with fast hats, so the recipe also works at about 154 to 158 written, half-time.
- **Confidence:** Credits verified on all four. The key and tempo of the model record are verified from published sheet music.
- **Drums:** A drum-machine 808 kit: booming kick, hand clap on 2 and 4. Hats are a thin metallic tick in steady eighths or sixteenths. A cowbell or rim tick answers the clap. One kick, one clap, one hat, each a single unlayered sound.
- **Bass:** The long tail of the 808 kick is the bass, tuned to the root of the riff. One low note per bar, sometimes two.
- **Candidate leads:**
  - a piercing high synth lead playing four notes
  - an ascending organ riff, five notes up and stop
  - a siren-like synth bend rising a fourth
  - a staccato string-synth pluck riff
  - a thin sine lead with a fast slide between notes
  - low brass answering the high riff an octave down
  - a baritone choir hey stab on the off-beat
  - a slurred low synth-brass note bending down under the riff
- **Signatures:** one tiny high riff repeated every bar for the whole song; a huge gap in the middle register between the riff and the 808; claps wide and loud, like a room of hands; the riff keeps one set of pitches and only goes silent and returns.
- **Space:** The middle register is open: high riff, low 808, air between. The riff rests for half of every bar. Verses lose the riff and keep the clap and the 808.
- **Mood:** swagger, proud, defiance
- **Avoid (so it does not drift):** trance lead, rave stabs, EDM, big room, supersaw chords, techno kick, four-on-the-floor kick, pop chorus lift, electro house bass

### 2.8 Sparse filtered keys with long 808s (`filtered-keys-long-808`)

- **From:** Drake - Started from the Bottom; Drake - God's Plan; J. Cole - No Role Modelz; J. Cole - Power Trip; Lil Wayne - Lollipop
- **Era and region:** 2008-2018; Toronto, North Carolina, Miami
- **Tempo:** write 148 to 172, half-time. 74 to 86 felt. Verified readings: 74, 77 (154 written), 86, and two at 100 straight. The recipe works either as half-time at 148 to 172 or straight at 86 to 100.
- **Confidence:** Strong: all five have tempo readings; four have verified credits.
- **Drums:** A snappy clap or rimmed snare on the backbeat, dry and forward. Kicks are few: two or three a bar, placed off the beat, with a clear hole. Hats tick quietly in sixteenths and thin out to silence for a beat. The drums are much louder and drier than the keys.
- **Bass:** Long warm 808 notes that ring into silence. The 808 moves between only two or three pitches. The bass leaves for a stretch and the kick carries alone.
- **Candidate leads:**
  - a short piano figure low-passed until it sounds like it is in the next room
  - a muffled warm pad holding two chords
  - a hazy piano loop that sounds played backwards
  - a thin buzzing synth line stepping down a minor scale
  - a darkened breathy sample wobbling in pitch
  - a low piano note struck once per bar with a long tail
  - a slurred pitched-down choir pad heard through a wall
  - a bell-like pluck answering every second bar
  - a baritone hum sample looped under the keys
- **Signatures:** the melody is dull and far away, the drums bright and close; a two-bar loop that hangs unresolved; major or minor is hard to tell; the drum and 808 pattern is as much the hook as the keys; one stop where everything cuts for a single sound.
- **Space:** The keys are quiet enough that the gaps between drum hits feel empty. Whole beats with only the 808 tail ringing. Stretches where the bass leaves and only kick, clap and keys remain.
- **Mood:** cold, hunger, proud, swagger
- **Avoid (so it does not drift):** jazzy chords, electric piano, lo-fi, chillhop, smooth, lush pads, ambient wash, sad piano ballad, pop chorus

### 2.9 Eerie chant over a blown-out 808 (`eerie-chant-menace`)

- **From:** JID - 151 Rum; JID - Dance Now; JID - Off Deez; JID - Never; Usher - Lil Freak; Ludacris - Move Bitch
- **Era and region:** 2002-2022; Atlanta, New Orleans
- **Tempo:** write 130 to 170, half-time. 65 to 85 felt. Only one verified reading (130 written); the top of the range is recall and one listing of 85 that another listing contradicts.
- **Confidence:** Credits and samples verified on all six. Tempo UNSURE on four.
- **Drums:** Half-time with a restless top: hats in fast even ticks that break into brief triple-speed bursts mid-bar. A hard short snare on beat 3 with a rim tick just after it. Kicks cluster in twos and threes late in the bar and leave beat 1 to the 808 alone. The drums are dry, clipped and very loud.
- **Bass:** A distorted 808 with a gritty edge, long notes that bend down at the end. The 808 plays its own rhythm against the kick. Some bars carry the 808 only on the last two beats.
- **Candidate leads:**
  - a wordless male group chant chopped into a four-note riff
  - a pitched-down choir phrase looped until it sounds wrong
  - a single cold bell note repeated with a long dark tail
  - a wailing bent sample that slides up and hangs
  - a darkened soul chord swell cut hard
  - low strings sawing one note in short strokes
  - a baritone choir drone on one note
  - a detuned low piano two-note figure
  - a slurred half-speed moan chopped at the breath
- **Signatures:** an old sacred-sounding sample over violent drums; the 808 is distorted on purpose; the riff sits in a minor mode and stays dark; double-time energy on top of a slow half-time pulse; a second, different beat arrives by hard cut.
- **Space:** The chant leaves the second half of the bar empty. Bars where the hats stop and only the 808 and snare remain. The lead goes silent for whole stretches and the drums stay.
- **Mood:** menace, hunger, defiance, cold, grit
- **Avoid (so it does not drift):** horror movie score, cinematic strings, dubstep wobble, trap EDM, festival, choir singing words, hymn, jazz chords, drill slides on every note

### 2.10 Two beats joined by a hard cut (`two-beats-one-edit`)

- **From:** JID - Surround Sound; JID - Never; Drake - 0 to 100 / The Catch Up; Drake - Nice for What
- **Era and region:** 2014-2022; Atlanta, Toronto
- **Tempo:** write 86 to 100, straight time. First beat straight; second beat felt at about half the pulse. Tempo is UNSURE on three of the four; the range rests on one reading of 94 plus recall.
- **Confidence:** Two of the three switches are verified from sources; the third is recalled. The fourth record is here for its hard cuts and stutter edits.
- **Drums:** First beat: hard clipped kick and snare in straight time under a chopped loop. Second beat: slower and heavier, half the pulse, with the snare alone on beat 3. Each beat keeps one fixed pattern for its whole stretch. The cut lands on a downbeat, straight in, with the first beat simply ending.
- **Bass:** First beat: short sub hits with the kick. Second beat: long sustained 808 notes that sag in pitch.
- **Candidate leads:**
  - a sped-up soul phrase, then the same phrase slowed and darkened
  - a chopped keyboard loop, then a hazy underwater pad
  - a bright choir chop, then the same choir pitched down an octave
  - low brass stabs, then one held low brass note
  - a soul piano loop, then a single piano note with a long tail
  - a chopped chant, then its last syllable looped
- **Signatures:** two finished beats placed side by side; the second beat sits in a different key and feels slower; a single beat of silence or one shouted word at the join; the second beat has fewer elements than the first.
- **Space:** The second beat is emptier: about half as many hits per bar. One clean gap at the join. The loop of the first beat is cut mid-phrase.
- **Mood:** hunger, defiance, cold, swagger
- **Avoid (so it does not drift):** riser, reverse cymbal, drum fill into the switch, filter sweep, tape stop, DJ scratch, gradual tempo change, key change inside one beat, EDM drop

### 2.11 Clean plucked riff with stop-start mutes (`pluck-bell-stop-start`)

- **From:** Connor Price - Spinnin; Connor Price - Violet; Connor Price - Trendsetter; Connor Price - Buddy
- **Era and region:** 2022-2023; Toronto and online
- **Tempo:** write 130 to 145, half-time. 65 to 72 felt. From the automated readings in research/03 (140 for the biggest record).
- **Confidence:** Weakest archetype. Only one producer credit found, from a fan-facts site; the sound description is the lane-level listening analysis in research/03, not per-song sources.
- **Drums:** Tight on-grid half-time: a short clicky kick and a bright snap or clap on beat 3. Crisp closed hats in even eighths. Finger snaps and rim clicks carry the top instead of busy hats. The whole kit goes silent for one beat and returns on the next downbeat.
- **Bass:** A clean rounded 808 with a short decay, pitched to the root. The 808 glides to the next note at the end of the phrase. The 808 answers the riff: riff, then bass, in turns.
- **Candidate leads:**
  - a short-decay synth pluck playing a one-bar minor riff
  - a glassy bell patch, four notes
  - a dry mallet riff in one register
  - a thumb-key pluck with a quick echo
  - a plucked string-synth figure in a single register
  - a low piano stab choked short
  - a baritone choir stab answering the pluck
  - a muted low brass pop on the off-beat
- **Signatures:** the riff is heard alone for two bars, then everything at once; constant mutes: one element at a time goes silent for a beat or a bar; everything on the grid and very clean; the riff is present in every section; short songs, two to three minutes.
- **Space:** Space is made by mutes: the drums vanish for a beat. A bar with only the 808 and snaps. One full stop of silence before the hook.
- **Mood:** swagger, proud
- **Avoid (so it does not drift):** nursery-rhyme cuteness, toy piano, cartoon musical pop, ukulele, whistle hook, comedy sound effects, risers, DJ scratches, EDM, bright major key

### 2.12 Slow snap and sub with one synth line (`slow-snap-one-synth`)

- **From:** Lil Wayne - Lollipop; Usher - Confessions Part II; Usher - Love in This Club; T.I. - Whatever You Like
- **Era and region:** 2004-2008; Atlanta, Miami
- **Tempo:** write 138 to 150, half-time. 69 to 75 felt. Verified readings: 74, 137 to 138 written, 138 written; one recalled at about 150.
- **Confidence:** Credits verified on all four; tempo on three. This is the archetype closest to pop and trance: two of its four source records are drift warnings, kept because they are among those artists' biggest hits.
- **Drums:** A slow kick and a finger snap or soft clap on the backbeat, with very few hits per bar. Hats tick evenly and quietly. The snap is dry and close and nothing rings after it.
- **Bass:** Long clean sub 808 notes. The bass follows the same short scale figure as the lead, an octave or two down.
- **Candidate leads:**
  - a thin buzzing synth stepping through a truncated minor scale
  - a plucked harp-like synth arpeggio of four notes
  - a baritone synth-brass line holding long notes
  - a low choir pad on two chords
  - a slurred pitched-down choir swell
  - a soft bell on the off-beat
  - a low piano figure of three notes with a long tail
- **Signatures:** snap, sub and one line: three elements; the lead is a single line, one note at a time; slow enough that every hit is heard separately; the hook line repeats every bar or every two bars.
- **Space:** Very open: long gaps between kick and snap. Verses are snap, sub and the one line.
- **Mood:** swagger, proud, cold
- **Avoid (so it does not drift):** trance, EDM pads, supersaw, pop ballad, slow-jam sweetness, acoustic guitar, rock guitar solo, big synth build, glittering arpeggio

---

## 3. What these hits share

Counts are from the 56 rows in section 1. Because most sound descriptions are RECALLED, treat a
count as "at least this many, as far as I can tell", never as a measurement.

1. **One hook object, and it is short.** On every record where I can name the lead (51 of
   56), it is a single thing a listener could point at: a chopped word, a horn loop, a four-note
   synth riff, an organ climb, a mallet figure. Only on a handful (the looped-band samples and the
   two R&B drift warnings) is the hook a chord progression. By class: 16 synth riffs or lines, 14 voice-derived
   (a chopped word, a chant, a sung loop), 9 brass or synth brass, 7 keys (piano, organ,
   pad, mallet), 5 other. The riff is one or two bars in every case I can describe; on the
   chop records it is under one bar.

2. **The hook is very often borrowed.** 24 of 56 build the hook on an older record
   (23 sampled, 1 replayed on synths). 13 of the 14 voice-derived leads
   are samples. For a text-only generator this means: describe the lead as a **found object with a
   past** ("a soul horn stem looped, the splice audible", "one word chopped and retriggered"), since a
   freshly played melody is the minority case here.

3. **Three or four elements, not eight.** The typical row reads: drums, an 808 or sub, one lead, and
   at most one answer sound. On the 808 chop records the kick **is** the bass and there is no
   chord instrument at all. A source describes the most extreme case as "a couple 808 sounds" and one
   vocal sample "repeating throughout the track"; its producer told an interviewer that coming up
   with the simple part is the hard part (VERIFIED as a paraphrase in the search snippet, FADER).
   A reviewer on a 2025 album by one of the ten: "simple drums and a lack of variety of instruments"
   (VERIFIED; it was meant as a complaint and describes the formula).

4. **Two tempo zones, nothing in between.** Of the 28 rows with a usable felt tempo, 17 are
   felt at 62 to 79 (written 124 to 158, half-time) and 11 at 86 to 110 straight. None is felt
   between 80 and 85 and none above 110. By feel across all rows: 23 half-time, 20
   straight, 13 unsure. The straight zone is where the stomp, the stutter and the sped-up soul
   recipes live; the half-time zone is where the brass, the chop and the filtered keys live. This
   matches the two clusters file 08 found in the 2022 to 2025 charts.

5. **The drums are the loudest, driest, closest thing.** Wherever a source says anything about the
   mix it points this way: reverb was added to the horn stem "to give it that effect of it being a
   little bit more airy, a little bit bigger" (T-Minus, VERIFIED) while the drums stayed dry; an
   engineer notes the kick on a 2018 No. 1 "still sounds great even when the bass drops out"
   (VERIFIED, Sound On Sound). In my recall the lead is either far away and dull (filtered keys), thin
   and high (the four-note riffs) or cut into short pieces (chops), and in all three cases it leaves
   the snare alone in the 2 to 5 kHz band.

6. **Minor or undecidable; almost never major.** Mode by row: 15 minor, 3 major,
   38 unclear. Two of the three majors are R&B club records and the third is a single
   low-confidence automated reading. "Unclear" is partly my ignorance and partly real: on the chop
   records there is too little pitched material for a key detector to work, and on one 2013 hit three
   tools report three different modes for the same two-bar loop. A beat with one riff and one bass
   note has no room to sound sweet.

7. **Arrangement by subtraction.** 13 of 56 use a mute or a full stop as their main
   arrangement move (the 808 leaves, the lead leaves, everything stops for a sound bite or a shout);
   3 use a beat switch; on the other 40 I can recall no trick at all, which is to say
   the loop simply runs. None of the 56 uses a key change inside one beat, and none depends on a
   build-up. Where a second section exists it arrives by hard cut.

8. **The space is in three places.** (a) In the **middle register**: a high riff and a low 808 with
   air between, or a low riff and a clap with nothing above. (b) **After the phrase**: the hook
   object speaks for half a bar or a bar, then waits; the fanfare "answers itself" after a gap. (c)
   **Under the 808**: each note is allowed to die before the next, and at least one strong beat per
   bar has no kick on it.

9. **Brass, when it appears, is low, massed and short.** All 9 brass rows are stabs, held
   chords or a looped section; none is a solo instrument playing a tune. That is the difference
   between the regal recipe and the brass-band result the owner has already heard and rejected.

10. **One loop for the whole song.** With the exception of the beat-switch records, I can find no
    row where the instrumental changes its notes between verse and hook. Variation is level, filter
    and mute. The most famous chop record has no hook section at all (RECALLED).

---

## 4. Syncopation, human feel and silence: how these producers get them

File 08 section 4 has the millisecond numbers and the general cadence table. This section is only
what these particular records do, in terms a prompt could carry. Everything here is MY JUDGMENT from
recall unless a source is named.

### 4.1 Where the syncopation comes from

1. **The chop is the syncopation.** On the one-word records the drums are plain and the sample is
   retriggered on off-beats, so the rhythm a listener hears as "bouncing" is the lead, not the kit.
   The producer of both (VERIFIED as a paraphrase, FADER): the feel comes from the drums doing what
   the sample is doing; producers go wrong when they make the sample do something the drums are not
   doing. For the generator: put the off-beat placement on the lead
   ("retriggered three times a bar, the last one early") and keep the drums steady.

2. **The 808 is placed like a melody, and it skips a strong beat.** On the Memphis-sample record and
   on the chop records the 808 lands on the "and", holds across the next beat, and leaves beat 1 or
   beat 3 with nothing but its tail. The syncopation is the **missing** kick. In words: "the 808
   lands late and holds; beat 3 is the snare alone".

3. **Kick pairs, then a hole.** The Virginia and Atlanta minimal records of 2000 to 2004 put two
   kicks a sixteenth apart and then nothing where the ear expects the next one. The pattern is two
   bars long, exact, and repeated. In words: "kicks in tight pairs, then a beat of nothing".

4. **Riff and kick take turns.** On the stutter-step and high-riff records the lead and the kick
   rarely sound together: riff note, kick, riff note, clap. This is call and response at the level
   of the sixteenth, and it is why three sounds feel busy.

5. **Slow melody, fast top.** The regal records put a melody of three to five long notes over even
   sixteenth hats and a half-time snare. Two speeds at once reads as swagger: the lead is unhurried
   while the kit is tense.

6. **A second snare beside the first.** The drumline records and the military-snare records get
   their "twitch" from a quiet tap immediately beside the main crack (two hands, or a clap stacked a
   few milliseconds off the snare; file 08 M4 has the numbers). It is constant, in every bar, and is
   not a lead-in.

7. **The in-loop burst.** The owner dislikes snare runs that announce the next bar. On the 2008 chop
   record the burst of fast snare ticks is a different thing: it sits at one fixed spot **inside**
   the one-bar loop and happens every bar. If it is wanted at all it has to be written that way ("a
   short burst of snare ticks at the same spot in every bar"), and never tied to a section boundary.

### 4.2 Where the human feel comes from

1. **A machine kit under a human sample.** The drums on nearly all of these records are programmed
   and close to the grid. The looseness is in the sample: a horn section, a singer or a flautist
   recorded by people in a room in 1965 to 1979, cut by hand, and not time-corrected. T-Minus built a
   2019 hit on a horn stem he found and looped (VERIFIED); DJ Toomp, by one account, chopped his
   source heavily on a sampling keyboard because it would not sit as he wanted, and built the rest
   on synths synced to a drum sampler (VERIFIED, one source). In words: "the loop keeps its own
   slightly loose timing; the drums are exact".

2. **The splice is audible.** A chopped loop restarts mid-breath or mid-word; the cut point lands a
   hair early or late against the kick. That small mismatch, repeated identically every bar, is the
   "unquantized" feeling on the sped-up soul records.

3. **Pitching changes time.** A sample pitched up plays faster and tighter; pitched down it drags and
   smears (the owner's "slurred"). A pitched-down choir or horn stab arrives late in its attack even
   when triggered on the grid, so it sits behind the beat by its nature. This is the cheapest way to
   get a dragging lead from a text prompt: ask for the pitch-down, and the lateness follows.

4. **Old breaks carry their own drummer.** Two of the straight-time records sit on famous drum breaks
   from 1973 and 1986. The hat is uneven because a person played it. In words: "a loose live eighth
   hat lifted from an old break under a programmed kick".

5. **One voice moves, the rest hold.** Consistent with file 08: on these records it is the lead or
   the 808 that is late, and the hat and snare that are fixed.

### 4.3 How they use silence

1. **The full stop.** Everything cuts for one beat, or for one spoken or shouted phrase, and returns
   on the next downbeat: the sound bite on a 2014 hit, the chopped shout on a 2004 hit, the
   stop-start riff on a 2018 hit. No sound leads into the stop and none leads out.

2. **Take the bass away, keep the kick.** VERIFIED on a 2018 No. 1 (bass out at 2:41, kick carries).
   The beat seems to hover; when the 808 returns it feels like a new section though nothing else
   changed.

3. **Take the lead away, keep the drums.** The fanfare sits out the first bars of a verse; the chop
   is muted for a stretch. On the regal records this is the whole verse-to-hook contrast.

4. **Start with the hook alone.** The riff or the sample is heard dry for one or two bars, then the
   kit arrives complete on a downbeat. (The 2022 soul-sample record plays the old record first; the
   pluck records play the riff alone.) For this project that is "straight in on beat 1" with the
   lead as the only thing before it.

5. **Holes inside the riff.** The riff rests for half of every bar. The gap is part of the hook: a
   listener sings the rest too.

6. **Let the 808 die.** Notes are not overlapped. The silence after an 808 tail, before the next hit,
   is the most common "empty meaningful space" in the whole table.

7. **Fewer hits, not quieter ones.** None of these records makes space with reverb or with low
   level. They make it by leaving hits out and keeping the remaining hits loud and dry.

---

## 5. What this means for the generator (short)

- Roll the **hook object** first, as one found thing with a handle; then pick drums that leave it
  alone. Twelve families of object are in the JSON `leads` arrays (97 strings).
- Offer both tempo zones. The owner's words (hits, chops, swagger) fit the 86 to 105 straight zone at
  least as well as half-time.
- Make "the 808 is the only bass and the chop is the only pitch" a first-class roll: it is the most
  distinctive recipe in the table and the emptiest.
- Write space as **absence of hits** ("beat 3 is the snare alone", "the riff rests for half of every
  bar"), and arrangement as **mutes**.
- Keep brass low, massed and short. Keep choirs chopped or held on one chord.
- Every `avoid` array is a ready Exclude list for its archetype, to be merged with the house list.

---

## 6. Could not verify

- **Tempo and key for 27 rows.** Marked UNSURE. No BPM was invented; where the JSON needs a number
  for an archetype whose records are mostly UNSURE, the archetype's note in section 2 says so.
- **Kick and snare placement on any record.** No source describes it. All RECALLED.
- **Connor Price**: producers of three of the four records; any sourced description of any beat.
- **BigXthaPlug**: producer of "Change Me"; tempo of everything except two weak readings; the sample
  on "The Largest" (one listing conflicts with the main credit).
- **JID "Surround Sound"**: the beat switch is recalled, not confirmed by a source. Tempo unknown.
- **Jadakiss "The Champ Is Here"**: producer credit is recalled only.
- **Drake "Started from the Bottom"**: producer credit is recalled only (the search returned the page
  with the field empty).
- **J. Cole "No Role Modelz"**: the interpolated hook's source is recalled only.
- **Lil Wayne "Uproar"**: sources disagree on whether it samples the 2001 single or shares that
  single's own source.
- **Chart peaks** other than the handful quoted from sources are not given, to avoid recalled numbers
  passing as facts.
- **Mixing claims** (property 5 in section 3) rest on two sourced remarks and my ear.
- Page fetches were blocked, so no claim was read in its full context.

Machine checks run on `10-archetypes.json`: it parses; it is an array of 12 objects with exactly
the fourteen keys asked for; array lengths are inside the required ranges; `moods` uses only the
eight allowed words; and no string outside `fromRecords` contains any artist, producer, label or
song name from this file's tables. The strings outside `avoid` were also scanned for the project's
own banned prompt words (CLAUDE.md rules 8 and 9 and the house-sound list, including negations).
Residual hits: none. That scan does not cover voice-implying words the house sound now
allows or may allow: "choir", "chant", "shout", "sung", "singer", "hum", "moan", "word", "syllable"
and "phrase" appear in `leads` because chopped voices are what these records are made of. Whoever
lifts those strings into a prompt must pair them with the choir-roll Exclude list (rule 4 and the
house-sound note on choirs).

---

## 7. Sources (all accessed 2026-11-30, via search snippets)

### Lil Wayne
- https://en.wikipedia.org/wiki/A_Milli
- https://www.thefader.com/2018/05/04/bangladesh-beat-construction-interview
- https://www.complex.com/music/2018/02/a-milli-officially-10-years-old-producer-bangladesh-remembers-like-it-was-yesterday
- https://grantland.com/hollywood-prospectus/from-lil-wayne-to-justin-bieber-producer-bangladesh-explains-his-biggest-hits/
- https://www.xxlmag.com/bangladesh-speaks-about-a-milli/
- https://songbpm.com/@lil-wayne/a-milli
- https://www.hooktheory.com/theorytab/view/lil-wayne/a-milli
- https://sfrbeats.com/tools/artist/lil-wayne
- https://www.karaoke-version.com/mp3-backingtrack/lil-wayne/a-milli.html
- https://en.wikipedia.org/wiki/6_Foot_7_Foot
- https://www.songfacts.com/facts/lil-wayne/6-foot-7-foot
- https://hiphop-n-more.com/2010/12/lil-wayne-6-foot-7-foot-sample
- https://en.wikipedia.org/wiki/Lollipop_(Lil_Wayne_song)
- https://www.hooktheory.com/theorytab/view/lil-wayne/lollipop
- https://www.hotnewhiphop.com/313636-lil-waynes-lollipop-recalls-a-simpler-time-news
- https://www.wikiwand.com/en/articles/Go_DJ
- https://www.karaoke-version.com/drums-backing-track/lil-wayne/go-d-j.html
- https://vice.com/en/article/go-dj-was-when-lil-wayne-became-a-star
- https://www.wikiwand.com/en/articles/Right_Above_It
- https://tunebat.com/Info/Right-Above-It-Lil-Wayne-Drake/1kMuU3TNQvHbqvXCWBodmP
- https://www.audiokeychain.com/track/AW/lil-wayne-right-above-it
- https://en.wikipedia.org/wiki/Uproar_(Lil_Wayne_song)
- https://www.okayplayer.com/music/ez-elpee-special-delivery-producer-lil-wayne-uproar-sample.html
- https://www.complex.com/music/a/cmplxjoshua-espinoza/ez-elpee-on-tha-carter-v-production-snub

### J. Cole
- https://en.wikipedia.org/wiki/No_Role_Modelz
- https://acousticbrainz.org/979d7578-9dd9-484c-9fd3-db266be5bade
- https://www.audiokeychain.com/track/gzh/j-cole-no-role-modelz
- https://reasonstudios.com/news/post/watch-phonix-beats-making-j-coles-no-role-modelz
- https://www.wikiwand.com/en/articles/Middle_Child
- https://www.tracklib.com/blog/j-cole-t-minus-middle-child-exclusive-multitracks
- https://www.songfacts.com/facts/j-cole/middle-child
- https://www.beatport.com/track/-/11541649
- https://www.songfacts.com/facts/j-cole/power-trip
- https://www.xxlmag.com/j-cole-breaks-down-the-production-on-power-trip/
- https://www.karaoke-version.com/custombackingtrack/j-cole/power-trip.html
- https://www.wikiwand.com/en/Wet_Dreamz
- https://www.tracklib.com/blog/sample-breakdowns-nas-jayz-mobbdeep-nujabes
- https://www.wikipedia.org/wiki/My_Life_(J._Cole_song)
- https://www.hotnewhiphop.com/324155-j-cole-enlist-21-savage-and-morray-on-m-y-l-i-f-e-new-song
- https://www.songfacts.com/facts/j-cole/my-life
- https://www.wikiwand.com/en/articles/A_Lot
- https://www.complex.com/music/2020/01/21-savage-a-lot-making-of-spotify-song-camp
- https://en.wikipedia.com/wiki/J._Cole_production_discography

### BigXthaPlug
- https://en.wikipedia.org/wiki/Mmhmm_(song)
- https://www.songfacts.com/facts/bigxthaplug/mmhmm
- https://songs.klang.io/en/s/BigXthaPlug/Mmhmm/x_WayannFys
- https://en.wikipedia.org/wiki/Texas_(BigXthaPlug_song)
- https://www.shazam.com/song/1668409436/texas
- https://www.karaoke-version.com/bass-backing-track/bigxthaplug/texas.html
- https://en.wikipedia.org/wiki/The_Largest_(song)
- https://www.hotnewhiphop.com/833595-bigxthaplug-the-largest-stream
- https://en.wikipedia.org/wiki/All_the_Way_(BigXthaPlug_song)
- https://www.songfacts.com/facts/bigxthaplug/all-the-way
- https://www.billboard.com/music/chart-beat/bigxthaplug-bailey-zimmerman-five-burning-questions-1235947425
- https://insidethecredits.substack.com/p/inside-the-credits-042-bandplay
- https://studiotalksevents.com/blog/bandplay-producer-bigxthaplug-young-dolph-key-glock

### JID
- https://en.wikipedia.com/wiki/Surround_Sound_(song)
- https://www.songfacts.com/facts/jid/surround-sound
- https://www.thefader.com/2022/01/14/jid-surround-sound-21-savage-baby-tate
- https://www.wikiwand.com/en/articles/151_Rum_(song)
- https://www.revolt.tv/article/2018-09-19/41081/j-i-d-drops-his-new-single-151-rum
- https://hypebeast.com/2018/9/jid-151-rum-dicaprio-2-single-stream
- https://www.beatport.com/track/-/11243116
- https://songbpm.com/@jid/151-rum
- https://en.wikipedia.com/wiki/Off_Deez
- https://www.beatport.com/track/off-deez/11243089
- https://www.wikipedia.com/wiki/Never_(JID_song)
- https://www.complex.com/music/a/dimassanfiorenzo/best-hip-hop-beat-switches-of-all-time
- https://en.wikipedia.com/wiki/Dance_Now
- https://forward.com/culture/516171/how-a-jewish-folk-song-made-it-into-a-chart-topping-rap-banger

### Connor Price
- https://songmeaningsandfacts.com/?p=87736
- https://www.pluggedin.com/track-reviews/connor-price-bens-spinnin/
- https://toolbox.marketingtools.apple.com/en-us/apple-music/us/artist/494189511
- https://ca.billboard.com/music/rb-hip-hop/connor-price-cover-story-interview
- https://www.lionnewspaper.com/top-stories/2025/10/07/connor-price-debuts-his-official-album-about-time-review
- `research/03-artist-vocabulary.md`, lane 1 (internal; tempo readings and listening analysis)

### T.I.
- https://en.wikipedia.org/wiki/What_You_Know_(T.I._song)
- https://microchop.substack.com/p/the-making-of-tis-what-you-know
- https://www.fuse.tv/videos/2012/11/crate-diggers-dj-toomp-producing-ti-what-you-know
- https://www.audiokeychain.com/track/Pif/ti-what-you-know
- https://acousticbrainz.org/2267fea2-e288-4fad-8eed-2bb3ad56fb05
- https://cs.uwaterloo.ca/~dtompkin/music/track/CHRRADIO_113/CHRRADIO_113-11.html
- https://en.wikipedia.org/wiki/Bring_Em_Out_(song)
- https://www.karaoke-version.com/custombackingtrack/t-i/bring-em-out.html
- https://cs.uwaterloo.ca/~dtompkin/music/track/RADIO205_04A/RADIO205_04A-15.html
- https://en.wikipedia.com/wiki/Rubber_Band_Man
- https://www.songfacts.com/facts/ti/rubber-band-man
- https://acousticbrainz.org/95d89c1d-9113-49ff-a540-e4f2d80f9dc8
- https://wikipedia.com/wiki/U_Don%27t_Know_Me_(T.I._song)
- https://en.wikipedia.com/wiki/Top_Back
- https://en.wikipedia.com/wiki/Whatever_You_Like

### Ludacris
- https://en.wikipedia.org/wiki/Stand_Up_(Ludacris_song)
- https://www.songfacts.com/facts/ludacris/stand-up
- https://acousticbrainz.org/e222ec92-8e85-4046-900f-5bc125eca224
- https://www.wikipedia.org/wiki/Move_Bitch
- https://www.audiokeychain.com/track/PLf/ludacris-move-bitch
- https://www.mixgraph.io/tracks/ludacris-move-bh
- https://www.karaoke-version.com/custombackingtrack/ludacris/move-bitch.html
- https://wikiwand.com/en/Southern_Hospitality_(song)
- https://en.wikipedia.org/wiki/Rollout_(My_Business)
- https://wikiwand.com/en/What's_Your_Fantasy
- https://www.wikiwand.com/en/articles/How_Low

### Jadakiss
- https://en.wikipedia.org/wiki/We_Gonna_Make_It
- https://www.xxlmag.com/production-credit-alchemist-recalls-shopping-jadakisss-we-gonna-make-it-instrumental/
- https://wiki.krisyotam.com/content/wikipedia_en_all_nopic_2026-03/Why_(Jadakiss_song)
- https://en.wikipedia.org/wiki/Kiss_of_Death_(Jadakiss_album)
- https://en.wikipedia.org/wiki/Knock_Yourself_Out
- https://en.wikipedia.org/wiki/Who%27s_Real

### Usher
- https://www.wikipedia.org/wiki/Yeah_(Usher_song)
- https://www.musicnotes.com/sheetmusic/usher/yeah/MN0048784
- https://www.complex.com/music/best-usher-songs/
- https://www.hooktheory.com/theorytab/view/usher/u-don-t-have-to-call
- https://cs.uwaterloo.ca/~dtompkin/music/track/RADIO202_04A/RADIO202_04A-08.html
- https://en.wikipedia.org/wiki/Love_in_This_Club
- https://www.hooktheory.com/theorytab/view/usher/love-in-this-club
- https://cs.uwaterloo.ca/~dtompkin/music/track/CHRRADIO_161/CHRRADIO_161-03.html
- https://wikipedia.com/wiki/Caught_Up_(Usher_song)
- https://songbpm.com/@usher/caught-up
- https://tunebat.com/Info/Caught-Up-USHER/5zdUc1JRCImBYcDWgvFNpE
- https://en.wikipedia.org/wiki/Confessions_Part_II
- https://songbpm.com/@usher/confessions-part-ii-h22b8
- https://en.wikipedia.org/wiki/Lil_Freak

### Drake
- https://en.wikipedia.com/wiki/Started_from_the_Bottom
- https://www.audiokeychain.com/track/YPB/drake-started-from-the-bottom
- https://hooktheory.com/theorytab/view/drake/started-from-the-bottom
- https://cs.uwaterloo.ca/~dtompkin/music/track/CHRRADIO_281/CHRRADIO_281-08.html
- https://www.wikipedia.org/wiki/God%27s_Plan_(song)
- https://hooktheory.com/theorytab/view/drake/gods-plan
- https://www.soundonsound.com/people/the-mix-review-0818
- https://en.wikipedia.org/wiki/Nonstop_(song)
- https://www.songfacts.com/facts/drake/nonstop
- https://songbpm.com/@drake/nonstop
- https://hypebeast.com/2018/6/drake-scorpion-production-credits-dj-premier-no-id-partynextdoor-boi-1da
- https://en.wikipedia.org/wiki/0_to_100_/_The_Catch_Up
- https://www.complex.com/music/a/azorgel/drake-15-best-sample-flips
- https://www.songfacts.com/facts/drake/0-to-100-the-catch-up
- https://www.wikipedia.org/wiki/Noah_%2240%22_Shebib_production_discography
- https://sfrbeats.com/tools/artist/drake
- https://www.wikipedia.org/wiki/Nice_for_What
- https://www.songfacts.com/facts/drake/nice-for-what
- https://medium.com/that-good-you-need/weekly-billboard-theory-nice-for-what-b9c16dff2564
