'use strict';
/**
 * Vocabulary every sound shares. Each entry is one decision in a prompt: `{ id, text }`.
 * `id` is stable (ratings are stored against it), `text` is what Suno reads.
 *
 * Rules for a text (enforced by test/vocabulary.test.js):
 *   - passes the guard (src/domain/guard.js): no jazz, funk, EDM, pop, reggae, rock or transition words
 *   - one decision: a single phrase with no comma, at most ~70 characters, no trailing punctuation
 *   - says what is there, never what is absent ("no X" plants X)
 */

/**
 * How the hook sound is treated. Chops and slurs are the owner's signatures; "slurred" is said the
 * way Suno has heard it (slowed and pitched down, chopped and screwed: research/11).
 * `fits` lists the hook kinds a treatment makes sense on (see `kind` in src/data/sounds.js):
 * a pad cannot be "dry and loud up front", a pitched-up sample cannot be slowed down, and a found
 * sound (`noise`) is mangled, not arranged.
 */
const TREATMENTS = [
  { id: 'chopped', text: 'chopped and rearranged', fits: ['sample', 'sped', 'line'] },
  { id: 'chop-stabs', text: 'chopped into short stabs', fits: ['sample', 'sped', 'pad', 'noise'] },
  { id: 'screwed', text: 'slowed and pitched down until it slurs', fits: ['sample', 'hit', 'line', 'pad', 'noise'], avoidWith: ['high'] },
  { id: 'retrigger', text: 'retriggered so its first note stutters', fits: ['sample', 'sped', 'hit', 'line'] },
  { id: 'filtered', text: 'low-pass filtered and distant', fits: ['sample', 'sped', 'line', 'pad'], avoidWith: ['anthem'] },
  { id: 'splice', text: 'looped with the splice left audible', fits: ['sample', 'sped'] },
  { id: 'choked', text: 'every note choked short', fits: ['hit', 'line'] },
  { id: 'dry', text: 'dry and loud up front', fits: ['sped', 'hit', 'line'] },
  // What is done to a found sound (the Odd pad). The owner's example, 2026-12-13: "a peacock
  // squawking, reverbed and vocoded" into something that plays like a synth pattern. None of
  // these wordings has a count in research/11; the ratings decide.
  { id: 'vocoded', text: 'vocoded and drenched in reverb', fits: ['noise'] },
  { id: 'vocoder-synth', text: 'run through a vocoder until it plays like a synth', fits: ['noise'] },
  { id: 'stutter-pattern', text: 'retriggered into a fast stuttering pattern', fits: ['noise'] },
  { id: 'five-pitches', text: 'replayed at five different pitches in a jumpy pattern', fits: ['noise'] },
  { id: 'gated', text: 'reverbed then gated into hard rhythmic bursts', fits: ['noise'] },
  { id: 'crushed', text: 'bit-crushed and distorted', fits: ['noise'] },
  // One blunt figure hammered over and over: the owner's two reference records of 2026-12-19
  // (research/12). "Hits", never "notes": that word brought keys and bells to the Odd pad.
  { id: 'blunt-figure', text: 'hammered out as one blunt four-hit figure over and over', fits: ['noise'] },
  { id: 'echo', text: 'slapped with a short echo that answers every hit', fits: ['noise'] },
];

/**
 * Who is on the record that was sampled. The owner heard every sample come back as the same voice,
 * so a sampled-voice hook that does not already say whose voice it is rolls one of these (`fits`
 * matches the hook's `voice`: one person or a group). A fragment: the renderer writes
 * "the sample is <voice> sounding <emotion>". Singer words (baritone, tenor, falsetto) stay banned;
 * a voice is described by who it is and how high it sits.
 */
