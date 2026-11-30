# Suno lexicon for hip hop instrumentals: what published prompts actually say

Research memo for **suno-forge**. Compiled 2026-11-30. All sources accessed 2026-11-30.
Companion data file: `research/11-lexicon.json`. Read `research/07-suno-practice-2026-11.md`
first; nothing in it is repeated here except where a new source confirms or contradicts it.

## 0. How to read this

**Grades on every claim**

| Grade | Meaning |
|---|---|
| **VERIFIED** | I opened the source and read the text. For this memo that means a public GitHub repository cloned in full, or a raw file. It verifies what the source *says*, not that the source is right. |
| **SNIPPET** | Search-engine summary only; the page itself was not reachable. |
| **JUDGMENT** | My inference as a producer. Untested. |

**What was reachable.** `git clone` of public GitHub repositories, `raw.githubusercontent.com`
and the GitHub search API. Nothing else: suno.com, help.suno.com, reddit.com, YouTube, Discord,
gists and every blog host failed to resolve (same allow-list as research/07). So this memo is
built on 41 cloned repositories, 36 of them distinct publishers after forks and same-publisher
repos are merged, 33 of which contain hip hop text. Every quoted prompt below was copied by
script from the cloned file, not retyped.

**What a "source count" means here.** For each tag I counted how many of the 33 publishers
use it *in hip hop context*: in the same prompt, table row, bullet, JSON object or
hip-hop-only file as one of the words hip hop, rap, trap, boom bap, drill, phonk, crunk,
Memphis or dirty south. The count is "how many independent publishers have this word in
circulation for these sounds". It is not a hit rate, and it includes guard uses (a word
written in an Exclude list or an "avoid" line still counts). Two forks of the bitwize plugin
(jedliuai, JahooClou) are counted with bitwize; the three Song AI Farm repositories count once.

**What none of this is.** Nobody in these sources publishes rendered audio next to a prompt
with a method. One vendor (HookGenius/MeriaApp) cites its own song analytics; one repo
(dawgshart) ships a co-occurrence table of Suno style tags with no stated method. Everything
else is prompt writers' practice. A high count means "many people write this", which is a
fair proxy for "this is in the captions the model learned from", and nothing more.

## 1. Headlines

1. **The published trap vocabulary is narrow and the owner's palette is not in it.** VERIFIED
   (my count over the 26 quoted trap prompts in section 2, meaning quotes that contain the word trap and not boom bap): `808` 26 of 26, `dark` 17,
   hi-hat words 16, `roll` 13, pads 11, a space word (sparse, minimal, space) 11, `menacing`
   7, piano 6, half-time 6, bells 4, and then: guitar 1, choir 1, strings 1, sample 1,
   **brass or horns 0**. Choirs, low brass, chopped soul samples and military snares live in
   other genres' prompts (boom bap, cinematic, funk, brass band). Asking for them without
   trap anchors is asking for those genres. JUDGMENT on the consequence.
2. **"Boom bap" is a jazz and scratch tag in practice.** VERIFIED: 15 of the 17 quoted boom
   bap prompts, from 10 of 12 publishers, contain jazz, upright bass, Rhodes, trumpet, vinyl
   crackle or turntable scratches. The owner's jazz drift and DJ scratches are what the tag's
   own neighbourhood looks like.
3. **The owner's mood words are other genres' words.** VERIFIED: in the finished prompts I
   read, `triumphant` appears in a pop anthem, a pop ballad, orchestral cues and a brass-band
   stadium cue; `defiant` in pop-punk, arena rock, stadium rock and grunge; `swagger` in
   G-funk, a funk-brass prompt, glam metal and hard rock. No quoted trap prompt uses any of
   the three. The one hip hop use found is a v6 builder's emotion presets ("the sample rises
   into a proud, triumphant chorus", "heartbreak turning into defiance"), with no result shown.
4. **No published Exclude list names the things the owner hears.** VERIFIED: across 77 hip hop
   and instrumental Exclude lists from 11 publishers, zero contain drum fills, tom fills,
   snare rolls, scratches, risers or reggae; `funk` and `swing` appear in one publisher's
   lists, `jazz` in two. Published lists run 2 to 9 terms, plus one 16-term intro-hum list.
5. **Published instrumental layouts are longer and busier than research/07 recommends**
   (5 to 10 sections, with entries, dropouts and risers written into the tags), and nobody
   publishes a method for removing fills or transitions.
6. **MIDI in Create is real and does not fit this workflow**: Simple mode, v6-wild, no Style,
   Lyrics or Exclude fields. Section 8.

---

## 2. Published prompts, verbatim

90 prompts and prompt templates. The model named is the one the source states; "unstated"
means the source does not say. Prompts written for v5 and earlier are kept because the tag
vocabulary is what is being measured, and because research/07 found tag syntax and behaviour
carried over. Sources that use real artist names inside prompts were read and counted but
those prompts are not quoted. All VERIFIED (copied by script from the cloned file).

### Song AI Farm (naqashmunir21/awesome-suno-prompts)

Source: https://raw.githubusercontent.com/naqashmunir21/awesome-suno-prompts/main/prompts/hip-hop.md

**Q1. Modern Trap Anthem** (model: V5)

```text
Hard trap beat, rolling hi-hats (triplet flow), thunderous 808 bass slides,
dark atmospheric pads, ad-libs (skrrt, yeah), auto-tuned melodic hooks,
tight snare, sparse melodic elements, modern radio production,
BPM: 140, Key: C Minor
```

**Q2. Melodic Trap Vibes** (model: V5)

```text
Melodic trap, auto-tuned singing-rap hybrid, emotional chord progressions,
lush synth pads, 808 bass hits, sparse trap drums, reverb-soaked vocals,
introspective yet catchy, modern melancholic energy,
BPM: 135, Key: E Minor
```

**Q3. Aggressive Trap Energy** (model: V5)

```text
Aggressive trap, distorted 808s, rapid-fire hi-hats, menacing synth lead,
hard-hitting snare, growling bass, intense ad-libs, dark minor key,
stadium-shaking low-end, BPM: 145, Key: G Minor
```

**Q4. 90s Boom Bap** (model: V4.5 or V5)

```text
Classic boom bap, dusty vinyl samples, hard-hitting kick and snare,
jazzy piano loops, vinyl crackle texture, authentic 90s drum breaks,
minimal bass line, golden era hip-hop vibe, BPM: 92, Key: D Minor
```

**Q5. Jazz Rap Fusion** (model: V5)

```text
Jazz rap, live instrumentation feel, upright bass, Rhodes piano,
brush drums mixed with hip-hop beats, smooth soulful samples,
sophisticated production, conscious rap vibes,
BPM: 88, Key: F Major
```

**Q6. East Coast Hardcore** (model: V4.5 or V5)

```text
East Coast boom bap, aggressive drums, gritty street samples,
hard snare hits, deep kick, minimal melodic elements,
raw New York energy, scratching elements,
BPM: 95, Key: A Minor
```

**Q7. Cloudy SoundCloud Rap** (model: V5)

```text
SoundCloud rap aesthetic, lo-fi trap production, distorted 808s,
heavily processed vocals, ambient pads, experimental sound design,
genre-bending elements, underground internet vibe,
BPM: 140, Key: F# Minor
```

**Q8. UK Drill Intensity** (model: V5)

```text
UK drill, sliding 808 bass patterns, dark ominous synths,
skittering hi-hats, menacing atmosphere, aggressive delivery,
cold London street energy, minimal melodic elements,
BPM: 140, Key: D Minor
```

**Q9. Chicago Drill Rawness** (model: V5)

```text
Chicago drill, hard-hitting drums, dark piano loops,
aggressive 808 slides, menacing synth stabs, raw street energy,
minimalist production, intense delivery,
BPM: 138, Key: C Minor
```

**Q10. Lyrical Storytelling** (model: V4.5 or V5)

```text
Conscious rap, jazzy instrumental, soulful samples,
clear vocal mix for lyrical focus, boom bap drums,
thoughtful chord progressions, spoken word elements,
BPM: 90, Key: E Minor
```

**Q11. Golden Era 80s** (model: V4.5 or V5)

```text
Golden era hip-hop, drum machine beats (808/909), funky bass lines,
disco/funk samples, scratching techniques, party vibe energy,
vintage production, BPM: 105, Key: G Major
```

**Q12. Funky Hip-Hop Groove** (model: V5)

```text
Funk-influenced hip-hop, slapped bass lines, tight horn stabs,
syncopated drums, party energy, danceable groove,
vintage analog warmth, BPM: 110, Key: F Major
```

**Q13. West Coast G-Funk** (model: V5)

```text
G-funk vibes, synthesizer leads with talk-box, deep 808 bass,
slow-rolling tempo, funky melodic whistles, laid-back delivery,
West Coast swagger, BPM: 92, Key: C Major
```

**Q14. Speed Phonk (150+ BPM)** (model: V5)

```text
Speed Phonk, 155 BPM half-time (feels like 77.5):
ultra-fast hi-hat triplets (1/32), distorted 808 with rapid pitch glides,
cowbell on every downbeat, chopped vocal stabs on off-beats,
relentless energy, no breakdown, 2-minute sprint,
GYM motivation maximum intensity, BPM: 155, Key: A Minor
```

**Q15. Industrial Phonk (Factory / Machinery)** (model: V5)

```text
Industrial Phonk, factory machinery samples:
hydraulic press hits as snare, conveyor belt rhythm as hi-hat,
metallic 808 bass, steam release as riser, 
distorted PA system vocal announcements,
140 BPM half-time, mechanical precision, brutalist aesthetic,
BPM: 140, Key: C Minor
```

**Q16. Case Study 2 'before' (source calls the result muddy and generic)** (model: V5)

```text
Hard trap beat, heavy 808s, dark vibe, rap instrumental
```

**Q17. Case Study 2 'after'** (model: V5)

```text
Modern trap banger, menacing 808 bass with pitch glides, rapid 1/32 hi-hat rolls,
atmospheric dark pads, half-time snare on 3, confident rap flow pocket,
ad-libs throughout, hard bass drop at chorus, modern rap production,
BPM: 75, Key: F Minor, Suno V5
```


### Song AI Farm (suno-ai-farm/suno-style-tag-dictionary)

Source: https://raw.githubusercontent.com/suno-ai-farm/suno-style-tag-dictionary/main/README.md

**Q18. 'Strong prompt' example** (model: unstated (2026-07))

```text
introspective rap, melancholic piano, trap hi-hats, deep 808 bass, whispered confessional vocals, 75 BPM
```


### Song AI Farm (suno-ai-farm/awesome-ai-music-prompts)

Source: https://raw.githubusercontent.com/suno-ai-farm/awesome-ai-music-prompts/main/README.md

**Q19. Hip-Hop** (model: unstated (2026-07))

```text
hard-hitting 808s, menacing trap beat, rapid hi-hat rolls,
atmospheric pads, dark melodic undertones, confident rap flow,
ad-libs throughout, hard bass drop, modern rap production,
BPM: 75, Key: F Minor
```


### MeriaApp/suno-prompt-guide (HookGenius), data/kits.json

Source: https://raw.githubusercontent.com/MeriaApp/suno-prompt-guide/main/data/kits.json

**Q20. Late-night melodic trap** (model: v6 (file dated 2026-11-01))

```text
Melodic trap, 140 BPM in half-time, a smooth male tenor with light pitch correction, sung hooks and rapped verses that sit just behind the beat, gliding 808 bass under dark atmospheric synth pads, crisp rolling hi-hats with short triplet runs, a filtered piano loop in the intro, wide reverb on the hook and a close dry verse vocal, moody and reflective
```

Exclude published with it: `live drums, acoustic guitar, choir, cheerful pop`

Lyrics field published with it:

```text
[Intro | filtered piano loop, 808 enters on the last bar]
[Verse 1 | rapped, close and dry, sparse hi-hats]
[Hook | sung, wide reverb, full 808 and hats]
[Verse 2 | rapped, a little more urgent, triplet hats]
[Hook | sung, same as before]
[Bridge | half-sung, drums drop out, pads only]
[Hook | sung, everything back in]
[Outro | piano loop alone, fades]
```

Note: layout rendered from the kit's section/direction pairs in the README's pipe form

**Q21. 90s boom bap storytelling** (model: v6 (file dated 2026-11-01))

```text
Mid-90s East Coast boom bap, 92 BPM, a confident male rapper with a conversational storytelling flow and clear diction, dusty sampled jazz piano and an upright bass loop, hard swung drums with a crunchy snare, vinyl crackle, scratched hook phrases from a turntable, mono-leaning mix with the vocal up front, nostalgic and gritty
```

Exclude published with it: `autotune, 808 slides, synth pads, trap hi-hats`

**Q22. Bright party rap** (model: v6 (file dated 2026-11-01))

```text
Upbeat West Coast party rap, 98 BPM, a playful female rapper with a bouncy, rhythmic flow and call-and-response ad-libs, rubbery synth bass and a talk-box style lead, handclaps on two and four, a whistled melody in the hook, group chant on the chorus, bright polished mix, sunny and confident
```

Exclude published with it: `dark pads, distorted 808, slow tempo`

**Q23. Neo-soul groove** (model: v6 (file dated 2026-11-01))

```text
Neo-soul, 86 BPM, a warm male vocal with a relaxed, conversational delivery and falsetto lifts, live drums played loose and behind the beat, muted electric guitar licks, round upright-style bass, Rhodes chords with extended jazz harmony, a short horn line in the chorus, warm analog tape mix, easy and joyful
```

