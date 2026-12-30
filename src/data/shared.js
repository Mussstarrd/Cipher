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
  { id: 'echo', text: 'slapped with a short echo that answers every hit', fits: ['noise'], avoidWith: ['answer'] },
  // The owner (2026-12-19): "a possessed soul having an exorcism performed on it ... snap
  // glitching as the soul and the demon having internal fight". Said as what happens to the sound.
  // "Possessed", "demonic" and "haunting" are voice and film-score words in every published use
  // (research/14 section 3), so the fight is written as two versions of one sound.
  { id: 'two-versions', text: 'flipping between two warped versions of itself mid-hit', fits: ['noise'] },
  { id: 'detuned-answer', text: 'a dissonant detuned copy of it answering every hit', fits: ['noise'], avoidWith: ['answer'] },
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
/** How much is in a roll: full, sparse, or bare (a short prompt of drums, bass and the hook). */
const DENSITIES = [
  { id: 'full', text: 'full' },
  { id: 'sparse', text: 'sparse, with empty space' },
  { id: 'bare', text: 'bare: drums, bass and one sound' },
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
 * grid. Written straight after the head nod on every roll that is not straight (RHYTHMS below);
 * `rhythm` says which kind of roll an entry belongs to.
 * "Off-grid" and "unquantized" are the only published words for this (research/11, one source);
 * "swing", "shuffle" and "bounce" are jazz and funk words and stay banned.
 */
const TIMINGS = [
  { id: 'unquantized', text: 'unquantized drums a little off the grid', rhythm: 'twitchy' },
  { id: 'off-grid', text: 'off-grid broken kick placement', rhythm: 'twitchy' },
  { id: 'off-kilter', text: 'off-kilter drum programming', rhythm: 'twitchy' },
  { id: 'late-snare', text: 'the snare always a hair late', rhythm: 'twitchy', avoidWith: ['backbeat'] },
  { id: 'drag-snap', text: 'the snare drags late then jumps back on the beat', rhythm: 'twitchy', avoidWith: ['backbeat'] },
  { id: 'kick-early', text: 'the kick jumps in early then lands dead on the one', rhythm: 'twitchy' },
  { id: 'lean-catch', text: 'the drum loop leans late then catches up every bar', rhythm: 'twitchy' },
  { id: 'twitch-kick', text: 'a twitchy double kick that stumbles into the beat', rhythm: 'twitchy' },
  { id: 'third-early', text: 'every third drum hit lands a little early', rhythm: 'waltz' },
  { id: 'three-count', text: 'a limping three-count cadence over the four-beat bar', rhythm: 'waltz' },
  { id: 'three-against', text: 'the kick circles in threes against a four-beat snare', rhythm: 'waltz' },
];

/**
 * How the drums move: one of three on every roll (version 4), asked for or rolled. The owner's
 * words are "twitchy", "off beat but on beat" and "a third-beat or waltz cadence"; until now those
 * came up by chance in the timing pool and only the Twitch pad said one every time.
 *   straight  plain drums: one hit per drum, on the grid, no timing phrase, no odd percussion
 *   twitchy   busy drums and one timing phrase that leaves the grid and comes back
 *   waltz     busy drums and a count of three against the four (the timing, and the percussion
 *             and rhythmic idea lean the same way)
 * `cue` is what a Lyrics tag calls the drums when the roll has sections ("off-kilter" is the
 * one off-grid word that keeps hip hop company on every count: research/14 section 3; "waltz"
 * and "6/8" bring carnival, folk and gospel, so the count of three is said plainly). A sound can lean or switch one
 * off with `bias.rhythm` (Twitch is never straight).
 */
const RHYTHMS = [
  { id: 'straight', text: 'straight: plain drums on the grid', weight: 0.15, cue: 'steady drums' },
  { id: 'twitchy', text: 'twitchy: drums that leave the grid and come back', weight: 0.6, cue: 'off-kilter drums' },
  { id: 'waltz', text: 'waltz: a count of three against the four', weight: 0.25, cue: 'three-count drums' },
];
/** What a waltz roll leans toward in the shared pools. */
const WALTZ_BIAS = { perc: { threes: 5 }, feel: { 'threes-over-four': 5 } };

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
  // The Slab pad's own (the owner, 2026-12-20: "those deep sub hits", "that country third beat").
  // "Deep sub" is hip hop in 111 of 161 published prompts; "sub hits" in 8 of 16, thin. The
  // bigger hit on the three is our reading of the third beat and has no count behind it.
  { id: 'sub-hits', text: 'deep sub hits with dead air between them', needs: 'slab' },
  { id: 'sub-one-three', text: 'a deep sub hit on the one and a bigger one on the three', needs: 'slab' },
];