const VOICES = [
  { id: 'woman-high', text: "a high clear woman's voice", fits: ['solo'] },
  { id: 'woman-low', text: "a low husky woman's voice", fits: ['solo'] },
  { id: 'man-deep', text: "a deep rough man's voice", fits: ['solo'] },
  { id: 'man-old', text: "a hoarse old man's voice", fits: ['solo'] },
  { id: 'man-high', text: "a high strained man's voice", fits: ['solo'] },
  { id: 'woman-whisper', text: "a young woman's near whisper", fits: ['solo'] },
  { id: 'men-low', text: 'a choir of low men', fits: ['group'] },
  { id: 'women', text: 'a choir of women', fits: ['group'] },
  { id: 'mixed', text: 'a mixed choir of men and women', fits: ['group'] },
  { id: 'women-few', text: 'a small group of women', fits: ['group'] },
  { id: 'men-crowd', text: 'a huge crowd of men', fits: ['group'] },
];

/**
 * What the sample feels like, apart from the mood of the beat: a sad record under hard drums is the
 * oldest trick there is. Rolled for every hook that is a sample. A fragment: "the sample sounds
 * <emotion>". "Haunting", "eerie" and "cold" are trap words in research/11; the rest are plain
 * feeling words the lexicon has no count for, so the ratings decide. A sound may carry `tags` of
 * its own (Radio is `sweet`): an entry with `avoidWith` stays away from a tag, and one with `needs`
 * is rolled only beside it. The angry and the chilling feelings need a `grim` mood
 * (src/data/sounds.js): the owner (2026-12-15) heard everything that is not soul as "dark and angry".
 */
const EMOTIONS = [
  { id: 'mournful', text: 'mournful and heavy', avoidWith: ['anthem', 'sweet'] },
  { id: 'pleading', text: 'pleading and desperate' },
  { id: 'haunting', text: 'haunting and far away', avoidWith: ['anthem'] },
  { id: 'eerie', text: 'eerie and hollow', avoidWith: ['anthem', 'sweet'], needs: 'grim' },
  { id: 'aching', text: 'aching and raw', avoidWith: ['anthem'] },
  { id: 'furious', text: 'furious and strained', needs: 'grim' },
  { id: 'weary', text: 'weary and worn down', avoidWith: ['anthem', 'sweet'] },
  { id: 'regal', text: 'regal and unhurried' },
  { id: 'cold', text: 'cold and detached', avoidWith: ['anthem', 'sweet'], needs: 'grim' },
  { id: 'unbroken', text: 'proud and unbroken' },
  { id: 'warning', text: 'like a warning', needs: 'grim' },
  { id: 'lament', text: 'like a lament', avoidWith: ['anthem', 'sweet'] },
  { id: 'teasing', text: 'sly and teasing' },
  { id: 'circling', text: 'hypnotic and circling' },
  { id: 'majestic', text: 'majestic and huge' },
  // For the Radio pad only (`needs`): what an old slow jam feels like.
  { id: 'longing', text: 'full of longing', needs: 'sweet' },
  { id: 'tender', text: 'tender and close', needs: 'sweet' },
  { id: 'sultry', text: 'sultry and slow', needs: 'sweet' },
];

/** Tonics, written in front of "minor key" or "major key". Not rated: Suno treats a written key as a hint at most (research/07 3.3). */
const TONICS = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'G#', 'A', 'Bb', 'B'];

/**
 * Where the hook sits in pitch. The owner (2026-12-08): "everything is always generated in the same
 * octave ... changing the freq changes everything." Most hook texts said "low" or "deep" and the
 * rest said nothing, so Suno put them all in the same place. A hook whose text does not already
 * fix its register, and is not a described voice, takes one of these, written inside the hook
 * phrase: "a soul piano sample pitched up an octave as the hook". "Pitched up", "pitched down" and
 * "a lower octave" are the published words (research/11). Weighted toward high, because the hooks
 * that state their own register are nearly all low.
 */
const REGISTERS = [
  { id: 'up-octave', text: 'pitched up an octave', weight: 1.2, tags: ['high'] },
  { id: 'high-thin', text: 'pitched up high and thin', tags: ['high'] },
  { id: 'natural', text: 'left at its natural pitch' },
  { id: 'down-octave', text: 'pitched down an octave', weight: 0.9 },
  { id: 'low-heavy', text: 'at a lower octave than expected', weight: 0.8 },
];
/** A hook text that already says where it sits. */
const STATES_REGISTER = /\b(low|deep|high|pitched-up|pitched-down)\b/;