Exclude published with it: `autotune, EDM synths, 808`

**Q24. YouTube background** (model: v6 (file dated 2026-11-01))

```text
Calm lo-fi hip-hop, 78 BPM, instrumental, dusty jazz piano chords, soft swung drums with a gentle snare, warm bass, vinyl crackle and light tape wobble, the same steady groove from start to end, relaxed and focused
```

Exclude published with it: `vocals, singing, loud drops, sudden changes`

**Q25. Podcast intro, 15 seconds** (model: v6 (file dated 2026-11-01))

```text
Short upbeat podcast intro, 110 BPM, instrumental, punchy funk bass and tight drums, bright electric guitar stabs, a quick brass hit at the end, clean modern mix, confident and friendly
```

Exclude published with it: `vocals, long intro, slow fade`

**Q26. Laid-back storyteller flow** (model: v6 (file dated 2026-11-01))

```text
Boom bap, 90 BPM, a relaxed male rapper with a conversational storytelling flow, sitting just behind the beat, clear diction, dry and up front, dusty jazz piano sample, upright bass loop, swung drums with a crunchy snare, vinyl crackle, nostalgic
```

Exclude published with it: `autotune, singing hook, synth pads`

**Q27. Sung hook, rapped verses** (model: v6 (file dated 2026-11-01))

```text
Melodic rap, 140 BPM in half-time, a female voice that raps the verses in a quick, bouncy flow and sings the hook, light pitch correction, ad-libs panned wide, gliding 808 bass, rolling hi-hats, bright plucked synth melody, playful and confident
```

Exclude published with it: `live band, slow ballad, choir`


### D0xedDevi0/hermes-rhythm-reaper, genres.py

Source: https://raw.githubusercontent.com/D0xedDevi0/hermes-rhythm-reaper/main/genres.py

**Q28. lane `trap`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Dark modern trap, menacing and minimal, punchy layered kick, snappy snare and clap, fast rolling 16th and 32nd hi-hats with triplet bursts, long sliding 808 sub tuned to the key, dark minor pads, bell plucks and orchestral string hits, confident triplet-pocket rap vocal with punchy ad-libs in the gaps, huge clean low end
```

Exclude published with it: `swing, live drums, bright major keys, acoustic instruments, boom bap loops`

Note: lane metatags: [808 Slide

**Q29. lane `southern-trap`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Southern dark trap, slow and heavy, half-time knock with a cavernous snare, sparse hats, massive long-decay 808 sub on root notes, eerie minor piano or organ loop, reversed pads, tape flutter and cassette lo-fi character, slow southern drawl with dragged syllables, deadpan menace and grunt ad-libs, murky analogue mix
```

Exclude published with it: `bright synths, fast tempos, autotune, EDM drops, clean digital production`