/**
 * Density. A sparse roll leaves out the hats and the signature and says its space out loud. On the
 * hit records space is made by leaving hits out, never by turning them down.
 */
const SPACES = {
  sparse: [
    { id: 'empty', text: 'lots of empty space' },
    // Reworded 2026-12-19: a silence that is named gets a staged re-entry (research/07 5.2).
    { id: 'pockets', text: 'sparse with air around every hit' },
    { id: 'negative', text: 'minimal with negative space' },
    { id: 'three-elements', text: 'only three elements with air between them' },
    { id: 'hook-rests', text: 'the hook rests for half of every bar' },
  ],
  // A bare roll (version 4): the owner's "more minimalistic". Few things are named, so few are
  // played: drums, bass, the hook and nothing optional (src/domain/roll.js). "Minimal" and
  // "stripped back" are published words, though thinly: "stripped back" is mostly written for one
  // section, and nobody shows a result for either (research/14 section 3).
  bare: [
    { id: 'stripped', text: 'minimal and stripped back' },
    { id: 'negative', text: 'minimal with negative space' },
    { id: 'three-elements', text: 'only three elements with air between them' },
    { id: 'drums-bass-one', text: 'only drums and bass and one sound' },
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
  // The mix line of the take the Anomaly DNA is cut from (below); said on such rolls only.
  { id: 'on-top', text: 'drums on top', needs: 'dna' },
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
 * The form of a roll (version 4): how the prompt is laid out in Suno. Until now every roll had the
 * Instrumental switch off and six to eight described sections in Lyrics; the owner's complaint
 * about fills and transitions never moved with any change of wording (research/14), so the form
 * itself is now a choice, asked for or rolled, and credited by the ratings like any other pick.
 *   loop      Instrumental ON, no Lyrics. The standard instrumental recipe, the form most of the
 *             owner's Bangers were made in (2026-12-01 to 12-08), and no live voice. Suno chooses
 *             the arrangement.
 *   sections  Instrumental off, Lyrics of section tags with a cue of a few words each.
 *   switch    sections with a beat switch halfway.
 * The owner on the loop form (2026-12-25): "Without the lyrics structured into a text prompt it's
 * just giving me like 50 second tracks that are split into four different four bar loops and it
 * pretty much just sounds like a sample pack." Every beat logged since version 4 had asked for it
 * (the page's Changes dial was left on One loop). So a loop is now one roll in four, not one in two.
 * The form is rolled from its own random stream (src/domain/roll.js), so one seed gives the same
 * Styles in the loop and the sections form: a pair that differs in one thing.
 */
const FORMS = [
  { id: 'loop', text: 'one loop: Instrumental on and no Lyrics', weight: 0.25 },
  { id: 'sections', text: 'sections: Lyrics tags with short cues', weight: 0.65 },
  { id: 'switch', text: 'sections with a beat switch halfway', weight: 0.1 },
];

/**
 * Lyrics-field structures, for a roll whose form has sections. `name` is for people; `lines` are
 * bracket tags; {HOOK} is the hook sound's short name and {BEAT} is how the roll's drums move
 * ("minimal off-kilter unquantized drums"), so the structure itself says minimal, twitchy or
 * three-count when the roll is (the owner, 2026-12-19: "we need to be able to verbally or
 * lyrically structure these"). `styleNote` is an extra Style decision for a beat switch.
 *
 * A cue is a few words with no comma (research/14 section 2): Suno's own examples of a production
 * cue are one to four words, long bracket text is what gets sung or turned to noise, and v6.1
 * acts on a bracket "in a specific moment". The cues of version 3 ran 6 to 14 words and named a
 * mute or a return in nearly every tag. A tag still never names a build, a riser or a fill, and
 * there is no Build or Pre-Chorus tag. An anthem roll takes a structure marked `anthem`: one that
 * opens on the hook.
 */
const STRUCTURES = [
  {
    id: 'one-loop', name: 'the same beat in every section', weight: 2, lines: [
      '[Verse 1 | {BEAT}]', '[Hook | {BEAT}]', '[Verse 2 | {BEAT}]', '[Hook | {BEAT}]', '[Verse 3 | {BEAT}]', '[Hook | {BEAT}]',
    ],
  },
  {
    id: 'hook-verse', name: 'hook, verse, hook', anthem: true, lines: [
      '[Hook | {HOOK} up front]', '[Verse 1 | {BEAT}]', '[Hook | {HOOK} up front]', '[Verse 2 | {BEAT}]', '[Hook | {HOOK} up front]', '[Outro | {HOOK} alone]',
    ],
  },
  {
    id: 'verse-hook', name: 'verse first, then the hook', weight: 0.5, lines: [
      '[Verse 1 | {BEAT}]', '[Hook | {HOOK} up front]', '[Verse 2 | {BEAT}]', '[Hook | {HOOK} up front]', '[Bridge | 808 and drums alone]', '[Hook | {HOOK} up front]',
    ],
  },
  {
    // For a sound tagged `long` (Odd, whose takes all stopped at about 50 seconds): ten sections,
    // each stating its length. A bar count is a target at best (research/07 8.5); untested.
    id: 'long-loop', name: 'one beat, ten sections of eight bars', weight: 4, needs: 'long', lines: [
      '[Verse 1 | 8 bars {BEAT}]', '[Hook | 8 bars]', '[Verse 2 | 8 bars]', '[Hook | 8 bars]', '[Bridge | 8 bars]', '[Hook | 8 bars]',
      '[Verse 3 | 8 bars]', '[Hook | 8 bars]', '[Hook | 8 bars]', '[Outro | 8 bars]',
    ],
  },
  {
    // A song written out the way published wordless takes that ran long were typed (research/16):
    // a section tag on a line of its own and two short bracket lines under it that say what is
    // playing, about twenty lines in all. The owner's order (2026-12-30): a lead-up, a full hook, a
    // looping verse, the hook, a looping verse, the hook. `song: true` makes it the only structure
    // a roll that can take it is given; so far that is a roll with the Anomaly DNA.
    id: 'full-song', name: 'a full song written out line by line', song: true, needs: 'dna', lines: [
      '[Intro]\n[{HOOK} alone]',
      '[Hook]\n[{HOOK} up front]\n[full beat]',
      '[Verse 1]\n[{BEAT}]\n[one unchanged drum loop]',
      '[Hook]\n[{HOOK} up front]\n[full beat]',
      '[Verse 2]\n[{BEAT}]\n[one unchanged drum loop]',
      '[Hook]\n[{HOOK} up front]\n[full beat]',
      '[Outro]\n[{HOOK} alone]',
    ],
  },
  {
    id: 'bass-out', name: 'the 808 leaves for the verses', lines: [
      '[Intro | {HOOK} alone]', '[Hook | full beat]', '[Verse 1 | 808 out]', '[Hook | full beat]', '[Verse 2 | 808 out]', '[Hook | full beat]', '[Outro | {HOOK} alone]',
    ],
  },
  {
    id: 'drums-bridge', name: 'a bridge of drums alone', lines: [
      '[Intro | {HOOK} alone]', '[Verse 1 | {BEAT}]', '[Hook | full beat]', '[Verse 2 | {BEAT}]', '[Hook | full beat]', '[Bridge | drums alone]',
      '[Hook | full beat]', '[Outro | {HOOK} alone]',
    ],
  },
  {
    id: 'hook-first', name: 'the hook first at full size', weight: 0.75, anthem: true, lines: [
      '[Hook | full beat]', '[Verse 1 | {BEAT}]', '[Hook | full beat]', '[Verse 2 | 808 and drums alone]', '[Hook | full beat]', '[Bridge | {HOOK} alone]',
      '[Hook | full beat]', '[Outro | drums alone]',
    ],
  },
  {
    id: 'switch-half', name: 'a switch into a slower second beat', switch: true, styleNote: 'the beat switches halfway to a second slower heavier one', lines: [
      '[Hook | full beat]', '[Verse 1 | {BEAT}]', '[Hook | full beat]', '[Beat Switch | slower heavier drums]', '[Verse 2 | slower heavier drums]',
      '[Hook | {HOOK} pitched down]', '[Outro | {HOOK} alone]',
    ],
  },
  {
    id: 'switch-key', name: 'a switch into a second beat a minor third lower', switch: true, styleNote: 'the beat switches halfway to a second one a minor third lower', lines: [
      '[Hook | full beat]', '[Verse 1 | {BEAT}]', '[Hook | full beat]', '[Beat Switch | a minor third lower]', '[Verse 2 | a minor third lower]',
      '[Hook | full beat]', '[Outro | {HOOK} alone]',
    ],
  },
];

/**
 * A splice (version 4): one strand of DNA from outside hip hop, injected into the roll. The owner
 * (2026-12-19): "foundationally unique and mix DNA's even if just a little bit so that my tracks
 * would be one of a kind"; "a drake paste sing rap song that also had an injection of" a pop punk
 * band, "a glitchy offbeat" punk "drum track"; and for Odd and Twitch, "grungy gritty but sparse
 * and spotlighted ... guitar riff hits. Like sporadic duh buh randomly as hell". The records and
 * bands are in research/12; a splice names the sound, never the band (rule 1).
 *
 * A splice is the one place a rock, pop, funk, jazz or score word may be written
 * (`SPLICE_FAMILIES`: the guard skips those families for this one phrase, and no other). It is
 * one phrase and one element: a roll with a splice carries no odd percussion and no signature.
 * Guitars are written as the instrument and what it does. "Guitar stabs" is the wording that
 * stays in hip hop company in published prompts; "down-tuned", "chug", "palm-muted", "power
 * chords", "riff" and "solo" bring a rock band, live drums and screams, and "nu metal" and "rap
 * rock" sit beside DJ scratches three to five times as often as the average (research/14
 * section 3). So the stabs say none of those. On about a quarter of rolls, half on
 * Odd and Twitch; `vocal: true` goes with the page's switch for voices.
 */
const SPLICE_SHARE = 0.25;
const SPLICE_FAMILIES = ['rock', 'pop', 'funk', 'jazz', 'score'];
const SPLICES = [
  // The owner heard the first guitar splice as "very Power Ranger" (2026-12-19): it was "distorted
  // guitar stabs" on an anthem. "Distorted guitar" sits beside rock, metal, punk or anthem words in
  // 47 of 51 hip hop style texts; "raw electric guitar stabs", "muted guitar stabs" and "sampled
  // guitar chops" are how hip hop prompts write a guitar (research/14 section 3, addendum). So: no
  // "distorted", nothing loud or slamming, and no guitar on an anthem.
  { id: 'guitar-stabs', text: 'raw electric guitar stabs that cut in at random and choke dead', weight: 1.5, avoidWith: ['anthem'] },
  { id: 'muted-stabs', text: 'muted guitar stabs with dead air after each one', avoidWith: ['anthem'] },
  { id: 'guitar-chops', text: 'crunchy sampled guitar chops that cut in and choke dead', avoidWith: ['anthem'] },
  { id: 'pop-punk-stabs', text: 'pop punk guitar stabs chopped up under the hook', weight: 0.5, avoidWith: ['anthem'] },
  { id: 'punk-kit', text: 'the drums played on a live pop punk kit', avoidWith: ['anthem'] },
  { id: 'southern-slide', text: 'a southern rock slide guitar lick answering the hook', avoidWith: ['anthem'] },
  { id: 'psych-lead', text: 'a weeping psychedelic guitar line drenched in echo far behind', avoidWith: ['anthem'] },
  { id: 'fuzz-stabs', text: 'fuzzy power pop guitar stabs on the hook', weight: 0.5, avoidWith: ['anthem'] },
  { id: 'cabaret-keys', text: 'theatrical cabaret piano stabs and pizzicato strings' },
  { id: 'luxury-strings', text: 'huge luxurious orchestral strings behind the hook' },
  // Rebel's own strands (2026-12-24; `needs: 'rebel'`): the mask over that pad's hip hop. The
  // owner's word is "grunge"; it is hip hop in 24 of 133 published texts and brings a whole band
  // with live drums and screams (research/14 section 3), which would bury the drums this pad is
  // for. So it is said as what that guitar sounds like: fuzzy, detuned, thick.
  { id: 'fuzz-line', text: 'a fuzzy detuned guitar line looping under the hook', needs: 'rebel', avoidWith: ['anthem'] },
  { id: 'fuzz-chops', text: 'thick fuzzy guitar chops that cut in and choke dead', needs: 'rebel', avoidWith: ['anthem'] },
  { id: 'pop-punk-line', text: 'a fast clean pop punk guitar line far behind the hook', needs: 'rebel', avoidWith: ['anthem'] },
  // Gone after the first takes (the owner, 2026-12-25): the wailing fuzz note and the acoustic strum
  // ("very Jazz and funky like corny funky"), and the soul shout ("why does it always have to be
  // illegible voice"). The horns no longer say "sample", a word that brings voice chops.
  { id: 'soul-horns', text: 'raw old soul horns hitting twice then stopping', needs: 'rebel' },
  // No "gospel": church feel is on the owner's never-list, and choirs are on the loved one.
  { id: 'choir-shout', text: 'a bright choir shout answering the hook', vocal: true },
];

/**
 * The Anomaly DNA (2026-12-28). One hand-written prompt the owner praised ("The last one was good
 * I liked it ... the uniqueness of the leads and the cadences ... cluttered Twitchy seizure drums
 * and snares and it's lovely", research/12), after eight that failed. The owner then asked for "a
 * big Bank so we can create a bunch of these" and whether "we could inject this DNA into like some
 * boom bap Chicago shit, or with the radio hits". That prompt, as data:
 *
 *   syncopated hip hop, 92 BPM, the snare drags late then jumps back on the beat, restless D minor
 *   key, cocky and grinning, instrumental, a typewriter clatter sample as the hook, flipping
 *   between two warped versions of itself mid-hit, a phone dial tone answering it in the gaps, two
 *   odd noises trade hits across the bar, every sound short and dry with air between, short punchy
 *   808 locked to the kick, short dry kick with its tail cut, snappy military snare with a ghost
 *   tap beside each hit, syncopated kick pattern, lots of empty space, drums on top
 *
 * A roll that carries the DNA (`recipe.dna`: every roll of the Anomaly pad, and any roll that asks
 * with `dna: true`) is that prompt with other sounds in it:
 *   - an `answer`: a second sound that does not belong in a beat, replying to the hook in the gaps
 *     (ANSWERS; `not` keeps a noise from answering itself), then the two fixed lines that followed
 *     it (`trade`, `air`). A bare roll is drums, bass and one sound, so it has no answer.
 *   - the drums of that take: `bias` leans the shared pools hard toward what it said and switches
 *     off what it did not (a long or gliding bass, a hard kick, the phrases with a record of
 *     bringing fills). On another pad the DNA's bias is laid over the pad's own.
 *   - nothing that take did not say (`omit`): no head nod line, no steady-loop line, no snare
 *     tuning, no odd percussion, no signature, and a splice only when asked. Each of those was in
 *     one of the eight failures and none was in the take that worked; put one back one at a time.
 * It is sparse unless a space is asked for, and it is never an anthem.
 */
const off = (pool) => Object.fromEntries(pool.map((item) => [item.id, 0]));
const ANSWERS = [
  { id: 'ans-dial-tone', text: 'a phone dial tone answering it in the gaps', weight: 2 },
  { id: 'ans-busy-signal', text: 'a phone busy signal answering it in the gaps' },
  { id: 'ans-door-buzzer', text: 'a door buzzer answering it in the gaps' },
  { id: 'ans-truck-beep', text: 'a reversing truck beep answering it in the gaps' },
  { id: 'ans-morse', text: 'morse code beeps answering it in the gaps' },
  { id: 'ans-sonar', text: 'a sonar ping answering it in the gaps' },
  { id: 'ans-game-buzzer', text: 'a game show buzzer answering it in the gaps' },
  { id: 'ans-microwave', text: 'a microwave beep answering it in the gaps' },
  { id: 'ans-smoke-alarm', text: 'a smoke alarm chirp answering it in the gaps' },
  { id: 'ans-foghorn', text: 'a foghorn answering it in the gaps', not: 'foghorn' },
  { id: 'ans-car-horn', text: 'a car horn answering it in the gaps', not: 'car-horn' },
  { id: 'ans-modem', text: 'a dial-up modem screech answering it in the gaps', not: 'modem-screech' },
  { id: 'ans-shutter', text: 'a camera shutter click answering it in the gaps', not: 'camera-shutter' },
  { id: 'ans-typewriter', text: 'a typewriter clatter answering it in the gaps', not: 'typewriter' },
  { id: 'ans-crow', text: 'a crow caw answering it in the gaps', not: 'crow-caw' },
  { id: 'ans-dog', text: 'a big dog bark answering it in the gaps', not: 'dog-bark' },
];
const DNA = {
  trade: {
    noise: { id: 'noises-trade', text: 'two odd noises trade hits across the bar' },
    other: { id: 'two-trade', text: 'the two sounds trade hits across the bar' },
  },
  air: { id: 'all-short', text: 'every sound short and dry with air between' },
  omit: ['nod', 'steady', 'snarePitch', 'perc', 'signature', 'splice'],
  bias: {
    rhythm: { straight: 0, waltz: 0.4 },
    timing: { 'drag-snap': 6, 'lean-catch': 2, 'off-grid': 0.5, 'kick-early': 0, 'twitch-kick': 0 },
    feel: { 'syncopated-kick': 6, 'kick-pairs': 0, 'stutter-step': 0, 'kick-skips': 0, 'late-808': 0 },
    kick: { ...off(KICKS), 'dry-short': 1 },
    bass: { ...off(BASS), 'punch-808': 6, 'two-note-808': 1 },
    snare: { ...off(SNARES), 'military-twitch': 6, twitch: 3 },
    mix: { ...off(MIXES), 'on-top': 6, 'dry-punch': 1, 'drums-top': 1 },
    space: { empty: 4, pockets: 0, 'three-elements': 0 },
    treatment: { 'two-versions': 4, crushed: 0.5, gated: 0.5, vocoded: 0, 'vocoder-synth': 0, 'stutter-pattern': 0, 'five-pitches': 0 },
  },
};

/**
 * The stitched hook (2026-12-25). The owner asked for "a hook already injected that is like a
 * phrase that's made up of chopped up vocal samples making each word, like somebody on an MPC just
 * stitching a hip hop sentence together like a ... Ransom note made out of magazine letters". Tried
 * by hand first (research/12): "it worked beautifully three times in a row". The Style wording
 * below is that prompt's, with two changes for what the owner heard on those takes:
 *   - "punched in one word at a time on an MPC" became "each word placed by hand on an MPC": the
 *     last word came back retriggered into a build-up ("the now button just getting tapped a
 *     hundred times").
 *   - one phrase added for "that psycho twitch exorcism flashy shit that's seizure off the beat then
 *     back on the beat". It says where the words land and names no stutter or retrigger.
 * The owner's phrase goes under every Hook tag one word to a line, every second word in
 * parentheses, which is what made a second voice take it. Such a roll is not instrumental: it has
 * no [Instrumental] line, and its Exclude bans rapping and ad-libs, not vocals.
 */
const STITCH = {
  maxWords: 12,
  style: [
    'the hook is one sentence stitched together from chopped vocal samples',
    'every word cut from a different old record',
    'a different voice and pitch on each word',
    'each word placed by hand on an MPC',
    'the words lurch off the beat then snap back on it',
  ],
  hookTag: '[Hook | chopped vocal samples, one word at a time, each word a different voice]',
  exclude: ['rapping', 'ad-libs'],
};

/**
 * Exclude Styles (version 4): at most six bare nouns. The voice terms, the two devices the owner
 * hears on nearly every take, and one or two of a sound's own (`exclude` in src/data/sounds.js).
 * Version 3 sent 17 or 18 terms on every prompt; every source says three to six, that a long list
 * thins the take out, and that it is a bias and never a ban (research/14 section 2). The genre
 * terms (jazz, funk, EDM, pop, country) are gone: the scene says the genre.
 */
const EXCLUDE_BASE = ['DJ scratches', 'drum fills'];
/** Which vocal terms to exclude: a chopped vocal or choir hook must survive, sung and rapped lines must not. */
const EXCLUDE_VOCALS = { instrumental: ['vocals', 'humming'], vocalHook: ['lead vocals', 'rapping'] };
const EXCLUDE_MAX = 6;

/** Title words: neutral, short, never a genre, and (version 4) never a dark or a church word. */
const TITLE_A = ['Gold', 'Quiet', 'Stone', 'Ninth', 'Long', 'Bare', 'Slow', 'High', 'Low', 'Late', 'Last', 'Loud', 'Wide', 'Clean', 'Tall', 'Plain', 'Half', 'Odd', 'Open', 'Still'];
const TITLE_B = ['Crown', 'Ledger', 'Receipt', 'Interstate', 'Concrete', 'Trophy', 'Oath', 'Marble', 'Rival', 'Vault', 'Throne', 'Proof', 'Signal', 'Corner', 'Harbor', 'Window', 'Ladder', 'Mirror', 'Engine', 'Meridian'];

module.exports = { ANSWERS, DNA, STITCH, TREATMENTS, VOICES, EMOTIONS, TONICS, REGISTERS, STATES_REGISTER, SNARE_PITCHES, SNARE_PITCH_SHARE, KICKS, SNARES, DRUMS, DENSITIES, FEELS, NODS, ANTHEMS, TIMINGS, RHYTHMS, WALTZ_BIAS, FORMS, SPLICES, SPLICE_SHARE, SPLICE_FAMILIES, EXCLUDE_MAX, PERCS, PERC_SHARE, STEADY, HATS, BASS, SPACES, MIXES, STRUCTURES, EXCLUDE_BASE, EXCLUDE_VOCALS, TITLE_A, TITLE_B };