/**
 * Where the snare is tuned, written after the snare on about three rolls in four: the owner hears
 * the same snare note on every take. Not a published wording; the ratings decide.
 */
const SNARE_PITCH_SHARE = 0.75;
const SNARE_PITCHES = [
  { id: 'high-tight', text: 'tuned high and tight' },
  { id: 'high-ring', text: 'tuned high until it rings' },
  { id: 'low-fat', text: 'tuned low and fat' },
  { id: 'low-thud', text: 'tuned low until it thuds' },
];

const KICKS = [
  { id: 'knock', text: 'hard knocking kick' },
  { id: 'punch', text: 'hard punchy kick' },
  { id: 'boom', text: 'booming 808 kick' },
  { id: 'dry-short', text: 'short dry kick with its tail cut' },
];

/**
 * The snare. Military snares are the owner's sound and are rolled more often; beside brass the word
 * reads as a marching band (research/11), so they sit out when the hook is brass. The twitch is a
 * quiet second tap beside every hit: a property of the drum, in every bar, never a lead-in.
 *
 * Plain drums (2026-12-15): the owner still hears "constant transitional rolling drums and
 * snares", and three rolls in four asked for a military snare, a ghost tap, hat bursts or a
 * stumbling kick. Suno may be playing those words as rolls. So every roll is either `plain` or
 * `busy` (DRUMS below), and the snares, hats, timings, feels and percussion that ask for extra
 * fast hits carry `avoidWith: ['plain']`. The ratings then say which kind of roll has the fills.
 */
const SNARES = [
  { id: 'military', text: 'snappy military snare with one dry crack', weight: 1.5, avoidWith: ['brass', 'sweet', 'plain'] },
  { id: 'military-twitch', text: 'snappy military snare with a ghost tap beside each hit', weight: 1.5, avoidWith: ['brass', 'sweet', 'plain'] },
  { id: 'twitch', text: 'tight snare with a quiet second tap right beside each hit', weight: 1.5, avoidWith: ['plain'] },
  { id: 'snappy', text: 'crisp snappy snare' },
  { id: 'crack', text: 'tight hard snare crack' },
  { id: 'clap-snare', text: 'sharp clap layered with a tight snare' },
  { id: 'dry-clap', text: 'one loud bone-dry clap' },
  { id: 'cavernous', text: 'big cavernous snare' },
];

/**
 * One rhythmic idea per roll: where the syncopation and the human feel come from. On the hit
 * records the drums are steady and one voice moves (research/10 section 4): a missing kick, a late
 * 808, a hook that lands between the kicks.
 */
/**
 * Plain or busy drums, rolled evenly unless asked for. A plain roll keeps the head nod, the kick,
 * a snare with one hit, its tuning, the steady-loop line and a simple rhythmic idea; it leaves out
 * everything marked `avoidWith: ['plain']` and the odd percussion sound.
 */
const DRUMS = [
  { id: 'plain', text: 'plain: one hit per drum and nothing extra' },
  { id: 'busy', text: 'busy: twitches, hat bursts and stumbles allowed' },
];

const FEELS = [
  { id: 'syncopated-kick', text: 'syncopated kick pattern' },
  { id: 'kick-pairs', text: 'kicks in tight pairs then a beat of nothing' },
  { id: 'empty-strong-beat', text: 'one strong beat of every bar left empty' },
  { id: 'late-808', text: 'the 808 lands late and holds' },
  { id: 'hook-kick-turns', text: 'the hook and the kick take turns' },
  { id: 'hook-between', text: 'the hook lands between the kicks' },
  { id: 'stutter-step', text: 'stutter-step drum pattern', avoidWith: ['plain'] },
  { id: 'kick-skips', text: 'the kick skips a beat then doubles up', avoidWith: ['plain'] },
  { id: 'threes-over-four', text: 'the kick counts in threes while the snare counts in fours', avoidWith: ['plain'] },
];