Note: lane metatags: [Half-Time

**Q30. lane `dark-trap`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Dark trap with cinematic dread, heavy distorted kick, wet snare, rolling hats, industrial percussion, saturated distorted 808 sub, dissonant choir pads and detuned bell motifs with metallic hits, low menacing rap vocal with whispered ad-libs and a growled double on the hook, wall-of-sound mix
```

Exclude published with it: `major keys, bright plucks, playful melodies, clean sub, acoustic warmth`

Note: lane metatags: [Choir

**Q31. lane `crunk`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Mid-2000s Southern crunk, hypnotic and aggressive, heavy kick with sharp claps on the backbeat, relentless 16th hats with triplet bursts, sustained distorted 808 sub on simple root notes, dark synth-brass stabs and siren effects, shouted verses with a repeated hypnotic group chant hook, loud dry mix
```

Exclude published with it: `swing, autotune, soul samples, introspection, live drums`

Note: lane metatags: [Chant Hook

**Q32. lane `boom-bap`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Dusty New York boom-bap, mid-90s era, crate-dug soul sample chopped into a head-nod loop, 12-bit swung drums, fat gated snare, warm upright bass, Rhodes and muted trumpet stabs, vinyl crackle and tape hiss left in, conversational mid-register rap vocal, no autotune, dry close mix
```

Exclude published with it: `trap hi-hat rolls, autotune, sub-bass drops, EDM synths, stadium reverb`

Note: lane metatags: [Dusty Drums

**Q33. lane `boom-bap-revival`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Boom bap revival, modern crate-rooted and confident, hard dusty sampled drums with a punchy kick and snap snare under swung hats, warm prominent played or filtered sampled bass, chopped soul and jazz loops with warm keys and tasteful horn stabs, vinyl dust and crackle retained, confident mid-register multi-syllabic delivery with DJ scratch hooks and bar-end doubles, warm punchy mix
```

Exclude published with it: `trap hats, autotune, sub-bass drops, EDM synths, no sampling`

Note: lane metatags: [Dusty Drums

**Q34. lane `uk-drill`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
UK drill, cold and sinister, sparse punchy kick with the sharp drill snare placement and skittering hats, signature aggressive sliding 808 sub, sparse dark minor piano and string stabs, cold clipped monotone-coded flow with sudden bursts and doubled bars, heavy slang and deadpan threat hooks, tight narrow mix
```

Exclude published with it: `bright major keys, funk, boom bap swing, autotune ballads, party chants`

Note: lane metatags: [Sliding 808

**Q35. lane `sample-drill`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Sample drill, a pitched and chopped soul vocal sample looped as the hook over drill drums, drill kick and snare placement with skittering hats, sliding 808 sub sitting under the sample, warm keys underneath, melodic-menacing delivery with bar-end doubles, nostalgic warmth against cold drums, punchy mix
```

Exclude published with it: `bright major keys, party chants, acoustic drums, funk, no sampling`

Note: lane metatags: [Soul Sample

**Q36. lane `beat-tape`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Instrumental hip hop beat-tape cut, the groove is the entire composition, distinctive deliberate drums with a prominent played bass, crate-dug sampled loop that develops across the runtime, one sampled vocal phrase used purely as an instrument, no lead vocal, head-nod arrangement with elements entering and dropping out, warm analogue mix
```

Exclude published with it: `rapping vocals, sung hooks, pop song structure, EDM drops`

Note: lane metatags: [Instrumental

**Q37. lane `memphis-horrorcore`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Memphis horrorcore, lo-fi tape-saturated underground menace, cheap drum machine with tight dry snare rolls, deliberately thin distorted bass, simple creepy saturated synth and bell loops, low deadpan hypnotic menacing chant with group doubles, heavy tape hiss and dirt, murky lo-fi mix
```

Exclude published with it: `clean production, bright pop, orchestral richness, autotune, modern trap polish`

Note: lane metatags: [Lo-Fi Tape

**Q38. lane `phonk`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Phonk, Memphis-rooted and distorted, cowbell and bell lead melodies over dark jazzy lo-fi sample loops, hard kick with punchy snare rolls and tambourine accents, distorted saturated 808 sub, chopped Memphis rap vocal samples used as texture, deadpan chanted hooks, heavily saturated lo-fi mix
```

Exclude published with it: `clean mix, bright pop, orchestral richness, polite dynamics, autotune`

Note: lane metatags: [Cowbell Lead

**Q39. lane `chopped-and-screwed`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Houston chopped and screwed, slowed and dragged, pitch-warped sampled soul and synth pads drenched in reverb, heavy late-landing kicks, decayed snares, deep syrupy 808 sub, pitched-down slow vocal doubled at a lower octave, hypnotic repetition, hazy analogue mix
```

Exclude published with it: `bright tempo, crisp hats, high vocal register, fast delivery, clean digital sheen`

Note: lane metatags: [Slowed

**Q40. lane `g-funk`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Sun-bleached West Coast G-funk, early 90s, high whining portamento synth lead, deep dry kick, tight snare with layered claps, crisp 16th hats, long gliding sine bass, P-funk organ, talkbox hook, funk guitar lick, laid-back melodic West Coast drawl with a group chant hook, warm analogue mix
```

Exclude published with it: `trap hats, distorted 808s, screaming, EDM drops, cold industrial textures`

Note: lane metatags: [Whining Synth Lead

**Q41. lane `jazz-rap`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Live-band jazz rap, warm and sophisticated, walking upright bass, brushed drums with rimshot snare and ride pulse, electric piano and vibraphone, real horn-section stabs, modal jazz harmony with ii-V movement, relaxed conversational rap vocal with sung phrase-end doubles, natural room ambience
```

Exclude published with it: `808s, distorted synths, hi-hat rolls, aggressive delivery, EDM build-ups`

Note: lane metatags: [Live Drums

**Q42. lane `bounce`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
New Orleans bounce, rolling triplet kick pattern with handclaps on every backbeat, trigger snare rolls, bouncing synth bass locked to the kick, minimal arrangement of chanted hooks and one synth line, fast triplet call-out vocal with group shout answers, dry party mix
```

Exclude published with it: `boom bap swing, autotune, guitars, slow tempos, dense harmony`

Note: lane metatags: [Bounce Kick

**Q43. lane `snap`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Mid-2000s Atlanta snap music, sparse and danceable, finger snaps as the main backbeat, simple kick, light hats, clean supportive 808 sub, one bright whistled synth melody over a soft pad, melodic sing-song hook with laid-back verses and dance-step instructions, clean open mix
```

Exclude published with it: `dense drums, aggressive delivery, distorted bass, rock guitars, double-time`

Note: lane metatags: [Finger Snaps

**Q44. lane `horrorcore`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Horrorcore hip hop, dark theatrical cinematic dread, heavy deliberate drums with cavernous snare and tom fills, deep distorted menacing bass, dissonant strings and church organ with music-box motifs and choir swells, theatrical menacing vocal with whispered passages and layered growls, creepy wide cinematic mix
```

Exclude published with it: `bright major keys, party energy, autotune, playful melodies, clean pop production`

Note: lane metatags: [Church Organ

**Q45. lane `ghetto-blues`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Ghetto blues, soul-trap pain music, half-sung half-rapped melodic delivery with autotuned melisma on held notes and emotional cracks left in, gospel-adjacent minor-key piano, live guitar and organ, slow trap knock with soft punchy kick, crisp snare and restrained hats, warm supportive 808 sub, stacked harmonies on the chorus, intimate then huge, warm analogue mix
```

Exclude published with it: `aggressive shouting, EDM drops, harsh distortion, party chants, fast hats`

Note: lane metatags: [Melodic

**Q46. lane `lo-fi-hip-hop`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Lo-fi hip hop, dusty comforting study-beat warmth, soft low-pass filtered kick and snare with light swung hats, warm round soft bass, Rhodes and electric piano chords, warm pads, heavy vinyl crackle and tape wobble, chopped soft jazz and soul loop, mostly instrumental with subtle variation, quiet intimate mix
```

Exclude published with it: `loud dynamics, hard distortion, shouted vocals, dense arrangement, club energy`

Note: lane metatags: [Vinyl Crackle

**Q47. lane `detroit-trap`** (model: unstated (repo 2026-11-10; validates Style 1000 / Lyrics 3000))

```text
Detroit and Flint style rap, relentless uptempo aggression, very fast hats, punchy kick, hard snare, breathless tempo with tom fills, short punchy hard 808 sub, dark dissonant minor synth and piano loops, breathless rapid near-chanted flow with loud ad-libs and a group hook, hard loud mix
```

Exclude published with it: `slow tempos, swing, soft pads, chill delivery, acoustic instruments`

Note: lane metatags: [Frantic Hats


### mttkllr/suno-field-guide

Source: https://raw.githubusercontent.com/mttkllr/suno-field-guide/main/README.md

**Q48. Complete Dark Trap Template** (model: v4.5 to v5.5 (guide last updated June 2026))

```text
Dark, Restrained Trap In A Minor Key. Short, Consistent 808s With Clear Kick Separation.
Minimal Loop-Based Motifs Using Root Notes And Nearby Half-Steps.
Rolling Hats, Clean Snare Transients, Steady Momentum.
Sidechained Reverb/Delay For Space, Filtered Low End For Clarity.
Dense But Controlled Output, Gentle Peak Control.
```

Lyrics field published with it:

```text
[INTRO]
[no vocals | vintage analog arpeggiator only | soft attack | filter drift | looping | background motion]

[VERSE 1]
[no arpeggiator | no chiptune | focus on groove and space]
[808s prominent | rolling hats | minimal motifs]

[PRE-CHORUS]
[subtle lift through texture | no new motifs | prepare transition]

[CHORUS]
[single small chiptune loop | clean | repetitive | abstract | no development]
[no analog arpeggiator | trap elements forward]

[VERSE 2]
[arpeggiator and chiptune absent | return to groove | maintain space]

[BRIDGE]
[thin arrangement | sidechained reverb/delay | no arpeggiator | no chiptune]
[pause before final section]

[FINAL CHORUS]
[chiptune returns | same loop | no variation | steady intensity | no analog arpeggiator]

[OUTRO]
[vintage analog arpeggiator returns | soft attack | filter drift | strip elements gradually]
[no chiptune | fade or clean stop]
```

**Q49. Trap/Hip-Hop style line** (model: v4.5 to v5.5)

```text
Hip-Hop, Trap Beat, 808 Bass, Male Rap Vocal, Aggressive, Urban Atmosphere
```


### 0xQuan93/ai-music-prompts-skill

Source: https://raw.githubusercontent.com/0xQuan93/ai-music-prompts-skill/main/examples/dark-trap.md

**Q50. Dark atmospheric trap** (model: v6 (repo describes itself as Suno v6 / Udio))

```text
dark atmospheric trap, 138 BPM halftime, minor-key synth loop, gliding 808 sub, sparse kick, triplet hi-hats, syncopated percussion, glassy bell motif, distorted vocal chops, pitched ad-lib hook, wide dark pads, tape-saturated, spring reverb, pockets of silence, cinematic riser into 808 drop, late-night menace
```

Exclude published with it: `bright, happy, clean pop vocal, EDM build, four-on-the-floor, acoustic guitar`

Lyrics field published with it:

```text
[Intro: drumless, synth loop, bells, distant vocal chop]

[Verse 1: sparse kick, triplet hats, 808 held back, dry close vocal]

[Pre-Chorus: cinematic riser, drums drop out]

[Chorus: 808 drop, full halftime, pitched ad-lib hook]

[Verse 2: 808 glides, syncopated percussion, vocal chops between lines]

[Pre-Chorus: riser, pocket of silence]

[Chorus: 808 drop, wide dark pads, stacked ad-libs]

[Bridge: drumless, spring reverb vocal, bells and pads]

[Final Chorus: hardest 808 drop]

[Outro: loop fades, last vocal chop, silence]
```


### aigenmusic/ai-music-prompts

Source: https://raw.githubusercontent.com/aigenmusic/ai-music-prompts/main/prompts/hip-hop.md

**Q51. 1. Modern Trap** (model: unstated (Suno and other text-to-music tools, 2026-08))

```text
Create a modern trap beat at 142 BPM with deep 808 bass, crisp hi-hat rolls, punchy kick, sharp snare, dark bell melody, and sparse atmospheric textures. Leave clear space for rap vocals. Confident, nocturnal, clean low end, hard-hitting mix.
```

**Q52. 2. Boom Bap** (model: unstated (Suno and other text-to-music tools, 2026-08))

```text
Create a 92 BPM boom-bap beat with dusty chopped drums, warm bass, sampled-sounding jazz chords, subtle vinyl texture, and a short melodic loop. Keep the groove human and slightly swung, with enough space for dense lyrical verses.
```

**Q53. 4. Drill** (model: unstated (Suno and other text-to-music tools, 2026-08))

```text
Create a dark drill beat at 140 BPM with sliding 808s, syncopated kick patterns, sharp snares, fast hi-hats, ominous piano, and cold ambient textures. Tense, minimal, aggressive, with strong rhythmic movement and clear vocal space.
```

**Q54. 5. Jazz Rap** (model: unstated (Suno and other text-to-music tools, 2026-08))

```text
Create a laid-back jazz-rap instrumental at 88 BPM with upright-style bass, brushed or dusty drums, mellow electric piano chords, muted trumpet phrases, and subtle vinyl texture. Warm, intelligent, relaxed, suitable for storytelling rap.
```

**Q55. 7. Cinematic Hip-Hop** (model: unstated (Suno and other text-to-music tools, 2026-08))

```text
Create a cinematic hip-hop beat with dramatic strings, low brass, deep 808s, massive drums, sparse piano, and tense sound-design hits. Start restrained and build toward a powerful hook section. Epic, dark, motivational, trailer-like energy.
```

**Q56. 8. Old-School Party Rap** (model: unstated (Suno and other text-to-music tools, 2026-08))

```text
Create an upbeat old-school hip-hop groove at 104 BPM with funky bass, punchy breakbeat drums, rhythmic guitar, horn stabs, and playful scratches. Bright, energetic, danceable, with a simple repeating hook section.
```

**Q57. 10. Minimal Rap Beat** (model: unstated (Suno and other text-to-music tools, 2026-08))

```text
Create a minimal hip-hop beat with a single memorable synth motif, dry drums, controlled sub bass, occasional percussion accents, and lots of negative space. Around 96 BPM. Modern, confident, understated, designed to keep the rapper at the center.
```


### musegen/awesome-music-prompts

Source: https://raw.githubusercontent.com/musegen/awesome-music-prompts/main/prompts/genres.md

**Q58. Hip-Hop — Boom Bap** (model: unstated (cross-platform, 2026-08))

```text
Boom bap hip-hop, gritty, male rap vocal, 92 BPM, dusty chopped soul sample, hard swung drums, upright bass, vinyl noise
```

**Q59. Hip-Hop — Trap** (model: unstated (cross-platform, 2026-08))

```text
Trap, cold, male vocal with ad-libs, 140 BPM, 808 sub bass, rapid hi-hat rolls, sparse dark piano, heavy sidechain
```

**Q60. Hip-Hop — Jazz Rap** (model: unstated (cross-platform, 2026-08))

```text
Jazz rap, contemplative, laid-back male vocal, 88 BPM, Rhodes piano, brushed drums, walking upright bass, muted trumpet
```

**Q61. Lo-fi — Study Loop** (model: unstated (cross-platform, 2026-08))

```text
Lo-fi hip hop, calm, no vocals, 78 BPM, dusty piano loop, soft boom bap drums, vinyl crackle, tape saturation
```


### sanic732/SunoForge, DATA_RECIPES.md

Source: https://raw.githubusercontent.com/sanic732/SunoForge/main/catalog/skills/sunoforge/DATA_RECIPES.md

**Q62. TRAP** (model: v6 (file states v6 family, 2026-11))

```text
2015 Atlanta trap, dark and unhurried, deep 808 sub with rolling triplet
hi-hats and an eerie minor synth motif, male baritone with a tuned
conversational flow, heavy modern low-end polish, 140 BPM at a half-time
feel, D minor
```

Exclude published with it: `orchestral, acoustic guitar, country, folk, operatic, jazz scat, classical`

Lyrics field published with it:

```text
[Intro]

[Verse 1]
(hey)
(uh)

[Hook]

[Verse 2]
(yeah)

[Hook]

[Bridge]
[Beat switch]

[Hook]

[Outro]
```

Note: exclude is the file's 'Hip-hop / trap' ready list from DATA_SUNO_2026-10.md

**Q63. LO-FI TRAP** (model: v6 (file states v6 family, 2026-11))

```text
lo-fi trap, hazy and weightless, vinyl crackle and dusty jazz sample
harmony over an 808 sub with soft hi-hats at a half-time feel, female
breathy vocal sitting low and close, warm degraded bedroom production,
84 BPM, D minor
```

Lyrics field published with it:

```text
[Intro]
[Instrumental]

[Verse 1]

[Hook]

[Verse 2]

[Hook]

[Bridge — vocal and 808 only]

[Hook]

[Outro]
[Fade Out]
```


### EdBrown3654/suno-v55-beat-prompt-generator

Source: https://raw.githubusercontent.com/EdBrown3654/suno-v55-beat-prompt-generator/main/Interview%20Prompt%20Styles/Cinematic-Trap-Glitch-2026-03-08.md

**Q64. Cinematic Trap Glitch, advanced instrumental prompt** (model: v5 (file says 'Ready for Suno v5'))

```text
143 BPM trap, cinematic atmospheric, F# minor, lush orchestral
pads, glitch stutters, deep 808 bass, hi-fi clean production,
atmospheric textures, rap-ready space, instrumental
```

Lyrics field published with it:

```text
[Intro] Atmospheric pad drone, subtle glitch textures,
        building cinematic tension

[Verse] Heavy 808 baseline, glitch stutters on hi-hats,
        orchestral pad swells underneath

[Chorus] Full orchestral strings swell, layered pads,
         808 locked rhythm, glitch rhythm breaks

[Bridge] Minimal pads, isolated glitch elements,
         atmospheric reverb tail

[Outro] Pads fade with glitch tail, cinematic resolution
```


### bitwize-music-studio/claude-ai-music-skills

Source: https://raw.githubusercontent.com/bitwize-music-studio/claude-ai-music-skills/main/skills/suno-engineer/genre-practices.md

**Q65. Hip-Hop example prompt** (model: v6 (plugin targets v6, 2026-11))

```text
Male rapper, clear delivery, storytelling flow. Boom-bap hip-hop,
808 kick, vinyl crackle, dusty samples. Lo-fi production.
```

Exclude published with it: `Boom-bap: autotune, synths / Lo-fi: live drums, electric guitar / Trap: live instruments, acoustic guitar`

Note: exclude column is the file's per-arrangement table


### endjneer/suno-songcraft

Source: https://raw.githubusercontent.com/endjneer/suno-songcraft/main/skills/suno-songcraft/references/genre-playbook.md

**Q66. Hip-hop / lo-fi** (model: v6 / v6-wild)

```text
Male vocal, conversational flow, laid-back behind the beat. Lo-fi
hip-hop, jazz-sampled drums, upright bass, dusty Rhodes. Warm vinyl
crackle, tape hiss, underground aesthetic.
```

**Q67. Trap** (model: v6 / v6-wild)

```text
Male vocal, auto-tuned, melodic ad-libs. Dark trap, 808 bass, crisp
hi-hat rolls, sparse minor-key keys. Atmospheric, heavy low end.
```


### Inupedia/suno-v6-prompt-studio

Source: https://raw.githubusercontent.com/Inupedia/suno-v6-prompt-studio/main/skills/suno-v6/references/palette.md

**Q68. trap** (model: v6)

```text
trap, booming 808, rapid hi-hat rolls, dark minor melody, hard-hitting, 140 BPM
```

**Q69. boom bap** (model: v6)

```text
boom bap, sampled soul loop, punchy dusty drums, raw old-school feel, 90 BPM
```

**Q70. conscious hip-hop** (model: v6)

```text
conscious hip-hop, jazz sample, live drums, spoken-word delivery, thoughtful, 90 BPM
```

**Q71. drill** (model: v6)

```text
drill, sliding 808 bass, aggressive hi-hats, ominous minor melody, menacing, 140 BPM
```


### sevenskytech1/suno-ai-prompts-guide

Source: https://raw.githubusercontent.com/sevenskytech1/suno-ai-prompts-guide/main/README.md

**Q72. example 9** (model: v5.5 (2026-07))

```text
boom bap, dusty vinyl samples, punchy kick and snare, confident male MC, 90 BPM, old-school NYC vibe, turntable scratches on hook
```

**Q73. example 10** (model: v5.5 (2026-07))

```text
cloud rap, ethereal synth pads, heavy 808s, auto-tuned melodic male vocals, woozy atmospheric production, slow 70 BPM
```

**Q74. example 11** (model: v5.5 (2026-07))

```text
conscious hip-hop, jazzy piano loops, upright bass samples, thoughtful spoken-word delivery, warm analog mix, positive lyrical theme
```

**Q75. example 12** (model: v5.5 (2026-07))

```text
drill, dark sliding 808s, aggressive male delivery, minimalist hi-hat patterns, cold reverb, 140 BPM, tense menacing atmosphere
```

**Q76. example 17** (model: v5.5 (2026-07))

```text
lo-fi hip-hop study beats, 80 BPM, warm Rhodes piano, dusty drum loops, subtle vinyl crackle, calm meditative mood, no vocals
```


### dimlyai/awesome-suno-resources

Source: https://raw.githubusercontent.com/dimlyai/awesome-suno-resources/main/README.md

**Q77. style row** (model: unstated (2026-09))

```text
phonk, memphis rap, cowbell melody, distorted 808
```

**Q78. style row** (model: unstated (2026-09))

```text
trap metal, distorted 808, industrial edge, scream ad-libs
```


### RealBombi/suno-songsmith

Source: https://raw.githubusercontent.com/RealBombi/suno-songsmith/main/skills/suno-songsmith/references/worked-examples.md

**Q79. UK drill 'Night Shift' style** (model: v6)

```text
UK drill, sliding 808s, skippy hi-hats, dark choir pad, cold confident male rap, grimy street production, proud and menacing
```

**Q80. hip-hop example** (model: v6)

```text
Boom bap hip-hop, mid-tempo head-nod groove, dusty vinyl drums and upright bass, confident conversational male flow, warm sample-based production, reflective
```


### cgbarlow/rukus_tracks

Source: https://raw.githubusercontent.com/cgbarlow/rukus_tracks/main/README.md

**Q81. 3. Brass and beats (instrumental; Lyrics box left empty)** (model: v6 family (2026-11-25; Advanced mode; a screenshot showed v6-mini))

```text
Instrumental hip-hop groove with live brass, 94 BPM, head-nod drums, deep 808 sub, punchy horn section stabs, clean funk guitar, warm electric piano, confident, sunny, laid-back swagger, steady energy, uncluttered mix, even dynamics for looping
```

Exclude published with it: `vocals, rap, ad-libs, vocal chops, spoken word, harsh distortion`

**Q82. 2. Terrace orchestral (instrumental; Lyrics box left empty)** (model: v6 family (2026-11-25; Advanced mode; a screenshot showed v6-mini))

```text
Instrumental hybrid orchestral with brass band and drumline, 96 BPM, opens straight on a bold french horn theme, marching snares and low strings build to a full brass fanfare, massive bass drums, proud, festive, big-match anticipation, warm live-room sound, triumphant final swell
```

Exclude published with it: `vocals, choir, chanting, operatic voice, electric guitar, EDM drop, trailer braams`


### sovietmenace/suno cheat sheet

Source: https://raw.githubusercontent.com/sovietmenace/suno/main/Suno_Master_Cheatsheet_Complete.md

**Q83. Trap / Hip-Hop recipe stack (Lyrics-field tags)** (model: v5 / v5.5 (April-May 2026))

```text
[Intro | autotuned delivery | tuned male vocal | light reverb]
[Verse | chant hook | layered ad-libs | stereo panning echoes]
[Chorus | syncopated drop | 808 sub bass | off-beat hi-hats | snare rolls]
```

**Q84. Trap row** (model: v5 / v5.5)

```text
[trap | 808 bass | hi-hats | autotuned delivery | dark]
```


### jasonmello/suno-super-prompt

Source: https://raw.githubusercontent.com/jasonmello/suno-super-prompt/main/skills/suno-super-prompt/references/genre-playbook.md

**Q85. Hip-hop / rap STYLE core (template)** (model: unstated (2026-11))

```text
<BPM>, <key>. <Boom bap / trap / drill>. Hard kick, crisp snare or clap, <808 bass / sampled bass>, <loop: piano, soul sample, guitar>. Sparse, beat-first mix.
```

Exclude published with it: ``rock guitars, choir, orchestral, singing in verses` (if verses must be rapped), `autotune` (if wanted clean).`

**Q86. Lo-fi / instrumental STYLE core (template)** (model: unstated (2026-11))

```text
<BPM>, <key>. Lo-fi hip-hop instrumental. Warm Rhodes chords, dusty drum loop, soft bass, vinyl texture.
```

Note: Instrumental tracks: write section tags and `[[directions]]` only (no lyrics), and EXCLUDE `vocals, vocal chops, singing, rap`.


### uniqaiapp/suno-producer

Source: https://raw.githubusercontent.com/uniqaiapp/suno-producer/main/references/style-prompts.md

**Q87. replacement for a named 90s boom-bap producer** (model: unstated (2026-11))

```text
boom bap, 90 BPM, chopped soul sample, punchy kick and snare, vinyl texture, gritty male vocal
```


### MJorgin/suno-v6-cookbook

Source: https://raw.githubusercontent.com/MJorgin/suno-v6-cookbook/main/library/examples/04-rooftop-receipts.md

**Q88. Rooftop Receipts** (model: v6)

```text
Original bilingual trap, deep rounded 808, rolling hi-hats, sparse minor-key electric piano, crisp clap, ambient city texture, close controlled rap, melodic half-sung hook, steady pocket.
```

Exclude published with it: `Named artist imitation, violent threats, uncleared samples, crowded samples, and aggressive scream rap.`


### Idrissyau/best-suno-ai-prompts

Source: https://raw.githubusercontent.com/Idrissyau/best-suno-ai-prompts/main/README.md

**Q89. specific version of 'hip hop beat'** (model: unstated (2026-07))

```text
Boom bap hip hop with jazz sampling influences, gritty vinyl texture, 90 BPM, no vocals
```


### GizzZmo/suno-hiphop-prompt-generator

Source: https://raw.githubusercontent.com/GizzZmo/suno-hiphop-prompt-generator/main/suno_hiphop_prompt_generator.py

**Q90. trap-era instrument line and the inline minus-form exclusions the generator appends to Style** (model: v5.5)

```text
heavy 808 sub-bass, rapid hi-hat rolls, dark synth melodies, sparse drums
```

Exclude published with it: `-muddy low end -generic pop drums -overly bright synths -auto-tune excessive`

Note: exclusions are appended inside the Style text with a leading minus, not put in the Exclude field

---

## 3. Lexicon

Counts are publishers out of 33 (section 0). Notes marked FLAG point at section 4 or 5. The
note column is JUDGMENT unless it quotes a source.

### 3.1 Genre and subgenre tags

| Tag | Sources (of 33) | Note |
|---|---|---|
| trap | 28 | Universal anchor. Bare 'trap' returns the stock template (rolling hats, 808, dark pad); name a region, era or adjective with it. |
| boom bap | 23 | FLAG jazz and scratches: 15 of the 17 quoted boom bap prompts (10 of 12 sources) contain jazz, upright bass, Rhodes, trumpet, vinyl crackle or turntable scratches. |
| lo-fi hip hop | 19 | FLAG jazz and neo-soul: always written with Rhodes, jazz chords, vinyl crackle, swung soft drums. Co-occurrence neighbours of lo-fi: chill, funk, jazz. |
| drill | 16 | Sliding 808, skittering hats, dark piano. One source reports UK drill coming back as plain American trap unless Style Influence is high. |
| phonk | 13 | Brings cowbell, Memphis vocal chops, distortion and lo-fi tape by association. |
| 90s hip hop | 12 | Era anchor (mid-90s, 1994). Strong steer, and it carries the boom bap jazz and scratch cluster with it. |
| melodic rap | 12 | Vocal tag (sung-rap). Not for instrumentals. |
| east coast hip hop | 11 | Written with boom bap in most sources; 'East Coast hardcore' variants say aggressive drums, hard snare, minimal melody, and still add scratching. |
| memphis rap / memphis phonk | 10 | Tape hiss, cowbell, chanted hooks, lo-fi. Chants are a vocal risk. |
| old school hip hop | 10 | FLAG funk and party: written with funky bass, disco or funk samples, scratching, party energy. |
| cloud rap | 9 | Reverb-washed pads, ethereal, soft drums. Pulls soft. |
| grime | 9 | Sparse, square-wave bass, 'lots of empty space'. Electronic, UK. |
| rage | 9 | FLAG EDM-adjacent: distorted detuned synth lead, supersaw stabs. |
| west coast | 9 | FLAG funk and party: G-funk synth lead, talkbox, sunny, laid-back, group chant. |
| conscious hip hop / conscious rap | 8 | FLAG jazz: every source that writes it adds jazzy piano, jazz samples, live drums or soulful keys. |
| dark trap | 8 | The safest dark anchor in circulation. Written with distorted 808, bell motifs, choir pads, industrial percussion. |
| g-funk | 8 | FLAG funk: talkbox, P-funk organ, funk guitar, whistles, major keys. |
| jazz rap | 8 | FLAG: the jazz lane itself. Upright bass, Rhodes, brushed drums, muted trumpet in every source. |
| pop rap | 8 | FLAG pop. |
| uk drill | 8 | See drill. |
| drift phonk | 7 | FLAG EDM-adjacent: sidechain, drop, supersaw, cowbell lead, clipped mix. |
| emo rap | 6 | FLAG rock: guitar-driven in every source. |
| hard trap | 6 | In use as 'hard trap beat', 'hard trap drums'. Attach 'hard' to drums or 808, a bare 'hard' leans rock. |
| plugg / pluggnb | 6 | FLAG bright pop: bright bells, marimba plucks, airy pads. |
| trap soul / soul trap | 6 | FLAG neo-soul: Rhodes, smooth, falsetto, R&B vocals. 'Soul-trap' appears once as pain music with gospel piano, live guitar and organ. |
| trip hop | 6 | Dub bass, dusty breakbeat, tremolo guitar: off target. |
| cinematic trap / cinematic hip hop | 5 | FLAG film score: brings strings, low brass, risers, 'trailer-like energy', builds. |
| horrorcore | 5 | Church organ, music box, choir swells, dissonant strings; one lane asks for tom fills. |
| instrumental hip hop / beat tape | 5 | Rare as a tag. The one full prompt allows 'one sampled vocal phrase used purely as an instrument' and excludes 'rapping vocals, sung hooks, pop song structure, EDM drops'. |
| melodic trap | 5 | Vocal-led (autotune, sung hooks); soft pads and piano. |
| ny / brooklyn drill | 5 | Hard distorted sliding 808, cracking snare, dark piano and orchestral stabs. |
| southern hip hop / southern rap | 5 | Written with crunk, bounce, chant hooks, party rap in the keyword lists: pair it with 'dark' or 'trap', never alone. |
| trap metal | 5 | FLAG rock: distorted guitar. |
| atlanta trap | 4 | Used with a year ('2015 Atlanta trap'). |
| chicago drill | 4 | Dark piano loops, hard drums, 808 slides. |
| chopped and screwed | 4 | Slowed, pitched down, syrupy, hazy. The only published home for a dragged, slurred feel; nobody writes 'slurred'. |
| crunk | 4 | Chant hooks, synth brass, sirens, shouted: vocal and party risk on an instrumental. |
| hardcore hip hop / hardcore rap | 4 | Raw, aggressive drums, minimal melody. |
| hyphy | 4 | FLAG party: bright synth leads, stutter fills, bouncy 808. |
| minimal trap | 4 | 'Minimal', 'restrained', 'sparse arrangement' are the published space words. |
| southern trap | 4 | Slow, heavy, half-time, cavernous snare, long-decay 808, eerie piano or organ, tape flutter. Closest published match to the target sound. |
| golden era / golden age | 3 | FLAG funk and party when written as 80s; boom bap cluster when 90s. |
| snap music | 3 | FLAG bright: finger snaps, whistled melody, dance. |
| soundcloud rap | 3 | Lo-fi trap, distorted 808, processed vocals. |
| street rap | 3 | Mood tag more than a sound. |
| underground hip hop | 3 | Lo-fi, dusty, jazz samples in the keyword lists. |
| dirty south | 2 | Rare as a Suno tag (2 sources). One database entry writes it with brass, organ and a shuffle: funk risk. |
| gangsta rap | 2 | Rare; overlaps g-funk in the lists. |
| mafioso | 2 | Rare. |
| new orleans bounce | 2 | FLAG party and brass band: triplet kick, handclaps, call-and-response, second line. |
| chipmunk soul | 1 | One source only (a v6 builder preset). Untested as a tag; the common wording is 'chopped soul sample, pitched up'. |

Not found in any source as a Suno tag: `soul-sample trap` (the nearest are `sample drill`
and one `soul-trap`), `minimal syncopated`, `military snare`, `slurred`, `chopped and
slurred`. VERIFIED absence in the cloned text; that is 33 publishers, not the whole internet.

### 3.2 Drum tags

| Tag | Sources (of 33) | Note |
|---|---|---|
| half-time | 18 | The most common feel word. Always written with the number: '140 BPM, half-time feel'. |
| hi-hat rolls | 16 | The stock trap signature: 'roll' is in 13 of the 26 quoted trap prompts. One source lists 'too many hi-hat rolls' as a failure mode; four exclude lists (boom bap and cinematic prompts) name it. |
| trap hi-hats | 16 | As above; also the most excluded hip hop term by other genres. |
| trap drums | 15 | Generic; pulls the stock pattern. |
| swung drums / swing | 12 | FLAG weak tag: two sources say 'swing' needs reinforcement and otherwise defaults to a neighbour; its co-occurrence neighbours are electro, jazz, funk. Two others call 'swung' the key word for boom bap. One lane catalog excludes 'swing' from nine lanes, among them trap, crunk, both drill lanes and rage. |
| clap | 11 | Neutral in trap; 'handclaps' is a party word. |
| drum machine | 11 | Era word (808/909, old school, Memphis). |
| boom bap drums | 10 | Carries the boom bap cluster. |
| breakbeat / drum break | 10 | FLAG funk: 'funk-derived breakbeats', 'punchy breakbeat drums' sit in party and old-school prompts. |
| cowbell | 10 | Phonk marker; also go-go and old electro. |
| drum fills | 10 | FLAG: published prompts ask for fills ('tom fills', 'stutter fills', 'a short arpeggio fill every four bars', '[drum fill]', 'snare rolls'). No source publishes a way to remove them. |
| rapid / fast hi-hats | 10 | Trap and drill. |
| dusty drums | 9 | Boom bap and lo-fi; safe texture word. |
| live drums | 9 | FLAG neo-soul and jazz: band cue. Three hip hop exclude lists name it. |
| rolling hi-hats | 9 | Stock trap. |
| syncopated | 9 | Shared with funk ('syncopated drums' in a funk hip hop prompt, 'syncopated' slap bass). Safer attached to kick, 808 or percussion. |
| triplet hi-hats | 9 | Stock trap. |
| 808 kick | 7 | Trap, Miami bass. |
| handclaps | 7 | FLAG party: on two and four in party rap, bounce, gospel. |
| hard-hitting (drums) | 7 | Common, generic; fine. |
| rimshot / rim click | 7 | In jazz rap ('rimshot snare') and East Coast hard patterns. |
| snare roll(s) | 7 | FLAG EDM build marker ('snare roll and riser into each drop'); also Memphis and crunk lanes. |
| crisp snare | 6 | Common trap snare word. |
| finger snaps | 6 | Snap music, R&B. |
| punchy kick | 6 | Common. |
| shaker | 6 | Afro, amapiano, g-funk. |
| behind the beat | 5 | FLAG neo-soul: 'live drums played loose and behind the beat' is the neo-soul kit's drum line. |
| head-nod | 5 | Boom bap word; also in a funk-leaning 'hip-hop groove with live brass' prompt. |
| MPC | 4 | Era and source word for boom bap drums. |
| hard snare / hard-hitting snare | 4 | East Coast. |
| skittering hi-hats | 4 | Drill and grime. |
| snappy / snap snare | 4 | In use ('snappy snare and clap', 'snap snare'). |
| tom fills / toms | 4 | FLAG: toms are written into horrorcore, Detroit, old electro and stadium rock prompts. Never in a trap prompt. |
| knock / knocking | 3 | 'half-time knock', 'slow trap knock', 'a knocking kick and snare'. |
| sparse hats | 3 | In use for southern trap and drill. |
| tight snare | 3 | In use. |
| SP-1200 | 2 | Era word, boom bap. |
| tambourine | 2 | Phonk lane and gospel only. |
| unquantized / off-grid | 2 | One source: an abstract hip hop lane writes 'off-grid broken drum placement' and an [Off-Grid] tag. No result shown. |
| crunchy snare | 1 | One vendor's boom bap kits. |

### 3.3 Bass tags

| Tag | Sources (of 33) | Note |
|---|---|---|
| 808 bass | 18 | Universal. |
| upright bass | 15 | FLAG jazz: boom bap, jazz rap, lo-fi, neo-soul prompts only. |
| sliding 808 / 808 slides | 14 | Trap and drill signature. |
| sub bass | 13 | Universal. |
| 808 sub | 11 | Universal. |
| deep 808 | 11 | Common. |
| distorted 808 | 11 | Dark trap, phonk, drill. One party rap kit excludes it: it is the anti-party guard. |
| synth bass | 8 | FLAG funk and pop: g-funk, party rap, disco. |
| walking bass | 8 | FLAG jazz. |
| bass-heavy | 7 | Common, generic. |
| gliding 808 / 808 glides | 7 | Same as slides. |
| heavy 808(s) | 7 | Common. |
| warm bass | 6 | Boom bap, lo-fi, soul. Soft. |
| bass guitar | 5 | FLAG band cue (country rap, conscious, funk). |
| booming 808 | 5 | In use. |
| slap bass | 5 | FLAG funk. |
| reese | 4 | DnB and house. |
| long / sustained 808 | 3 | 'long-decay 808 sub on root notes' is the southern trap wording. |
| tuned 808 | 3 | In use. |
| short punchy 808 | 2 | 'Short, consistent 808s with clear kick separation' is the one published minimal-trap wording. |

### 3.4 Lead, instrument and sample tags

| Tag | Sources (of 33) | Note |
|---|---|---|
| piano (any) | 25 | The default. Bare 'piano' has pop, guitar, bass, drum as co-occurrence neighbours: say what kind (dark, detuned, eerie, minor, a loop). |
| guitar | 21 | FLAG rock: listed as a default loop option for trap by three guides ('sparse piano or guitar loop'). Top neighbour of 'guitar' is rock. |
| chopped samples / chops | 19 | Common ('chopped soul sample', 'MPC chops', 'vocal chops'). 'Chopped' is well supported. |
| choir | 18 | Double-edged: used as a dark pad in dark trap, drill and horrorcore ('dissonant choir pads', 'dark choir pad', 'choir sample'), and named in four exclude lists; also the gospel marker. |
| Rhodes / electric piano | 17 | FLAG jazz and neo-soul. |
| synth pads | 17 | Common; dark or atmospheric pads in trap. |
| brass / horns | 15 | FLAG funk and festive when written as horn section, live brass, horn stabs with funk bass or guitar. 'Synth-brass stabs' is the crunk wording; 'low brass' the cinematic one. |
| jazz samples / jazzy | 15 | FLAG jazz. |
| strings | 15 | Drill and cinematic; 'string stabs', 'orchestral string hits'. |
| vinyl crackle | 15 | FLAG: travels with jazz samples and scratches in boom bap and lo-fi prompts. |
| dark / eerie / ominous piano | 14 | The best supported lead for drill and southern trap. |
| soul sample | 14 | Common in boom bap; in trap only as 'sample drill' and soul-trap. |
| sample-based / sampled loop | 12 | Common. |
| vocal chops | 12 | Phonk, future bass, dark trap. Vocal risk; two instrumental exclude lists name it. |
| trumpet | 11 | FLAG jazz: 'muted trumpet' is the jazz rap marker. |
| dusty samples | 10 | Boom bap. |
| scratches / turntable | 10 | FLAG: written into boom bap, East Coast, old school and conscious prompts by 10 sources. |
| bells / bell melody | 9 | Trap and dark trap; with marimba it reads plugg (bright). |
| dark pads / dark synths | 9 | Common in trap; 'dark' plus 'synth' has synthwave and electro as neighbours. |
| horn stabs | 9 | FLAG funk in old-school and boom bap revival prompts. |
| piano loop | 8 | Common. |
| plucks | 8 | Plugg (bright) and house arpeggios. |
| saxophone | 8 | FLAG jazz. |
| flute | 7 | Drill foreground in one guide; jazz rap in another. |
| organ | 7 | Southern trap ('eerie minor piano or organ loop'), horrorcore church organ, gospel, reggae bubble. |
| synth lead | 7 | G-funk, rage. |
| supersaw | 6 | FLAG EDM. |
| talkbox | 6 | FLAG funk. |
| whistle | 6 | FLAG party: g-funk, snap, party rap. |
| cowbell lead | 5 | Phonk. |
| marimba / kalimba | 5 | Plugg, afro-trap: bright. |
| orchestral hits / stabs | 5 | Trap, drill, chopper lanes. |
| pitched-up / pitched-down sample | 5 | 'pitched and chopped soul vocal sample', 'pitched down'. |
| tuba | 4 | FLAG: in this corpus tuba is corridos tumbados, banda and New Orleans brass ('tuba or sousaphone as the bass: new orleans brass'). Never in a trap prompt. |
| low brass | 3 | Only in cinematic hip hop and trailer prompts ('low brass swells'). |
| music box | 3 | Horror phonk and horrorcore. |
| trombone | 2 | Salsa and banda in the two places it appears near hip hop text. |

### 3.5 Mood words

| Tag | Sources (of 33) | Note |
|---|---|---|
| aggressive | 24 | Common. Top co-occurrence neighbour is metal: pair with a hip hop noun. |
| dark | 23 | The most reliable mood word in the set; neighbours are synth and electro, so pair with trap or 808. |
| bright | 19 | FLAG pop: high count because it is in party kits and in exclude lists ('bright major keys', 'bright pop'). |
| sparse | 18 | The published space word. |
| cinematic | 17 | FLAG film score. |
| hard | 17 | Attach to a drum or 808. |
| laid-back | 17 | FLAG soft and neo-soul. |
| space / spacious / negative space | 17 | 'lots of empty space', 'pockets of silence', 'negative space', 'leave space' are all in use. |
| emotional | 16 | Top neighbour is emo. |
| minimal / minimalist | 16 | Common in trap and drill. |
| warm | 16 | FLAG soft: lo-fi, soul, boom bap, neo-soul. |
| atmospheric | 14 | Neighbours dark, piano, synth. |
| menacing | 14 | Well supported for trap and drill. |
| raw | 14 | East Coast, Memphis. |
| energetic / high energy | 13 | Party-adjacent. |
| gritty | 13 | Boom bap and East Coast. |
| introspective / reflective | 13 | Soft. |
| bouncy / bounce | 12 | FLAG party and pop. |
| cold | 12 | Drill and trap. |
| confident | 12 | In use for trap and boom bap revival; also in the party kit ('sunny and confident'). |
| melancholic | 12 | Soft. |
| smooth | 12 | FLAG jazz: top neighbour of 'smooth' is jazz. |
| tense | 11 | Drill, thriller. |
| mellow | 10 | FLAG lo-fi and jazz. |
| nocturnal / late-night | 10 | Trap soul, melodic trap. |
| ominous | 10 | Trap, drill. |
| playful | 10 | FLAG pop. |
| soulful | 10 | FLAG vocals and neo-soul. |
| upbeat | 10 | FLAG pop: neighbours beat and pop. |
| chill | 9 | FLAG lo-fi. |
| nostalgic | 9 | Boom bap, lo-fi. |
| moody | 8 | Trap soul, alt R&B. |
| street | 8 | Trap, drill. |
| party | 7 | FLAG. |
| swagger | 7 | FLAG: in prompts it appears as 'West Coast swagger' (g-funk), 'laid-back swagger' (a funk-brass prompt) and 'swaggering' (glam metal, hard rock). No quoted trap prompt uses it. |
| triumphant | 7 | FLAG: in finished prompts it appears in a pop anthem, a pop ballad, orchestral cues and a brass-band stadium cue. No quoted trap prompt uses it; one v6 builder offers it as an emotion preset for sample beats. |
| eerie | 6 | Trap, phonk, horror. |
| epic | 6 | FLAG: neighbours metal and orchestral; one v6 builder says 'smooth, lush or epic pull it toward safe defaults'. |
| hypnotic | 6 | Crunk, Memphis, trap. |
| sunny | 6 | FLAG. |
| defiant | 4 | FLAG rock: in prompts it appears only in pop-punk, arena rock, stadium rock and grunge. No quoted trap prompt uses it. |
| brooding | 3 | Trap keyword list. |
| haunting | 3 | Trap keyword list. |
| sinister | 3 | Drill, horrorcore. |

### 3.6 Mix words

| Tag | Sources (of 33) | Note |
|---|---|---|
| lo-fi | 24 | Very common; brings tape, vinyl and jazz with it outside phonk and Memphis. |
| vinyl | 21 | FLAG: scratch and jazz association. |
| reverb | 20 | Common ('reverb-heavy', 'cavernous snare'). |
| distorted / saturated | 19 | Common for 808 and mix. |
| crisp | 18 | Common, safe. |
| punchy | 18 | Common, safe. |
| heavy low end | 14 | 'huge clean low end', 'heavy low end' in use. |
| tape saturation / tape | 14 | Memphis, lo-fi, southern trap ('tape flutter'). |
| dry | 13 | 'dry punchy', 'loud dry mix', 'dry close mix' in use. |
| polished | 13 | Pop-adjacent ('glossy', 'polished'). |
| filtered / low-pass | 12 | Intro and lo-fi word. |
| analog / analogue | 10 | 'warm analogue mix': soft. |
| compressed / clipped | 9 | Phonk, rage, crunk. |
| radio-ready / radio | 9 | Used by vendors; research/07 found bare compliments change nothing. |
| wide | 9 | Common. |
| sidechain | 8 | FLAG EDM. One guide lists engineering terms such as sidechain as WEAK in the Exclude field. |
| gated | 7 | 80s snare word. |
| modern production | 7 | Generic. |
| clean mix / clean low end | 6 | In use for trap. |
| close / close-mic | 5 | Mostly vocal. |
| mono | 5 | 'mono-leaning mix' in one boom bap kit. |
| warm | 5 | Soft. |
| 12-bit / bitcrush | 4 | Boom bap era word; phonk. |
| hard-hitting mix | 2 | Rare. |
| hi-fi | 2 | Rare. |

### 3.7 The owner's own palette, checked against the corpus

VERIFIED for the "where it appears" column (grep over the cloned sources); the last column
is JUDGMENT.

| Owner's word | Where published prompts use it | Trap-safe wording that *is* in circulation |
|---|---|---|
| choir | Dark pad in dark trap, drill and horrorcore: "dissonant choir pads" (rhythm-reaper `dark-trap`), "dark choir pad" (RealBombi UK drill), "a choir sample" (regiellis trap row). Also the gospel marker ("call-and-response from a full choir"), a trailer climax ("a wordless choir"), and in four Exclude lists. | `dark choir pad`, `dissonant choir pads`, `choir sample`. Keep gospel, soulful, call-and-response and wordless away from it. |
| baritone | A **voice** word everywhere: "deep baritone crooner", "male baritone" in country, grunge, Americana, trap ("male baritone with a tuned conversational flow"). Instrument uses are `baritone sax` and `baritone guitar` in vocabulary lists only. | Say the instrument and "low": `low brass`, `low piano`. Bare `baritone` asks for a singer. |
| chopped | Well supported (19 publishers): "chopped soul sample", "pitched and chopped soul vocal sample looped as the hook", "MPC chops", "chopped Memphis rap vocal samples used as texture". | As published. |
| slurred | **Zero uses** in any source. The nearest published idea is chopped and screwed: "slowed and dragged", "pitch-warped", "syrupy", "pitched-down". | `slowed`, `dragged`, `pitched down`, `warped` have precedent; `slurred` is this project's own coinage and has no caption evidence behind it. |
| snappy military snares | `snappy snare` is in use (4 publishers). `marching snares` appears once, beside "brass band and drumline ... festive ... brass fanfare"; "marching field drums: cinematic, martial" in one vocabulary file. No trap prompt has a military or marching snare. | `snappy snare`, `tight dry snare`, `cracking snare`, `cavernous snare`. `marching`, `military`, `drumline`, `parade`, `fanfare` point at brass band and film score. |
| empty space | "lots of empty space" (grime lane, with the note "Empty space is structural - reroll if it fills up"), "pockets of silence" (dark trap), "lots of negative space" (minimal rap beat), "sparse arrangement", "focus on groove and space". | As published. One of the best supported parts of the owner's brief. |
| low brass, trombones, tuba | `low brass` only in cinematic hip hop and trailer prompts ("low brass swells", "braams"). `tuba` only as corridos tumbados and banda bass and as "tuba or sousaphone as the bass: new orleans brass". `trombone` only in salsa and banda. Trap's own brass wording is "synth-brass stabs" (crunk) and "orchestral stabs" (drill). | `synth-brass stabs`, `dark brass stabs`, `orchestral stabs`. Named band instruments (tuba, trombone, sousaphone) carry a regional band with them. |
| triumph, defiance, swagger | See headline 3. | Attach the attitude to trap anchors first; expect these three words alone to pull pop, rock and funk. |

---

## 4. Tags a source says are ignored, weak or backfire

| Tag or practice | What the source says | Grade | Source |
|---|---|---|---|
| `swing` | Listed under "Weak tags (need reinforcement)"; with a weak tag alone "the model may misinterpret it or default to its nearest popular neighbor". Its listed neighbours are electro, jazz, funk. | VERIFIED (2 publishers sharing one dataset) | mttkllr README ("Weak tags"); dawgshart Prompting_Strategies.md and co_existing_styles.json |
| `swung` for boom bap | The opposite view: "`swung` is the single most important word here ... the swing feel is rarely applied unless requested explicitly"; "Reroll if the drums land straight - the swing is the whole genre." Both imply it is often *not* rendered. | VERIFIED (2) | musegen genres.md; rhythm-reaper genres.py |
| Genre stacking | "Genre stacking above 2-3 tags causes confusion"; "`Country trap jazz fusion` is a coin flip". Contradicted by one collection: "Genre stacking outperforms single genre tags". | VERIFIED (2 against 1) | mttkllr; bitwize 100-expert-tips tip 12; Idrissyau README |
| Any one of rap, trap, bass, hip-hop, beat | "Asking for one element in a cloud tends to pull in the others." The "Rap Cloud" is those five tags. | VERIFIED (2, one dataset) | mttkllr; dawgshart |
| The bare word `beat` | Top neighbour of `beat` is `upbeat`, then `pop`. | VERIFIED (dataset says so) | dawgshart co_existing_styles.json |
| `smooth`, `lush`, `epic` | "Helper genres without a job, or words like smooth, lush or epic pull it toward safe defaults." | VERIFIED (1, a v6 builder's checker text) | dirtyurch-pixel/Style-Prompt-Forge index.html |
| `powerful`, big sustained wording | "Big, sustained or 'powerful' wording pulls toward classical singing." | VERIFIED (1) | dirtyurch |
| Many instruments | "That's a lot of instruments. Suno tends to drop some or make it cluttered." | VERIFIED (1; agrees with research/07 2.8) | dirtyurch |
| A kick with no placement | "Without this, Suno tends to repeat the same kick every bar." | VERIFIED (1; contradicts research/07 2.5 that bar-level placement is not read) | dirtyurch |
| Hi-hat rolls | "too many hi-hat rolls" listed as a failure mode of a v6 trap prompt. | VERIFIED (1) | MJorgin 04-rooftop-receipts.md |
| UK drill | "If the beat comes out as American trap ..."; "Style Influence: high: keeps it UK drill instead of generic trap." | VERIFIED (1) | RealBombi worked-examples.md |
| Lo-fi trap | "remove the crackle and it becomes plain trap." | VERIFIED (1) | SunoForge DATA_RECIPES.md |
| Inline "no X" in Style | "Inline 'no X' in the Style Box is ignored on v6." Still used inline by four collections ("no vocals", "no big drops", "no autotune", "no sampling"). | VERIFIED (1 against 4 that do it) | bitwize 100-expert-tips tip 18; musegen, sevenskytech1, Idrissyau, rhythm-reaper, cgbarlow |
| Engineering terms in Exclude | "WEAK: brick-wall compression, dithering, sidechain: engineering terms." "Specific beats generic: 'polished pop production' outperforms 'pop'." | VERIFIED (1) | SunoForge DATA_SUNO_2026-10.md |
| `defiant`, `powerful` and other character words | A troubleshooting section is titled 'Vocal Sounds Generic Despite "Powerful"/"Defiant"/Character Descriptors'. About vocals, but it is the one published statement that these attitude words alone do not steer. | VERIFIED (1) | bitwize tips-and-tricks.md |
| Loudness numbers | "Don't try to prompt a LUFS number into the model." | VERIFIED (1) | 0xQuan93 dark-trap.md |
| Minus-prefixed terms inside Style | One generator appends `-muddy low end -generic pop drums ...` to the Style text. mttkllr: the minus form "is how Suno *displays* exclusions in the UI, its behavior as *input* in the style field is undocumented." | VERIFIED (1 does it, 1 warns) | GizzZmo; mttkllr |
| Vague trap prompt | "Hard trap beat, heavy 808s, dark vibe, rap instrumental" gave "Muddy low-end, no groove, generic 'type beat' sound". Vendor anecdote with unverifiable stream counts. | VERIFIED that it is claimed; low trust | Song AI Farm before-after.md |

---

## 5. Drift map

Evidence is of two kinds. **Co-occurrence (C)**: `data/co_existing_styles.json` in
dawgshart/suno-prompt-engineering-guide, described there as "a quantified dictionary of
statistical relationships between musical styles in Suno's model", 105 style tags with
neighbour strengths. The repo was last pushed 2025-09-15, so it describes a pre-v6 model, and
it gives no collection method. I read the file; I cannot vouch for the numbers. mttkllr
quotes the same figures. **Prompt evidence (P)**: the words that sit together in the quoted
prompts for the unwanted genre. Where neither exists the row says JUDGMENT.

### 5.1 Jazz and neo-soul

| Word | Evidence | Grade |
|---|---|---|
| Rhodes, electric piano | Neo-soul kit: "Rhodes chords with extended jazz harmony" (Q23). Jazz rap prompts in four collections (Q5, Q41, Q54, Q60). Lo-fi prompts everywhere. | VERIFIED (P, 17 publishers use it in hip hop text) |
| upright bass, walking bass | Q5, Q21, Q23, Q26, Q32, Q41, Q54, Q58, Q60, Q74. | VERIFIED (P, 15 and 8 publishers) |
| brushed drums, ride, rimshot snare | Q5, Q41, Q54, Q60. | VERIFIED (P) |
| muted trumpet, sax, vibraphone, flute | Q32 puts "Rhodes and muted trumpet stabs" into plain boom bap; Q41, Q54, Q60. | VERIFIED (P) |
| jazz, jazzy, jazz samples, jazz chords | In boom bap (Q4, Q21, Q26, Q52), conscious rap (Q10, Q70, Q74), lo-fi (Q24, Q46, Q66). | VERIFIED (P, 15 publishers) |
| live drums, live band, live instrumentation, "one take, human timing" | Neo-soul kit drum line: "live drums played loose and behind the beat". Jazz rap lane note: "Push 'live, one take, human timing' in the style field." Conscious hip hop: "jazz sample, live drums". | VERIFIED (P) |
| behind the beat, laid-back | Q23; SunoForge DATA_VOCAB: "LAID-BACK deliberately behind the beat: soul, lo-fi, hip-hop". | VERIFIED (P) |
| smooth | Top neighbour of `smooth` is `jazz` (then pop, r&b, soul). Q5: "smooth soulful samples". | VERIFIED (C + P) |
| mellow, chill, lo-fi | `mellow` neighbours: pop, lo-fi, chill, ... jazz. `chill`: synth, pop, lo-fi, ... jazz. `lo-fi`: chill, **funk**, japanese, pop, jazz. | VERIFIED (C) |
| soulful, soul, gospel chords | `soul` neighbours: r&b, pop, funk, blues, rock, jazz. Q45 "gospel-adjacent minor-key piano, live guitar and organ"; conscious lane "soulful keys ... gospel-inflected chords and restrained horns". | VERIFIED (C + P) |
| warm, sophisticated, late-night | Q23 "warm analog tape mix", Q41 "warm and sophisticated". | VERIFIED (P) |
| swing, swung | Neighbours of `swing`: electro, jazz, funk. In every boom bap and lo-fi kit ("hard swung drums", "soft swung drums"). | VERIFIED (C + P) |
| vinyl crackle, dusty piano | Always beside jazz samples in the prompts above. | VERIFIED (P); causal link is JUDGMENT |
| boom bap, conscious hip hop, jazz rap, lo-fi hip hop, trap soul as genre tags | Headline 2 and the genre table. | VERIFIED (P) |
| What holds it off | The neo-soul kit's own Exclude is "autotune, EDM synths, **808**"; the boom bap kits exclude "808 slides, synth pads, trap hi-hats". The things neo-soul and boom bap writers keep out are the trap anchors. | VERIFIED (P); the inference is JUDGMENT |

### 5.2 Funk and festive brass

| Word | Evidence | Grade |
|---|---|---|
| funk, funky, funk guitar, clean guitar, rhythm guitar | Q12 "Funk-influenced hip-hop, slapped bass lines, tight horn stabs, syncopated drums, party energy, danceable groove"; Q11; Q13; Q40; Q56; Q81. | VERIFIED (P) |
| horn stabs, horn section, live brass | Q12, Q33 ("tasteful horn stabs"), Q41, Q56 ("horn stabs, and playful scratches"), Q81 ("live brass ... punchy horn section stabs, clean funk guitar"). | VERIFIED (P, 9 publishers for horn stabs) |
| brass band, drumline, marching snares, fanfare, festive | Q82: "brass band and drumline ... marching snares ... full brass fanfare ... proud, festive". SunoForge recipe list: "New Orleans second line, celebratory, sousaphone and snare". bitwize bounce keywords: "second line, brass band influenced, block party". | VERIFIED (P) |
| tuba, sousaphone | Section 3.7. | VERIFIED (P) |
| slap bass, bass guitar, synth bass | Q12 "slapped bass lines"; Q11 "funky bass lines"; Q22 "rubbery synth bass". | VERIFIED (P) |
| groovy, groove | Top neighbour of `groovy` is `funk`. "danceable groove" (Q12), "head-nod groove" is the boom bap use. | VERIFIED (C + P) |
| breakbeat, old school, golden era, disco | Q11 "disco/funk samples, scratching techniques, party vibe"; Q56 "punchy breakbeat drums"; cassiomc1: "funk-derived breakbeats". `disco` neighbours include funk. | VERIFIED (C + P) |
| bounce, bouncy, party, danceable, sunny, celebratory | Q22, Q42 (New Orleans bounce: handclaps, call-out, "dry party mix"), Q81 ("sunny, laid-back swagger"). | VERIFIED (P) |
| talkbox, whistle, west coast, g-funk | Q13, Q22, Q40. | VERIFIED (P) |
| handclaps, congas, cowbell, tambourine | Q22, Q42; regiellis funk row "go-go with congas, cowbell". | VERIFIED (P) |
| syncopated next to bass, horns or guitar | Q12; regiellis funk row: "Bass: syncopated, often slapped". `syncopated` beside kick, 808 or hats is the trap and drill use (Q50, Q53). | VERIFIED (P); the split is JUDGMENT |
| swagger next to laid-back or sunny | Q13, Q81. | VERIFIED (P) |
| lo-fi | Second neighbour of `lo-fi` is `funk`. | VERIFIED (C) |

### 5.3 EDM, house and techno

| Word | Evidence | Grade |
|---|---|---|
| drop, bass drop, beat drop | Q17 "hard bass drop at chorus"; Q19 "hard bass drop"; Q50 "cinematic riser into 808 drop"; bitwize trap keyword list contains "beat drop", "EDM trap", "festival trap". | VERIFIED (P) |
| build, build-up, riser, sweep, snare roll | MeriaApp house kit: "long builds with a snare roll and riser into each drop"; bitwize instrumental tags `[Build-up]`, "white noise sweeps, pitch-rising synth"; Q50 pre-chorus tags. | VERIFIED (P) |
| sidechain, pumping | Q59 "heavy sidechain" in a trap prompt; phonk prompts "aggressive sidechain"; bitwize trap list "sidechain compression". | VERIFIED (P) |
| four-on-the-floor, supersaw, arpeggio, synth stabs, euphoric, festival, club | House and techno kits; rage and drift phonk lanes ("supersaw stabs", "festival-ready drop"). | VERIFIED (P) |
| electronic, electro, futuristic, dance | `electro` and `electronic` are each other's top neighbour; `futuristic` and `dance` lead to electro. | VERIFIED (C) |
| deep (no noun) | Neighbours of `deep`: bass, **house**. | VERIFIED (C) |
| dark synth, dark (no noun) | Neighbours of `dark`: synth, electro, rock, metal. Neighbours of `synth`: synthwave. | VERIFIED (C) |
| rage, drift phonk, hyperpop rap, EDM trap | Genre table. | VERIFIED (P) |
| glitch, stutter | Q64 "glitch stutters"; hyperpop lane. | VERIFIED (P); drift is JUDGMENT |

### 5.4 Bright pop and kids' music

| Word | Evidence | Grade |
|---|---|---|
| upbeat, catchy, melodic (no noun), beat (no noun) | `upbeat` neighbours: beat, pop. `catchy`: pop. `melodic`: pop. `beat`: upbeat, pop. "Nearly every genre gravitates toward 'pop' mixing structure by default." | VERIFIED (C; 2 publishers, one dataset) |
| bright, playful, bouncy, sunny, fun | Q22 "Bright party rap ... playful ... bouncy ... sunny and confident"; its Exclude is "dark pads, distorted 808, slow tempo". Dark lanes exclude "bright major keys", "bright plucks", "playful melodies". | VERIFIED (P) |
| major key | "Minor keys pull toward melancholic and dark moods; major toward warm and playful." Party and funk prompts are in major (Q11 G Major, Q12 F Major, Q13 C Major). | VERIFIED (P) |
| bells with marimba, plucks, whistle, handclaps | Plugg lane "bright bell and marimba plucks"; snap lane "one bright whistled synth melody"; Q22 "a whistled melody in the hook". | VERIFIED (P) |
| glockenspiel, ukulele, claps and stomps | The children's song row in one guide: "ukulele, guitar, glockenspiel, or piano", "claps, stomps". | VERIFIED (P, 1) |
| chiptune | Nerdcore lane; game loop kit "playful and adventurous". | VERIFIED (P) |
| glossy, polished, radio-friendly, anthem | Song AI Farm's sing-rap crossover prompt (not quoted above): "radio-friendly pop-rap production", in G Major; `anthemic` is a default style tag. | VERIFIED (P); drift is JUDGMENT |
| piano (no adjective) | Neighbours of `piano`: pop, guitar, bass, drum. Neighbours of `bass`: drum, guitar. Neighbours of `guitar`: rock, drum, bass. The three stock instruments are each other's neighbours. | VERIFIED (C); the link to "every take is the same piano, bass and guitar" is JUDGMENT |
| smooth, lush, epic | Section 4. | VERIFIED (1) |

### 5.5 Reggae

Thin. No hip hop prompt in the corpus drifts toward reggae by its own words, and no source
discusses it.

| Word | Evidence | Grade |
|---|---|---|
| reggae, dub, dancehall, riddim, one-drop, steppers, skank, organ bubble, toasting | The reggae, dub and dancehall rows of one guide: "guitar or keys skank on the offbeat", "organ bubble", "Bass: melodic and in front". | VERIFIED (P, 1: regiellis genre-palettes.md) |
| dub delay, dub bass | Trip hop lane: "deep round sub-heavy dub bass ... tremolo guitar with dub delays". | VERIFIED (P, 1) |
| `reggae` as a style tag | Neighbours: beat, pop, dance, rap, upbeat. `rap` is its fourth neighbour, so the two are not far apart in that dataset. | VERIFIED (C) |
| offbeat stabs, laid-back, organ, sunny, island, tropical, melodic bass up front, afro, dembow | Phonk and trap prompts do write "off-beat" ("cowbell on OFF-beats", "off-beat hi-hats"), and southern trap writes "organ loop". Whether those reach reggae is untested. | JUDGMENT |

### 5.6 Rock

| Word | Evidence | Grade |
|---|---|---|
| guitar (any kind) | Top neighbour of `guitar` is `rock`. Three guides offer guitar as a stock trap loop ("sparse piano or guitar loop"; "<loop: piano, soul sample, guitar>"; "a guitar loop"). Emo rap, trap metal and country rap lanes are guitar lanes. Six publishers' Exclude lists name electric or rock guitars and four name acoustic guitar. | VERIFIED (C + P) |
| aggressive, heavy, hard, epic (no noun) | `aggressive` neighbours: metal, fast, rap, rock. `epic`: metal, orchestral, rock. `hard rock` is a default style tag. | VERIFIED (C) |
| hip hop (the tag itself) | Third neighbour of `hip hop` is `punk`, after rap and pop. | VERIFIED (C) |
| live drums, drum kit, toms, floor toms, stomp, stadium, anthemic, gang shouts | Stadium cue: "pounding floor toms ... half-time stomp"; arena rock and pop-punk kits. | VERIFIED (P) |
| defiant, swaggering | Headline 3. | VERIFIED (P) |
| band, riff, driving, raw live-room | Rock kits. | VERIFIED (P); drift from hip hop is JUDGMENT |

---

## 6. Instrumental structure practice

All VERIFIED in the quoted sources unless marked.

**Which tags.** The same section names as vocal songs: `[Intro]`, `[Verse]`, `[Hook]` or
`[Chorus]`, `[Bridge]`, `[Outro]`, plus `[Instrumental]`, `[Break]`, `[Breakdown]`,
`[Build]`, `[Drop]`, `[Fade Out]`. Trap and drill layouts say `[Hook]`, not `[Chorus]`
(rhythm-reaper, MeriaApp, SunoForge). Custom names appear in one skill's lo-fi form
(`[Theme A]`, `[Theme B]`, `[Loop Point]`). One v6 recipe lists `[Beat switch]` after
`[Bridge]`. `[End]` is absent from every quoted instrumental layout; endings are `[Outro]`
with "fades", or `[Fade Out]`.

**How many sections.** 5 (EdBrown), 6 (a lo-fi instrumental form; drill plans), 7 (mttkllr
dark trap; trap plans in rhythm-reaper; bitwize EDM), 8 (MeriaApp melodic trap), 9 and 10 (SunoForge
trap and lo-fi trap), 10 (0xQuan93 dark trap). The published norm is 5 to 10, about double what
research/07 section 11 recommends. Nobody tested section count against transitions.

**Whether the Lyrics field is used at all.** Split. Three v6-era publishers leave Lyrics
empty for instrumentals and steer with Style and Exclude only (cgbarlow: "Leave the Lyrics
box empty. That is what makes it instrumental."; cassiomc1: "Toggle Instrumental ON in Suno,
leave Lyrics completely empty"; EdBrown simple mode: "Lyrics-Feld: leer lassen"). Four
publish tagged layouts (mttkllr, EdBrown advanced, a lo-fi form, jasonmello: "write section
tags and `[[directions]]` only"). bitwize: "An empty instrumental or ending section is how
you ask for one: Suno sings anything written under a tag." This is the same open question as
research/07 4.3 and these sources do not settle it.

**Descriptors inside tags.** Five formats in circulation: pipe `[Verse 1 | rapped, close and
dry, sparse hi-hats]` (MeriaApp v6, sovietmenace, mttkllr); colon `[Verse 1: sparse kick,
triplet hats, 808 held back]` (0xQuan93 v6, RealBombi v6); dash `[Bridge — vocal and 808
only]` (SunoForge, bitwize); stacked directive lines under a bare section tag, including
negations, `[no arpeggiator | no chiptune | focus on groove and space]` (mttkllr, v5 era);
prose after the tag on the same line (EdBrown). Length is 2 to 4 cues, 3 to 9 words.
rhythm-reaper adds four standalone sound tags per lane (`[808 Slide]`, `[Rolling Hi-Hats]`,
`[Beat Stop]`, `[Half-Time]`, `[Choir]`); no source shows these are read.

**What the descriptors say.** Mostly events, not states: "808 enters on the last bar",
"drums drop out, pads only", "everything back in", "cinematic riser, drums drop out",
"riser, pocket of silence", "prepare transition", "pause before final section", "building
cinematic tension", "glitch rhythm breaks". By research/07's reading (naming a boundary
plants it) the published layouts are written to produce exactly the lead-ins the owner
hates. JUDGMENT on that reading; the quotes are VERIFIED.

**Anything published about avoiding fills, risers and transitions.** No source addresses
drum fills or tom lead-ins as a problem. What exists is a handful of steady-state phrasings
that instrumental writers reach for, none tested:

| Phrase | Where | Field |
|---|---|---|
| "the same steady groove from start to end" | MeriaApp lo-fi instrumental kit (Q24), with Exclude "loud drops, sudden changes" | Style + Exclude |
| "steady energy", "uncluttered mix, even dynamics for looping" | cgbarlow (Q81) | Style |
| "steady energy with no big drops" | cgbarlow reserve prompt | Style (inline negative) |
| "Steady Momentum"; the tag line "same loop / no variation / steady intensity" (pipe-separated in the source); `[no new motifs]` | mttkllr dark trap template (Q48) | Style and tags |
| "loops cleanly" | MeriaApp game loop kit | Style |
| "hypnotic repetition" | rhythm-reaper chopped and screwed lane (Q39) | Style |
| "locked 2-bar loop" | dirtyurch chipmunk soul preset note | builder UI |
| "structure: loopable, subtle A/B variation, no big climax"; checklist "Are transitions subtle?" | regiellis instrumental.md | guidance |
| Exclude "EDM build" so the pre-chorus tags do not "add a four-on-the-floor EDM build" | 0xQuan93 (Q50) | Exclude |

And the opposite, which shows the model has been taught the thing by name: "a short arpeggio
fill every four bars" (MeriaApp game loop kit), "tom fills" (Q44, Q47), "stutter fills"
(hyphy lane), "trigger snare rolls" (Q42), "tight dry snare rolls" (Q37), "a short fiddle
fill before the bridge", "`[Drum fill transition into chorus]`" (sovietmenace tag list),
"`[record scratch]` - DJ/hip-hop transition marker" (bitwize), "active fills, evolving
textures ... never static" (mttkllr, as a way to *get* movement).

---

## 7. Exclude Styles practice

VERIFIED: 77 Exclude lists attached to hip hop or instrumental prompts, from 11 publishers.

**Length.**

| Source | Lists read | Terms per list (min / median / max) |
|---|---|---|
| MeriaApp (HookGenius) | 14 | 3 / 3.0 / 4 |
| rhythm-reaper | 41 | 4 / 5 / 5 |
| 0xQuan93 | 1 | 6 / 6 / 6 |
| bitwize | 4 | 2 / 2.0 / 3 |
| SunoForge (sanic732) | 3 | 3 / 7 / 8 |
| jasonmello | 2 | 4 / 4.5 / 5 |
| cgbarlow | 6 | 6 / 7.5 / 9 |
| cassiomc1 | 1 | 9 / 9 / 9 |
| GizzZmo | 1 | 4 / 4 / 4 |
| dirtyurch | 2 | 2 / 2.5 / 3 |
| mttkllr | 2 | 2 / 9.0 / 16 |

Per-publisher medians run from 2 to 9 terms; the three largest collections (rhythm-reaper,
MeriaApp, cgbarlow) sit at 5, 3 and 7.5. Advice in the same sources: "Two to four items"
(bitwize), "~2-3 maximum ... Too many makes the arrangement unstable" (mttkllr),
"8-12 items, musical vocabulary, not engineering jargon" (SunoForge). The one long list (16
terms) is mttkllr's single-purpose intro-hum killer. Nothing here supports a list of 20 or
more, and nothing tests length against effect; research/07 5.8 stands.

**Terms, by number of publishers using them.**

| Term (variants merged) | Sources (of 11 that publish hip hop or instrumental exclude lists) | Who |
|---|---|---|
| EDM drops / EDM build | 7 | MeriaApp (HookGenius), rhythm-reaper, 0xQuan93, bitwize, SunoForge (sanic732), cgbarlow, cassiomc1 |
| autotune | 6 | MeriaApp (HookGenius), rhythm-reaper, bitwize, SunoForge (sanic732), jasonmello, GizzZmo |
| electric / rock guitars | 6 | MeriaApp (HookGenius), rhythm-reaper, bitwize, jasonmello, cgbarlow, cassiomc1 |
| pop (bright pop, pop chorus, pop drums) | 6 | MeriaApp (HookGenius), rhythm-reaper, cgbarlow, cassiomc1, GizzZmo, dirtyurch |
| singing / sung hooks | 5 | MeriaApp (HookGenius), rhythm-reaper, jasonmello, cassiomc1, mttkllr |
| vocals | 5 | MeriaApp (HookGenius), rhythm-reaper, jasonmello, cgbarlow, cassiomc1 |
| acoustic guitar | 4 | MeriaApp (HookGenius), 0xQuan93, bitwize, SunoForge (sanic732) |
| bright or EDM synths | 4 | MeriaApp (HookGenius), rhythm-reaper, cgbarlow, GizzZmo |
| choir | 4 | MeriaApp (HookGenius), jasonmello, cgbarlow, cassiomc1 |
| orchestral | 4 | MeriaApp (HookGenius), rhythm-reaper, SunoForge (sanic732), jasonmello |
| rap | 4 | MeriaApp (HookGenius), bitwize, jasonmello, cgbarlow |
| synth pads / synths | 4 | MeriaApp (HookGenius), rhythm-reaper, bitwize, cgbarlow |
| trap hi-hats / hi-hat rolls | 4 | MeriaApp (HookGenius), rhythm-reaper, cassiomc1, dirtyurch |
| 808 behaviours (slides, drops, distorted) | 3 | MeriaApp (HookGenius), rhythm-reaper, SunoForge (sanic732) |
| acoustic or live instruments | 3 | MeriaApp (HookGenius), rhythm-reaper, bitwize |
| bright / happy / playful | 3 | rhythm-reaper, 0xQuan93, SunoForge (sanic732) |
| live drums / acoustic drums | 3 | MeriaApp (HookGenius), rhythm-reaper, bitwize |
| ad-libs | 2 | rhythm-reaper, cgbarlow |
| clean production | 2 | rhythm-reaper, 0xQuan93 |
| four-on-the-floor | 2 | 0xQuan93, cassiomc1 |
| harsh distortion | 2 | rhythm-reaper, cgbarlow |
| humming / wordless vocals | 2 | SunoForge (sanic732), mttkllr |
| jazz (scat, warmth) | 2 | rhythm-reaper, SunoForge (sanic732) |
| long intro | 2 | MeriaApp (HookGenius), mttkllr |
| screaming | 2 | rhythm-reaper, SunoForge (sanic732) |
| slow tempo / ballad | 2 | MeriaApp (HookGenius), rhythm-reaper |
| spoken word | 2 | cgbarlow, cassiomc1 |
| vocal chops | 2 | jasonmello, cgbarlow |

**For instrumentals specifically**, the vocal block in published lists is: `vocals` (5),
`singing` (5), `rap` (4), `choir` (4), `spoken word` (2), `vocal chops` (2), `ad-libs` (2),
`humming` / `wordless vocals` (2), plus one-offs (`chants`, `MC`, `operatic voice`, `gang
shouts`, `crowd chants`). Typical shape: three or four vocal nouns, then two to four genre
guards.

**What is missing.** No list contains drum fills, tom fills, snare rolls, risers, sweeps,
scratches, turntable, reggae or guitar solos. `funk` is in four of one publisher's 41 lanes
(UK drill, NY drill, sample drill, emo rap), `swing` in nine of the same publisher's lanes, `jazz` as
"jazz scat" and "jazz warmth" once each. The owner's Exclude list is therefore uncharted:
there is no community evidence for or against naming those things. JUDGMENT: that makes the
A/B in research/07 rule 8 more valuable, not less.

**What hip hop writers guard against, read as a drift list.** Trap lanes exclude live drums,
acoustic and live instruments, acoustic guitar, swing, boom bap loops, bright major keys,
choir, cheerful pop. Boom bap lanes exclude autotune, trap hi-hats, 808 slides, synth pads,
EDM synths. Party rap excludes dark pads, distorted 808, slow tempo. Each list is a
publisher's own statement of where their lane leaks.

**Mis-use seen.** One v6 cookbook puts content policy in the field ("Named artist imitation,
violent threats, uncleared samples ..."); one generator writes minus-prefixed terms into
Style. Neither is a musical exclusion.

---

## 8. MIDI input in Create

**Verdict: confirmed, with the official text unread.**

| Claim | What I could confirm | Grade |
|---|---|---|
| Suno added MIDI file input to Create in November 2026 | Yes. Two independent tool builders document it from use: SunoForge's data file cites the help page "Using MIDI files in Create" and the blog "Start Songs with MIDI", both dated 2026-11-04, and records first-hand calls on 2026-11-07; the bitwize plugin shipped `--midi` support in 0.104.0 on 2026-11-14 with measured credit costs. | VERIFIED (2 hands-on community sources read in full) + SNIPPET (search summaries of both official pages agree) |
| Simple mode only | Yes. "A score is sent in Suno's simple mode, which takes a description and nothing else of the track's: no lyrics, no style field, no exclusions, no Max Mode, no sliders." Through the MCP the request is "a `description`, no `lyrics` or `style`". | VERIFIED (2) |
| v6-wild only | Yes at launch. "`model: "v6-wild"`, the only model that plays a score"; "any other is a 400". The blog says v6-wild; the help page "names no model". Suno says it will expand MIDI over time; no date. | VERIFIED (2) + SNIPPET |
| Plans and platform | Pro and Premier, desktop web, not the mobile apps. (Premier's Studio has had separate timeline MIDI since August 2026; that is a different feature.) | VERIFIED (1) + SNIPPET |
| File type and size | `.mid` or `.midi`; at most 256 KB (`max_bytes` 262144); "A file without notes or over 256 KB is a 400". | VERIFIED (2) |
| What the file controls | Notes and timing. The description says how literally: "Use the notes and chord progressions exactly as they appear in the MIDI file", or "take the top line motif from your MIDI file and develop it into new ideas", or new instrumentation. "The file tells Suno what to play; the prompt tells it what to play it on." | VERIFIED (1, quoting Suno) + SNIPPET |
| Instrumental use | "Suno takes no lyrics with a score", so a score makes an instrumental. A first-hand test sent an original 8-bar score with `instrumental: true` and `duration: 60`: one take came back 60.0 s in the written key, at 100 BPM for a written 96. | VERIFIED (2; one test) |
| Copyright check | Each take waits in `queued` until a check on the score passes; a failed take is not charged. In the one test, one of two takes from an original score failed. | VERIFIED (1) |
| Drums | **Not confirmed either way.** No source says whether a drum track (channel 10) is rendered as drums, how multiple tracks map to instruments, or how tempo maps are read. Suno's published examples are melodic and harmonic (full orchestra "with strings, brass, woodwinds and percussion", a gospel choir with piano, a string quartet). | Could not confirm |
| Length | No limit documented beyond file size. | Could not confirm |

**For this project.** It is still an upload, it runs only on the drifting model, and it
removes the three fields and the sliders the whole generator is built on. Project rule 6
forbids it and nothing found here argues for an exception. The one thing it could do that
text cannot is carry an exact off-grid drum or stab pattern, and that is precisely the part
(drums) nobody has documented. JUDGMENT.

---

## 9. What this changes for the rebuild

JUDGMENT throughout. Each line names the evidence it rests on.

1. **Lead with trap anchors, then the palette.** A head that says `808`, `half-time`, a dark
   mood word and a space word before any choir, brass or sample noun matches 26 of 26
   published trap prompts on the first and most of them on the rest (headline 1). The neo-soul
   and boom bap kits exclude exactly those anchors (5.1), which is the best published hint
   about what keeps a soul sample out of neo-soul.
2. **Word the palette the way trap writers already do** (table 3.7): `dark choir pad` or
   `choir sample`, `synth-brass stabs` or `orchestral stabs`, `pitched and chopped soul vocal
   sample`, `snappy snare`, `cavernous snare`, `lots of empty space`. Avoid `baritone` (a
   singer), `tuba`, `trombone`, `sousaphone` (a regional band), `marching`, `military`,
   `drumline`, `fanfare` (brass band, film score).
3. **Treat `boom bap` as a risky tag for the East Coast lane.** The published hard variant is
   "East Coast boom bap, aggressive drums, gritty street samples, hard snare hits, deep kick,
   minimal melodic elements" (Q6), and even that adds scratching. Prefer `mid-90s East Coast`,
   `hard snare`, `dark piano loop`, `sparse, gritty` and keep jazz, vinyl, crackle, upright,
   Rhodes, trumpet and swung out of the same field.
4. **Carry attitude in sound words, not in `triumphant`, `defiant`, `swagger` alone**
   (headline 3). The trap-native mood set by count is dark, aggressive, menacing, cold,
   ominous, gritty, raw, confident, hypnotic.
5. **Never write bare `piano`, `bass`, `guitar`, `beat`, `melodic`, `smooth`, `epic`, `deep`
   or `hard`.** Each has a documented pull (4, 5.4, 5.6). Give every one a noun or adjective
   that belongs to the lane.
6. **Do not copy published layouts.** They are event lists (section 6). The few steady-state
   phrasings in the table there are the only public precedent for what the project is trying
   to do, and they agree with CLAUDE.md rule 8's direction.
7. **`slurred` and `military snare` are unproven coinages.** They may work; there is no
   caption evidence that the model has seen them next to hip hop. They are the first words I
   would A/B against `dragged, pitched down` and `snappy snare`.

Conflicts with current project rules, for the owner to rule on: published trap vocabulary
leans on `rolling hi-hats` and `hi-hat rolls` (rule 8 bans the word "roll"; the evidence in
section 4 that rolls are over-rendered supports the ban); `choir` is supported as a dark pad
but is also in four Exclude lists and is a gospel marker (the house rule that it is always a
sample is the right hedge).

---

## 10. Could not reach or confirm

1. Any official Suno page, including both MIDI pages (SNIPPET only).
2. Reddit, Discord, YouTube, gists, and every blog (HookGenius, Jack Righteous trap guide,
   undetectr, roo.beehiiv, Medium, usesuno, lyromusic and the rest). The Jack Righteous
   "Suno AI Trap Prompt Guide" and HookGenius hip hop page would likely add prompts; only
   their search summaries were seen.
3. GitHub repository pages and the per-repo API (403 for unattached repos); file trees came
   from `git clone`, which worked for all 41 repositories tried.
4. Any rendered audio. Every count here is text.
5. The method behind dawgshart's co-occurrence numbers, and whether they hold on v6.
6. Whether v6 reads standalone sound tags (`[808 Slide]`), stacked directive lines, or
   negations inside tags.
7. How MIDI in Create treats drum tracks, multiple tracks, tempo maps and long files.
8. Any published prompt for "soul-sample trap", "chipmunk soul" (one builder preset, no style
   text), military or marching snares in hip hop, or a slurred lead.
9. Any published test of excluding fills, toms, scratches, risers or reggae.
10. A SNIPPET-only lead not followed: a Medium digest of r/SunoAI practice reportedly gives a
    boom bap example with "jazzy piano sample, vinyl crackle, punchy snare" that excludes
    "trap hi-hats, auto-tuned vocals" (consistent with headline 2 and section 7).

---

## 11. Sources

All GitHub sources were cloned and read on 2026-11-30; dates are the last commit.

**Read in full or in the relevant files (VERIFIED)**

| Publisher | Repository | Last commit | Model stated | Used for |
|---|---|---|---|---|
| HookGenius | https://github.com/MeriaApp/suno-prompt-guide (README.md, data/kits.json) | 2026-11-14 | v6 | kits, layouts, excludes |
| bitwize | https://github.com/bitwize-music-studio/claude-ai-music-skills (genres/*/README.md, reference/suno/*, skills/suno-engineer/*, CHANGELOG.md) | 2026-11-20 | v6 | keyword lists, excludes, structure, MIDI |
| mttkllr | https://github.com/mttkllr/suno-field-guide | 2026-06-16 | v4 to v5.5 | dark trap template, weak tags, excludes |
| sovietmenace | https://github.com/sovietmenace/suno | 2026-05-17 | v5 / v5.5 | recipe stacks, tag lists |
| Song AI Farm | https://github.com/naqashmunir21/awesome-suno-prompts ; https://github.com/suno-ai-farm/suno-style-tag-dictionary ; https://github.com/suno-ai-farm/awesome-ai-music-prompts | 2026-10-19 ; 2026-07-10 | per prompt (V4.5, V5); README says updated for v6 | prompts, packs |
| D0xedDevi0 | https://github.com/D0xedDevi0/hermes-rhythm-reaper (genres.py, studio.py) | 2026-11-10 | unstated | 41 hip hop lanes with style, exclude, tags, section plans |
| GizzZmo | https://github.com/GizzZmo/suno-hiphop-prompt-generator | 2026-11-13 | v5.5 | era vocabulary, inline exclusions |
| EdBrown3654 | https://github.com/EdBrown3654/suno-v55-beat-prompt-generator | 2026-04-02 | v5 / v5.5 | one instrumental beat prompt; genre CSVs (counted, not quoted: artist names) |
| MJorgin | https://github.com/MJorgin/suno-v6-cookbook | 2026-09-17 | v6 | trap recipe, failure modes |
| 0xQuan93 | https://github.com/0xQuan93/ai-music-prompts-skill | 2026-11-23 | v6 | dark trap block |
| aigenmusic | https://github.com/aigenmusic/ai-music-prompts | 2026-08-22 | unstated | 10 hip hop prompts |
| musegen | https://github.com/musegen/awesome-music-prompts | 2026-08-14 | unstated | prompts with rationale |
| regiellis | https://github.com/regiellis/suno-songwriter-agent-skill | 2026-11-11 | v6 | genre palettes, instrumental form |
| sanic732 | https://github.com/sanic732/SunoForge (catalog/skills/sunoforge/DATA_*.md) | 2026-11-21 | v6 | recipes, exclude lists, MIDI |
| dawgshart | https://github.com/dawgshart/suno-prompt-engineering-guide (data/co_existing_styles.json, docs/) | 2025-09-15 | pre-v6 | co-occurrence data, weak tags |
| cassiomc1 | https://github.com/cassiomc1/skill-suno-premium | 2026-11-24 | v6 / v5 | genre profiles, instrumental package |
| jasonmello | https://github.com/jasonmello/suno-super-prompt | 2026-11-20 | unstated | hip hop template, guards |
| endjneer | https://github.com/endjneer/suno-songcraft | 2026-11-06 | v6 / v6-wild | genre playbook |
| Inupedia | https://github.com/Inupedia/suno-v6-prompt-studio | 2026-10-19 | v6 | palette |
| uniqaiapp | https://github.com/uniqaiapp/suno-producer | 2026-11-26 | unstated | style rules |
| RealBombi | https://github.com/RealBombi/suno-songsmith | 2026-10-07 | v6 | worked examples |
| sevenskytech1 | https://github.com/sevenskytech1/suno-ai-prompts-guide ; https://github.com/sevenskytech1/suno-ai-prompts | 2026-07-13 | v5.5 | 50 examples |
| Idrissyau | https://github.com/Idrissyau/best-suno-ai-prompts | 2026-07-06 | unstated | examples |
| dimlyai | https://github.com/dimlyai/awesome-suno-resources | 2026-09-21 | unstated | style rows |
| cgbarlow | https://github.com/cgbarlow/rukus_tracks | 2026-11-25 | v6 family | six instrumental prompts with excludes |
| dirtyurch-pixel | https://github.com/dirtyurch-pixel/Style-Prompt-Forge (index.html) | 2026-10-27 | v6 | builder presets, checker warnings |

**Read and counted, little or no hip hop content:** SocietiesDeadPoet/SunoGen,
LILSYNNOFFICIAL/LIL-SYNN-s-Complete-Suno-V6-Guide, quellmusik/suno-v6-guides,
jayweiler/suno-song-creator, Holodeck23/suno-music-engine, pipeditdown-ui/ai-song-style-prompts,
yadon30321-create/suno-music-pipeline, Maxlab/awesome-suno-prompting, daveshap/suno,
dados924/bacr-beats (compiled app, no readable prompt text). Forks counted with bitwize:
jedliuai/SUNO-AI-Music-Skills, JahooClou/soundsmith.

**SNIPPET only (search summaries; pages not opened)**

- https://help.suno.com/en/articles/14594177 (Using MIDI files in Create)
- https://suno.com/blog/MIDI-in-create (Start Songs with MIDI)
- https://unite.ai/suno-adds-midi-file-uploads-for-ai-song-creation-in-create
- https://www.aimusicpreneur.com/ai-tools-news/suno-midi-upload-create-v6-wild-pro-premier/ ; https://www.aimusicpreneur.com/ai-tools-news/how-to-upload-midi-with-suno/
- https://blog.dubspot.com/suno-midi-create-2026 ; https://techjournal.org/suno-midi-song-creation ; https://mubert.com/blog/?p=5607
- https://jackrighteous.com/en-us/blogs/guides-using-suno-ai-music-creation/suno-ai-trap-prompt-guide
- https://medium.com/@aitooldiscovery/suno-reddit-tips-and-prompts-what-r-sunoai-users-actually-do-65b59d51bcad
- https://hookgenius.app/learn/suno-lofi-prompts/

**Project-internal:** research/07-suno-practice-2026-11.md ; lib/spec.json ; CLAUDE.md.