/**
 * The head nod, on every roll, written straight after the tempo. The owner (2026-12-13): "we need
 * to make our shit have more head nod", after a take with "no head nod or bounce or step to it at
 * all". A nod needs something fixed to push against: the snare stays where the head expects it
 * and the kick, the 808 and the percussion do the syncopating. "Knock" and "a knocking kick and
 * snare" are published trap wording and "head-nod" is the boom bap word (research/11); "bounce"
 * keeps party and pop company there and stays banned. A nod that pins the snare to the two and
 * four carries the tag `backbeat`, and the timings that move the snare stay away from it.
 */
const NODS = [
  { id: 'backbeat', text: 'the snare dead on every two and four', tags: ['backbeat'] },
  { id: 'knock-nod', text: 'a kick and snare knock you nod to' },
  { id: 'head-nod', text: 'a hard head-nod beat' },
  { id: 'kick-around', text: 'the kick syncopated around a steady backbeat', tags: ['backbeat'] },
  { id: 'heads-bob', text: 'a heavy knock that makes heads bob' },
];

/**
 * The anthem: the owner (2026-12-13) wants a take now and then that "comes on as an anthem". An
 * anthem roll is full, takes a big hook (`big: true` in src/data/sounds.js), opens on the hook at
 * full size (a structure with `anthem: true`) and says one of these straight after the mood. Two
 * use the word itself and two describe it, so the ratings can tell which Suno hears. The word
 * keeps pop company in published prompts (research/11), which is why `pop` is in every Exclude.
 * An anthem roll carries the tag `anthem`: a grieving sample, a distant hook and a filtered one
 * stay away from it (`avoidWith`), because a low sad choir under slow drums came back as "funeral
 * music" (research/12, 2026-12-13).
 */
const ANTHEMS = [
  { id: 'anthem-huge', text: 'a huge hip hop anthem' },
  { id: 'anthemic', text: 'anthemic and larger than life' },
  { id: 'first-bar', text: 'the hook hits at full size from the very first bar' },
  { id: 'walk-out', text: 'the kind of beat a champion walks out to' },
];

/**
 * Micro-timing: the owner's "twitchy, non-quantized, slurs off the beat and back on, a third-beat
 * or waltz cadence". The feel above says which voice moves; this says the hits do not sit on the
 * grid. Written straight after the tempo, where Suno weighs it most, on about seven rolls in ten.
 * "Off-grid" and "unquantized" are the only published words for this (research/11, one source);
 * "swing", "shuffle" and "bounce" are jazz and funk words and stay banned.
 */
const TIMING_SHARE = 0.7;
const TIMINGS = [
  { id: 'unquantized', text: 'unquantized drums a little off the grid' },
  { id: 'off-grid', text: 'off-grid broken kick placement' },
  { id: 'late-snare', text: 'the snare always a hair late', avoidWith: ['backbeat'] },
  { id: 'drag-snap', text: 'the snare drags late then jumps back on the beat', avoidWith: ['backbeat', 'plain'] },
  { id: 'kick-early', text: 'the kick jumps in early then lands dead on the one', avoidWith: ['plain'] },
  { id: 'lean-catch', text: 'the drum loop leans late then catches up every bar', avoidWith: ['plain'] },
  { id: 'third-early', text: 'every third drum hit lands a little early' },
  { id: 'three-count', text: 'a limping three-count cadence over the four-beat bar' },
  { id: 'twitch-kick', text: 'a twitchy double kick that stumbles into the beat', avoidWith: ['plain'] },
];

/**
 * One odd percussion sound with a cadence of its own, on a little under half of rolls: the owner's "off
 * the beat but on the beat, hopping on and off". It is a constant part of the loop, like the snare
 * twitch, and never marks a section. Words from published trap prompts (research/11): "syncopated
 * percussion", "percussion accents", "metallic hits". "Rim" is a jazz-rap word and stays out.
 */
const PERC_SHARE = 0.45;
const PERCS = [
  { id: 'hop', text: 'one odd percussion hit hopping on and off the beat' },
  { id: 'threes', text: 'a dry click counting in threes over the four-beat drums' },
  { id: 'late-early', text: 'a metallic hit that lands late then early' },
  { id: 'gaps', text: 'syncopated percussion accents in the gaps' },
  { id: 'knock', text: 'a hollow knock answering the snare a moment late' },
];

const HATS = [
  { id: 'sparse', text: 'sparse ticking hi-hats' },
  { id: 'tight16', text: 'tight 16th hi-hats' },
  { id: 'triplet', text: 'hi-hats in quick triplet bursts', avoidWith: ['plain'] },
  { id: 'quiet', text: 'quiet steady hi-hats' },
  { id: 'skitter', text: 'skittering hi-hats', avoidWith: ['plain'] },
];

const BASS = [
  { id: 'long-808', text: 'booming long 808' },
  { id: 'glide-808', text: 'distorted 808 that glides between notes' },
  { id: 'punch-808', text: 'short punchy 808 locked to the kick' },
  { id: 'sub', text: 'deep sub bass holding long notes' },
  { id: 'two-note-808', text: 'tuned 808 moving between two notes' },
  { id: 'dying-808', text: 'long 808 notes that die away before the next hit' },
  // The bass as the lead (the owner's reference of 2026-12-19, research/12), on the found-sound
  // pads only. "Bassline" has no count in research/11 and its nearest neighbour there is a funk
  // prompt, so it is rolled on about one roll in six and nowhere else.
  { id: 'lead-bassline', text: 'a thick 808 bassline that is the lead and carries the tune', weight: 1.5, needs: 'bass-lead' },
];

/**
 * Density. A sparse roll leaves out the hats and the signature and says its space out loud. On the
 * hit records space is made by leaving hits out, never by turning them down.
 */
const SPACES = {
  sparse: [
    { id: 'empty', text: 'lots of empty space' },
    { id: 'pockets', text: 'sparse with pockets of silence' },
    { id: 'negative', text: 'minimal with negative space' },
    { id: 'three-elements', text: 'only three elements with air between them' },
    { id: 'hook-rests', text: 'the hook rests for half of every bar' },
  ],
  full: [
    { id: 'bass-heavy', text: 'bass-heavy and loud' },
    { id: 'hard-full', text: 'hard-hitting and full' },
    { id: 'big-drums', text: 'big hard-hitting drums' },
  ],
};

/** The drums are the loudest, driest thing on these records; the hook is distant, thin or chopped. */
const MIXES = [
  { id: 'dry-punch', text: 'dry punchy mix' },
  { id: 'drums-top', text: 'loud dry mix with the drums on top' },
  { id: 'raw', text: 'gritty raw mix', avoidWith: ['sweet'] },
  { id: 'clean-low', text: 'huge clean low end' },
  { id: 'low-crisp', text: 'heavy low end and a crisp top' },
  { id: 'dry-drums-far-hook', text: 'bone-dry drums and a distant hook', avoidWith: ['anthem'] },
];

/**
 * The owner keeps hearing lead-ins at section changes (fills, snare runs, scratches). One positive
 * statement that the drums are a single loop, on every roll whose structure has no beat switch.
 */
const STEADY = [
  { id: 'one-loop-drums', text: 'one drum loop unchanged from start to finish' },
  { id: 'same-pattern', text: 'the same drum pattern in every bar' },
  { id: 'locked', text: 'drums locked in one steady loop' },
];

/**
 * Lyrics-field structures: the arrangement of the whole track. `name` is for people (the page and
 * reports); `lines` are bracket tags; {HOOK} is the hook sound's short name. `styleNote` is an
 * extra Style decision for structures that change state halfway.
 *
 * Section count is what sets a track's length (research/07 5.13). The first v3 structures had one
 * to four tags, to give Suno fewer boundaries to decorate; the owner's takes came back 1:11 to 2:43
 * with lead-ins anyway (research/12), and the owner asked for real song structure. So every
 * structure is now a full form of six to eight sections: Intro, Verse, Hook, Bridge, Beat Switch,
 * Outro.
 *
 * What is kept from the hit records (research/10): a section is written as a state, what is
 * playing in it, and the arrangement moves by muting (the hook sits out, the 808 leaves) or by a
 * hard cut into a second beat. A tag never names a build, a riser or a fill, because naming one
 * produces one (research/07 5.1), and there is no Build or Pre-Chorus tag for the same reason. The
 * two switches are rolled half as often as a plain structure unless a sound raises them with
 * `structureBias`. A structure with `styleNote` describes its own drums; every other roll takes a
 * STEADY phrase. An anthem roll takes a structure marked `anthem`: one that opens on the hook.
 */
const STRUCTURES = [
  {
    id: 'hook-verse', name: 'hook, verse, hook', anthem: true, lines: [
      '[Hook | full beat, {HOOK} up front]', '[Verse 1 | same drums, {HOOK} muted]', '[Hook | full beat, {HOOK} up front]',
      '[Verse 2 | same drums, {HOOK} quieter]', '[Hook | full beat, {HOOK} up front]', '[Outro | {HOOK} alone]',
    ],
  },
  {
    id: 'verse-hook', name: 'verse first, then the hook', weight: 0.5, lines: [
      '[Verse 1 | drums and 808, {HOOK} muted]', '[Hook | same drums, {HOOK} up front]', '[Verse 2 | same drums, {HOOK} muted]',
      '[Hook | same drums, {HOOK} up front]', '[Bridge | same drums, the 808 alone under them]', '[Hook | same drums, {HOOK} up front]',
    ],
  },
  {
    id: 'one-loop', name: 'one loop all song', weight: 2, lines: [
      '[Verse 1 | the full loop, {HOOK} up front]', '[Hook | the same loop]', '[Verse 2 | the same loop]',
      '[Hook | the same loop]', '[Verse 3 | the same loop]', '[Hook | the same loop]',
    ],
  },
  {
    // For a sound tagged `long` (Odd, whose takes all stopped at about 50 seconds): ten sections,
    // each stating its length. A bar count is a target at best (research/07 8.5); untested.
    id: 'long-loop', name: 'one loop, ten sections of eight bars', weight: 8, needs: 'long', lines: [
      '[Verse 1 | 8 bars, the full loop, {HOOK} up front]', '[Hook | 8 bars, the same loop]', '[Verse 2 | 8 bars, the same loop]',
      '[Hook | 8 bars, the same loop]', '[Bridge | 8 bars, the same drums, {HOOK} muted]', '[Hook | 8 bars, the same loop, {HOOK} back]',
      '[Verse 3 | 8 bars, the same loop]', '[Hook | 8 bars, the same loop]', '[Hook | 8 bars, the same loop again]', '[Outro | 8 bars, the same loop]',
    ],
  },
  {
    id: 'bass-out', name: 'the 808 leaves for the verses', lines: [
      '[Intro | {HOOK} alone]', '[Hook | full beat, {HOOK} up front]', '[Verse 1 | same drums, the 808 muted, {HOOK} quieter]',
      '[Hook | full beat, the 808 back, {HOOK} up front]', '[Verse 2 | same drums, the 808 muted, {HOOK} quieter]',
      '[Hook | full beat, the 808 back, {HOOK} up front]', '[Outro | {HOOK} alone]',
    ],
  },
  {
    id: 'drums-bridge', name: 'a bridge of drums alone', lines: [
      '[Intro | {HOOK} alone]', '[Verse 1 | full drums and 808, {HOOK} quieter]', '[Hook | full beat, {HOOK} up front]',
      '[Verse 2 | same drums, {HOOK} quieter]', '[Hook | full beat, {HOOK} up front]', '[Bridge | the drums alone, everything else muted]',
      '[Hook | full beat, {HOOK} up front]', '[Outro | {HOOK} alone]',
    ],
  },
  {
    id: 'hook-first', name: 'the hook first at full size', weight: 0.75, anthem: true, lines: [
      '[Hook | full beat from the first bar, {HOOK} up front]', '[Verse 1 | same drums, {HOOK} quieter]', '[Hook | full beat, {HOOK} up front]',
      '[Verse 2 | same drums, the 808 alone under them]', '[Hook | full beat, {HOOK} up front]', '[Bridge | {HOOK} alone]',
      '[Hook | full beat, {HOOK} up front]', '[Outro | the drums alone]',
    ],
  },
  {
    id: 'switch-half', name: 'hard cut into a slower second beat', weight: 0.5, styleNote: 'a hard cut halfway into a second slower heavier beat', lines: [
      '[Hook | full beat, {HOOK} up front]', '[Verse 1 | same drums, {HOOK} muted]', '[Hook | full beat, {HOOK} up front]',
      '[Beat Switch | hard cut to slower heavier drums, {HOOK} pitched down]', '[Verse 2 | slower heavier drums, {HOOK} muted]',
      '[Hook | slower heavier drums, {HOOK} pitched down]', '[Outro | {HOOK} pitched down and alone]',
    ],
  },
  {
    id: 'switch-key', name: 'hard cut into a second beat a minor third lower', weight: 0.5, styleNote: 'a hard cut halfway into a second beat a minor third lower', lines: [
      '[Hook | full beat, {HOOK} up front]', '[Verse 1 | same drums, {HOOK} muted]', '[Hook | full beat, {HOOK} up front]',
      '[Beat Switch | hard cut, everything a minor third lower]', '[Verse 2 | a minor third lower, same drums, {HOOK} muted]',
      '[Hook | a minor third lower, {HOOK} up front]', '[Outro | {HOOK} alone a minor third lower]',
    ],
  },
];

/**
 * Always in the Exclude Styles field: bare nouns, the genres and devices the owner named. A sound
 * adds the one nearest wrong genre of its own (`exclude` in src/data/sounds.js). Short lists work best (research/07).
 */
const EXCLUDE_BASE = ['drum fills', 'snare rolls', 'toms', 'reverse cymbal', 'risers', 'DJ scratches', 'jazz', 'funk', 'EDM', 'pop', 'country', 'guitar', 'banjo'];
/** Which vocal terms to exclude: a chopped vocal or choir hook must survive, sung and rapped lines must not. */
const EXCLUDE_VOCALS = { instrumental: ['vocals', 'singing', 'humming'], vocalHook: ['lead vocals', 'rapping', 'singing'] };

/** Title words: neutral, short, never a genre. */
const TITLE_A = ['Cold', 'Iron', 'Heavy', 'Last', 'Late', 'Black', 'Gold', 'Quiet', 'Stone', 'Ninth', 'Long', 'Hard', 'Bare', 'Slow', 'Blood', 'Burnt', 'Steel', 'Dead', 'High', 'Low'];
const TITLE_B = ['Crown', 'Verdict', 'Ledger', 'Altar', 'Receipt', 'Interstate', 'Concrete', 'Trophy', 'Curfew', 'Oath', 'Furnace', 'Marble', 'Hunger', 'Rival', 'Sentence', 'Pulpit', 'Vault', 'Warning', 'Throne', 'Proof'];

module.exports = { TREATMENTS, VOICES, EMOTIONS, TONICS, REGISTERS, STATES_REGISTER, SNARE_PITCHES, SNARE_PITCH_SHARE, KICKS, SNARES, DRUMS, FEELS, NODS, ANTHEMS, TIMINGS, TIMING_SHARE, PERCS, PERC_SHARE, STEADY, HATS, BASS, SPACES, MIXES, STRUCTURES, EXCLUDE_BASE, EXCLUDE_VOCALS, TITLE_A, TITLE_B };
