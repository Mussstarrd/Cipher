'use strict';
/**
 * The ten sounds: one pad each. A sound is a production recipe distilled from hit records
 * (research/10-hit-anatomy.md, twelve archetypes) and written in the words Suno has seen next to
 * trap and hard hip hop (research/11-suno-lexicon.md). The records and artists are named only in
 * research and docs, never in a prompt.
 *
 * Every pool entry is `{ id, text }` (see src/data/shared.js for the rules). An id means one thing:
 * where two sounds share an id they share the text, and ratings for it are pooled.
 *
 * Hooks carry more:
 *   name     the short name the Lyrics tags use for the hook sound. Never a voice noun (choir,
 *            chant, vocal, voice): on v6.1 a tag that names one gets one sung in that section
 *   kind     what the hook physically is (hit, line, sample, sped = a pitched-up sample, pad,
 *            noise = a found sound that gets mangled), so
 *            that only treatments that make sense on it are rolled
 *   vocal    a sampled voice used as an instrument (a vocal chop, a choir hit): it changes the
 *            Exclude list and the owner can switch these hooks off
 *   treated  the text already says how the sound is processed, so no treatment is rolled
 *   tags     what the hook brings with it; shared entries with a matching `avoidWith` are not
 *            rolled beside it (a military snare beside brass reads as a marching band)
 *   big      a hook large enough to carry an anthem roll (ANTHEMS in src/data/shared.js)
 *   voice    'solo' or 'group': the hook is a sampled voice whose text does not say whose, so the
 *            roll says who is singing on the record that was sampled (VOICES in src/data/shared.js)
 *
 * A hook that is a sample (kind sample or sped, or one with a `voice`) also takes an emotion of its
 * own (EMOTIONS): the owner heard every sample come back as the same voice with the same feeling.
 *
 * Tempos: the owner's baseline is 85 to 95 BPM or the same thing counted double (170 to 190 written
 * half-time). About two rolls in three land there; the rest keep the other zones of the hit records.
 * A key colour says "minor key" or "major key"; the roll writes a tonic in front of it. A sound
 * with no colours writes no key at all (Odd: a written key brought keys and bells).
 *
 * `model: 'wild'` sets a sound to Suno's wild model (src/data/suno.js); `tags` are carried by every
 * roll of the sound, for `avoidWith` and `needs` in the shared pools.
 *
 * Temper: the owner (2026-12-15) heard everything that is not soul come back "dark and angry".
 * A mood that is menacing, cold, tense or sinister carries `tags: ['grim']` and a low weight; a
 * scene, key colour, hook or sample feeling whose text is dark-worded carries `needs: 'grim'` and
 * is rolled only beside such a mood. The mood is picked first, so most rolls of Boss, Dark
 * technical, Moody 808 and Odd carry no dark word at all and say something else instead: regal,
 * cocky, hypnotic, sly, strange, weightless.
 *
 * `bias` multiplies the weight of named entries in a shared pool
 * (`{ timing: { 'drag-snap': 3 } }`; a zero switches the entry off for the sound), and that
 * includes the three levers of version 4: `bias.rhythm` (Twitch is never straight), `bias.form`
 * (Dark technical and Radio switch beats more often) and `bias.splice`. `bareShare` and
 * `spliceShare` say how often a roll of the sound is bare or carries a splice when nobody asked.
 * `edits` is a pool of the sound's own: how the hook sound is twisted, one on every roll.
 * `crowded: true` (Twitch, whose every roll has an edit and a timing) turns the snare tuning and
 * the sample feeling into extras that give way for length.
 *
 * `anthemShare` is how often a roll of the sound comes out as an anthem when nobody asked for one;
 * `percShare` overrides how often a roll carries an odd percussion sound.
 *
 * `exclude` is what a sound adds to the Exclude list, one or two bare nouns: its nearest wrong
 * genre, or the instruments it keeps coming back as.
 *
 * Watched words (kept on purpose, flagged by the lexicon research as pop-leaning; the ratings will
 * decide): "triumphant" and "major key", both only in the Triumph sound.
 */
const BASE = [85, 95];
const BASE_DOUBLE = [170, 190];

const SHARED_HOOKS = {
  synthBrassChords: { id: 'synth-brass-chords', big: true, kind: 'line', name: 'the synth brass', text: 'slow regal synth brass chords', tags: ['brass'] },
  lowChoirHits: { id: 'low-choir-hits', big: true, kind: 'hit', name: 'the low hits', text: 'deep low male choir hits', vocal: true },
  oneWordVox: { id: 'one-word-vox', kind: 'sample', name: 'the chop', text: 'a one-word vocal sample', vocal: true, voice: 'solo' },
  soulLowMids: { id: 'soul-low-mids', kind: 'sample', name: 'the soul sample', text: 'an old soul sample with thick low mids' },
  workChant: { id: 'work-chant', big: true, kind: 'sample', name: 'the old sample', text: 'an old work song chant sample', vocal: true, voice: 'group' },
  // Other records from other places (2026-12-15): the owner asked for unique, and a hook that is
  // not a choir, a piano or a bell. None of these wordings has a count in research/11.
  bollywoodStrings: { id: 'bollywood-strings', big: true, kind: 'sample', name: 'the string sample', text: 'a swooping string phrase off an old Bollywood record' },
  bollywoodVox: { id: 'bollywood-vox', kind: 'sample', name: 'the sample', text: 'an old Bollywood vocal sample', vocal: true, voice: 'solo' },
  arabicStrings: { id: 'arabic-strings', kind: 'sample', name: 'the string sample', text: 'a winding string melody off an old Arabic record' },
  reedRecord: { id: 'reed-record', kind: 'sample', name: 'the reed sample', text: 'a nasal reed pipe phrase off an old Turkish record' },
  soulStringsUp: { id: 'soul-strings-up', big: true, kind: 'sped', name: 'the string sample', text: 'a pitched-up soul string sample' },
  lowPianoRecord: { id: 'low-piano-record', kind: 'sample', name: 'the piano sample', text: 'two low piano chords sampled off an old record' },
  easternChoir: { id: 'eastern-choir', big: true, kind: 'sample', name: 'the old sample', text: 'an old Eastern European choir sample', vocal: true, voice: 'group' },
  oldStringsRecord: { id: 'old-strings-record', big: true, kind: 'sample', name: 'the string sample', text: 'a string phrase sampled off an old record' },
  operaNote: { id: 'opera-note', kind: 'sample', name: 'the long note', text: 'an old opera sample of one long held note', vocal: true, voice: 'solo', weight: 0.6 },
};

/** Moods more than one sound uses (the same id must carry the same text). */
const SHARED_MOODS = {
  cockyGrinning: { id: 'cocky-grinning', text: 'cocky and grinning' },
  hypnoticHeavy: { id: 'hypnotic-heavy', text: 'hypnotic and heavy' },
  hypnoticStrange: { id: 'hypnotic-strange', text: 'hypnotic and strange' },
  restlessSharp: { id: 'restless-sharp', text: 'restless and sharp' },
  slyPrecise: { id: 'sly-precise', text: 'sly and precise' },
  mischievousQuick: { id: 'mischievous-quick', text: 'mischievous and quick' },
  // The owner's exorcism as a mood, on the two found-sound pads. "Possessed", "demonic" and
  // "unhinged" describe a singer in published prompts; "woozy" and "dissonant" describe a sound
  // (research/14 section 3).
  unhinged: { id: 'woozy-dissonant', text: 'woozy and dissonant' },
};
const HYPNOTIC_MINOR = { id: 'minor-hypnotic', text: 'hypnotic minor key' };
const FLAT_SECOND_MINOR = { id: 'minor-flat2', text: 'minor key with a flat second' };
const GRIM = { tags: ['grim'], weight: 0.6 };

const SHARED_SIGNATURES = {
  answerLow: { id: 'answer-low', text: 'the hook answers itself an octave lower' },
  oneLoop: { id: 'one-loop', text: 'one short loop repeated until it sticks' },
  fullStop: { id: 'full-stop', text: 'one full stop of dead silence inside the hook' },
  hookWith808: { id: 'hook-808-together', text: 'the hook and the 808 hit the same blunt pattern together' },
};

/**
 * Found sounds: the hooks of the Odd pad and, without the ones a mouth makes, of the Anomaly pad.
 * Each is `kind: 'noise'`: named in a few words and mangled by a treatment, never tuned or played.
 */
const NOISES = [
  { id: 'peacock-squawk', kind: 'noise', name: 'the peacock squawk', text: 'a peacock squawk sample' },
  { id: 'crow-caw', kind: 'noise', name: 'the crow caw', text: 'a crow caw sample' },
  { id: 'dog-bark', kind: 'noise', name: 'the dog bark', text: 'a big dog bark sample' },
  { id: 'horse-whinny', kind: 'noise', name: 'the horse whinny', text: 'a horse whinny sample' },
  { id: 'wolf-howl', kind: 'noise', name: 'the wolf howl', text: 'a wolf howl sample' },
  { id: 'rooster-crow', kind: 'noise', name: 'the rooster crow', text: 'a rooster crow sample' },
  { id: 'frog-croak', kind: 'noise', name: 'the frog croak', text: 'a bullfrog croak sample' },
  { id: 'monkey-screech', kind: 'noise', name: 'the monkey screech', text: 'a monkey screech sample' },
  { id: 'whale-call', kind: 'noise', name: 'the whale call', text: 'a whale call sample' },
  { id: 'goat-bleat', kind: 'noise', name: 'the goat bleat', text: 'a goat bleat sample' },
  { id: 'seagull-cry', kind: 'noise', name: 'the seagull cry', text: 'a seagull cry sample' },
  { id: 'elephant-call', kind: 'noise', name: 'the elephant call', text: 'an elephant call sample' },
  { id: 'modem-screech', kind: 'noise', name: 'the modem screech', text: 'a dial-up modem screech sample' },
  { id: 'car-horn', kind: 'noise', name: 'the car horn', text: 'a car horn sample' },
  { id: 'sneaker-squeak', kind: 'noise', name: 'the sneaker squeak', text: 'a sneaker squeak on a gym floor' },
  { id: 'hinge-squeak', kind: 'noise', name: 'the hinge squeak', text: 'a squeaking door hinge sample' },
  { id: 'camera-shutter', kind: 'noise', name: 'the shutter click', text: 'a camera shutter click sample' },
  { id: 'spray-can', kind: 'noise', name: 'the spray can', text: 'a spray can rattle sample' },
  { id: 'typewriter', kind: 'noise', name: 'the typewriter', text: 'a typewriter clatter sample' },
  { id: 'chainsaw-rev', kind: 'noise', name: 'the chainsaw', text: 'a chainsaw rev sample' },
  { id: 'pipe-hits', kind: 'noise', name: 'the pipe clang', text: 'a steel pipe clang sample' },
  { id: 'water-drips', kind: 'noise', name: 'the dripping tap', text: 'a dripping tap sample' },
  { id: 'glass-smash', kind: 'noise', name: 'the glass smash', text: 'a glass smash sample' },
  { id: 'basketball', kind: 'noise', name: 'the basketball', text: 'a basketball dribble sample' },
  { id: 'mouth-clicks', kind: 'noise', name: 'the mouth clicks', text: 'tongue clicks and mouth pops', vocal: true },
  { id: 'baby-coo', kind: 'noise', name: 'the coo', text: 'a baby coo sample', vocal: true },
  { id: 'cackle', kind: 'noise', name: 'the cackle', text: 'a cackling laugh sample', vocal: true },
  { id: 'dry-cough', kind: 'noise', name: 'the cough', text: 'a dry cough sample', vocal: true },

  // Added with the Anomaly pad (2026-12-28), for a bigger bank of leads: things that clatter or
  // knock in a rhythm of their own, like the typewriter of the take that pad is cut from.
  { id: 'sewing-machine', kind: 'noise', name: 'the sewing machine', text: 'a sewing machine sample' },
  { id: 'woodpecker', kind: 'noise', name: 'the woodpecker', text: 'a woodpecker tapping sample' },
  { id: 'film-projector', kind: 'noise', name: 'the projector', text: 'a film projector clatter sample' },
  { id: 'stapler', kind: 'noise', name: 'the stapler', text: 'a stapler punch sample' },
  { id: 'ping-pong', kind: 'noise', name: 'the ping pong', text: 'a ping pong rally sample' },
  { id: 'telegraph', kind: 'noise', name: 'the telegraph', text: 'a telegraph tapping sample' },
];

const SOUNDS = [
  {
    id: 'boss',
    name: 'Boss',
    tagline: 'Southern boss trap: big hits, booming 808, swagger',
    weight: 1,
    scenes: [
      { id: 'southern-slow', text: 'slow heavy southern trap' },
      { id: 'atl-2000s', text: 'mid-2000s Atlanta trap' },
      { id: 'southern-dark', text: 'dark southern trap', needs: 'grim' },
      { id: 'texas-hard', text: 'hard Texas trap' },
      { id: 'southern-minimal', text: 'hard minimal southern trap' },
    ],
    tempos: [
      { id: 'boss-straight', bpm: BASE, halfTime: false, weight: 2, text: 'steady and sure' },
      { id: 'boss-double', bpm: BASE_DOUBLE, halfTime: true, weight: 1.25, text: 'slow heavy knock' },
      { id: 'boss-slow-half', bpm: [124, 144], halfTime: true, weight: 0.75, text: 'slow half-time knock' },
      { id: 'boss-up-half', bpm: [146, 158], halfTime: true, weight: 0.75, text: 'heavy half-time knock' },
    ],
    colours: [
      { id: 'minor-dark', text: 'dark minor key', needs: 'grim' },
      { id: 'minor-proud', text: 'proud minor key' },
      { id: 'minor-regal', text: 'regal minor key' },
      HYPNOTIC_MINOR,
      { id: 'major-regal', text: 'regal major key', weight: 0.4 },
    ],
    moods: [
      { id: 'menacing-confident', text: 'menacing and confident', ...GRIM },
      { id: 'unbothered', text: 'confident and unbothered' },
      { id: 'raw-proud', text: 'raw and proud' },
      { id: 'gritty-victorious', text: 'gritty and victorious' },
      SHARED_MOODS.cockyGrinning,
      { id: 'smug-expensive', text: 'smug and expensive' },
      { id: 'stately-sure', text: 'stately and sure of itself' },
      SHARED_MOODS.hypnoticHeavy,
    ],
    hooks: [
      SHARED_HOOKS.synthBrassChords,
      { id: 'synth-brass-stabs', big: true, kind: 'hit', name: 'the brass stabs', text: 'low synth brass stabs', tags: ['brass'] },
      { id: 'orch-hit', big: true, kind: 'hit', name: 'the orchestral hit', text: 'one huge orchestral hit' },
      { id: 'string-hits', big: true, kind: 'hit', name: 'the string hits', text: 'orchestral string hits' },
      SHARED_HOOKS.lowChoirHits,
      SHARED_HOOKS.oneWordVox,
      { id: 'shout-hit', big: true, kind: 'hit', name: 'the hit', text: 'a two-word shout sample hit like a drum', vocal: true },
      { id: 'eerie-low-piano', kind: 'line', name: 'the piano loop', text: 'an eerie low piano loop of three notes', needs: 'grim' },
      { id: 'organ-climb', kind: 'line', name: 'the organ line', text: 'an eerie minor organ line climbing five notes', needs: 'grim' },
      { id: 'dark-bells', kind: 'line', name: 'the bell melody', text: 'a dark bell melody of four notes', needs: 'grim' },
      SHARED_HOOKS.soulLowMids,
      SHARED_HOOKS.workChant,
      SHARED_HOOKS.bollywoodStrings,
      SHARED_HOOKS.arabicStrings,
    ],
    signatures: [
      { id: 'slow-over-fast', text: 'a slow melody of long notes over fast even hats' },
      SHARED_SIGNATURES.answerLow,
      { id: 'hit-then-air', text: 'a huge hit followed by empty air' },
      { id: 'hook-808-turns', text: 'the hook and the 808 take turns' },
      SHARED_SIGNATURES.oneLoop,
      SHARED_SIGNATURES.fullStop,
    ],
    anthemShare: 0.2,
    exclude: ['brass band'],
    sliders: { weirdness: 45, styleInfluence: 75 },
  },
  {
    id: 'triumph',
    name: 'Triumph',
    tagline: 'Soul-chop triumph: pitched-up soul over hard drums, victory with grit',
    weight: 1,
    scenes: [
      { id: 'sample-hard', text: 'hard sample-based hip hop' },
      { id: 'chipmunk-soul', text: 'mid-2000s chipmunk soul hip hop' },
      { id: 'southern-sample', text: 'southern sample trap' },
      { id: 'hardcore-raw', text: 'raw hardcore hip hop' },
      { id: 'street-gritty', text: 'gritty street hip hop' },
    ],
    tempos: [
      { id: 'triumph-straight', bpm: BASE, halfTime: false, weight: 2, text: 'steady and heavy' },
      { id: 'triumph-double', bpm: BASE_DOUBLE, halfTime: true, weight: 1.25, text: 'slow proud knock' },
      { id: 'triumph-half', bpm: [126, 150], halfTime: true, weight: 1.5, text: 'slow half-time knock' },
    ],
    colours: [
      { id: 'minor-bittersweet', text: 'bittersweet minor key' },
      { id: 'minor-proud', text: 'proud minor key' },
      { id: 'major-hardwon', text: 'hard-won major key', weight: 0.5 },
    ],
    moods: [
      { id: 'gritty-triumphant', text: 'gritty and triumphant' },
      { id: 'hungry-proud', text: 'hungry and proud' },
      { id: 'raw-victorious', text: 'raw and victorious' },
      { id: 'hardwon-proud', text: 'hard-won and proud' },
    ],
    hooks: [
      { id: 'soul-vox-up', big: true, kind: 'sped', name: 'the soul chop', text: 'a pitched-up soul vocal sample', vocal: true, voice: 'solo' },
      SHARED_HOOKS.soulStringsUp,
      { id: 'soul-strings-keys', big: true, kind: 'sample', name: 'the soul sample', text: 'a 1970s soul sample of strings and keys' },
      { id: 'soul-choir', big: true, kind: 'sample', name: 'the soul chop', text: 'a soul choir sample', vocal: true, voice: 'group' },
      { id: 'soul-piano', kind: 'sample', name: 'the piano chop', text: 'a soul piano sample' },
      { id: 'soul-last-bar', kind: 'sample', name: 'the soul loop', text: 'the last bar of an old soul song looped so it hangs' },
      SHARED_HOOKS.lowChoirHits,
      SHARED_HOOKS.soulLowMids,
      { id: 'soul-60s-strings', kind: 'sample', name: 'the string sample', text: 'a 1960s soul sample of weeping strings' },
      SHARED_HOOKS.lowPianoRecord,
      SHARED_HOOKS.workChant,
      SHARED_HOOKS.operaNote,
      { id: 'string-climb', big: true, kind: 'line', name: 'the string line', text: 'a climbing string melody of four notes' },
      SHARED_HOOKS.synthBrassChords,
    ],
    signatures: [
      { id: 'drums-cut-sample', text: 'the drums cut the sample down each time they hit' },
      { id: 'drums-alone', text: 'the loop goes silent and the drums carry alone' },
      { id: 'climb-hold', text: 'a melody that climbs and holds' },
      SHARED_SIGNATURES.answerLow,
      SHARED_SIGNATURES.oneLoop,
    ],
    anthemShare: 0.2,
    exclude: ['neo-soul'],
    sliders: { weirdness: 45, styleInfluence: 75 },
  },
  {
    id: 'dark',
    name: 'Dark technical',
    tagline: 'Dark technical: strange samples, syncopated drums, a hard cut',
    weight: 1,
    scenes: [
      { id: 'dark-trap', text: 'dark trap', needs: 'grim' },
      { id: 'dark-atl', text: 'dark Atlanta trap', needs: 'grim' },
      { id: 'minimal-hard', text: 'hard minimal trap' },
      { id: 'cold-menacing', text: 'cold menacing trap', needs: 'grim' },
      { id: 'hardcore-dark', text: 'dark hardcore hip hop', needs: 'grim' },
      { id: 'hypnotic-minimal', text: 'hypnotic minimal trap' },
      { id: 'syncopated-hard', text: 'hard syncopated hip hop' },
      { id: 'strange-sample', text: 'minimal trap built on one strange sample' },
    ],
    tempos: [
      { id: 'dark-straight', bpm: BASE, halfTime: false, weight: 2, text: 'steady and precise' },
      { id: 'dark-double', bpm: BASE_DOUBLE, halfTime: true, weight: 1.25, text: 'slow patient knock' },
      { id: 'dark-half', bpm: [130, 150], halfTime: true, weight: 0.75, text: 'tight half-time knock' },
      { id: 'dark-fast-half', bpm: [152, 168], halfTime: true, weight: 0.75, text: 'slow pulse with a restless top' },
    ],
    colours: [
      { id: 'minor-dark', text: 'dark minor key', needs: 'grim' },
      FLAT_SECOND_MINOR,
      { id: 'minor-cold', text: 'cold minor key', needs: 'grim' },
      HYPNOTIC_MINOR,
      { id: 'minor-mysterious', text: 'mysterious minor key' },
    ],
    moods: [
      { id: 'tense-hungry', text: 'tense and hungry', ...GRIM },
      { id: 'cold-menacing', text: 'cold and menacing', ...GRIM },
      { id: 'ominous-coiled', text: 'ominous and coiled', ...GRIM },
      { id: 'sinister-sharp', text: 'sinister and sharp', ...GRIM },
      SHARED_MOODS.hypnoticStrange,
      SHARED_MOODS.slyPrecise,
      { id: 'mysterious-patient', text: 'mysterious and patient' },
      SHARED_MOODS.restlessSharp,
      SHARED_MOODS.cockyGrinning,
    ],
    hooks: [
      { id: 'chant', big: true, kind: 'sample', name: 'the sample', text: 'a wordless male chant sample', vocal: true },
      { id: 'old-choir', big: true, kind: 'sample', name: 'the old sample', text: 'an old choir sample', vocal: true, voice: 'group' },
      SHARED_HOOKS.easternChoir,
      SHARED_HOOKS.operaNote,
      SHARED_HOOKS.oldStringsRecord,
      { id: 'eerie-choir-hits', big: true, kind: 'hit', name: 'the low hits', text: 'low eerie choir hits', vocal: true, needs: 'grim' },
      SHARED_HOOKS.oneWordVox,
      { id: 'cold-bell', kind: 'line', name: 'the bell', text: 'a single cold bell note with a long dark tail', needs: 'grim' },
      { id: 'detuned-piano', kind: 'line', name: 'the piano figure', text: 'a detuned low piano figure of two notes' },
      { id: 'eerie-piano', kind: 'line', name: 'the piano loop', text: 'an eerie dark piano loop', needs: 'grim' },
      { id: 'low-strings', big: true, kind: 'hit', name: 'the low strings', text: 'low strings sawing one note in short strokes' },
      { id: 'string-stabs', big: true, kind: 'hit', name: 'the string stabs', text: 'staccato string stabs' },
      { id: 'soul-dark', kind: 'sample', name: 'the soul chop', text: 'a darkened soul sample', needs: 'grim' },
      { id: 'piano-stab', kind: 'hit', name: 'the piano stab', text: 'a choked low piano stab of two notes' },
      SHARED_HOOKS.bollywoodStrings,
      SHARED_HOOKS.bollywoodVox,
      SHARED_HOOKS.arabicStrings,
      SHARED_HOOKS.reedRecord,
    ],
    signatures: [
      { id: '808-own-rhythm', text: 'the 808 plays its own rhythm against the kick' },
      { id: 'one-wrong-note', text: 'one deliberately wrong note in the loop' },
      { id: 'hook-in-gaps', text: 'the hook sits in the gaps of the kick' },
      SHARED_SIGNATURES.answerLow,
      SHARED_SIGNATURES.fullStop,
    ],
    bias: { form: { switch: 2.5 } },
    anthemShare: 0.1,
    exclude: ['dubstep'],
    sliders: { weirdness: 50, styleInfluence: 75 },
  },
  {
    id: 'moody',
    name: 'Moody 808',
    tagline: 'Moody sparse 808: few sounds, long bass, quiet confidence',
    weight: 1,
    scenes: [
      { id: 'moody-minimal', text: 'moody minimal trap' },
      { id: 'late-night-cold', text: 'hazy late-night trap' },
      { id: 'dark-atmospheric', text: 'dark atmospheric trap', needs: 'grim' },
      { id: 'sparse-minimal', text: 'sparse minimal trap' },
      { id: 'late-night-hiphop', text: 'moody late-night hip hop' },
    ],
    tempos: [
      { id: 'moody-straight', bpm: BASE, halfTime: false, weight: 2, text: 'unhurried' },
      { id: 'moody-double', bpm: BASE_DOUBLE, halfTime: true, weight: 1.25, text: 'slow and heavy-lidded' },
      { id: 'moody-half', bpm: [138, 154], halfTime: true, weight: 0.75, text: 'slow and floating' },
      { id: 'moody-up-half', bpm: [156, 168], halfTime: true, weight: 0.75, text: 'a slow pulse that hovers' },
    ],
    colours: [
      { id: 'minor-dark', text: 'dark minor key', needs: 'grim' },
      { id: 'minor-cold', text: 'cold minor key', needs: 'grim' },
      { id: 'minor-unresolved', text: 'minor key that hangs unresolved' },
      HYPNOTIC_MINOR,
      { id: 'minor-hazy', text: 'hazy minor key' },
    ],
    moods: [
      { id: 'cold-confident', text: 'cold and confident', ...GRIM },
      { id: 'brooding-sure', text: 'brooding and sure of itself', ...GRIM },
      { id: 'quiet-menace', text: 'quiet menace', ...GRIM },
      { id: 'wounded-proud', text: 'wounded but proud' },
      { id: 'weightless-cool', text: 'weightless and cool' },
      { id: 'woozy-far', text: 'woozy and far away' },
      { id: 'calm-sure', text: 'calm and sure of itself' },
      { id: 'sly-unhurried', text: 'sly and unhurried' },
      SHARED_MOODS.hypnoticHeavy,
    ],
    hooks: [
      { id: 'muffled-piano', kind: 'line', name: 'the piano loop', text: 'a muffled piano loop heard from the next room', treated: true },
      { id: 'piano-note', kind: 'hit', name: 'the piano note', text: 'one low piano note with a long tail' },
      { id: 'dark-pad', kind: 'pad', name: 'the pad', text: 'a muffled synth pad holding two chords', treated: true },
      { id: 'choir-wall', kind: 'pad', name: 'the pad', text: 'a pitched-down choir pad heard through a wall', vocal: true, treated: true, voice: 'group' },
      { id: 'vox-smear', kind: 'pad', name: 'the pad', text: 'a pitched-down vocal sample smeared into a pad', vocal: true, treated: true, voice: 'solo' },
      { id: 'lonely-bell', kind: 'line', name: 'the bell', text: 'a lonely bell melody of few notes' },
      { id: 'buzz-synth', kind: 'line', name: 'the synth line', text: 'a thin buzzing synth line stepping down three notes' },
      { id: 'soul-murmur', kind: 'pad', name: 'the soul sample', text: 'an old soul sample filtered down to a murmur', treated: true },
      { id: 'far-strings', kind: 'pad', name: 'the string sample', text: 'an old string record slowed until it floats', treated: true },
    ],
    signatures: [
      { id: 'hook-far', text: 'the hook far away and the drums close' },
      { id: '808-leads', text: 'the 808 says more than the melody' },
      { id: 'bass-leaves', text: 'the bass leaves and the kick carries alone' },
      SHARED_SIGNATURES.oneLoop,
    ],
    sparseBias: 0.7,
    exclude: ['lo-fi', 'guitar'],
    sliders: { weirdness: 45, styleInfluence: 75 },
  },
  {
    // The owner (2026-12-13): "experimental funky noises mixed together that just create magic".
    // The first Odd pad came back "close but still far": seven takes in ten leaned on keys and
    // bells, nearly all had transition fillers, and the owner asked for "random shit like a
    // peacock squawking reverbed and vocoded" (research/12). So:
    //   - a hook is a found sound (`kind: 'noise'`): an animal, an object or a body noise, named
    //     as a sample. No hook text says melody, tuned or notes: those words are what brought the
    //     keys and bells. The mangling (vocoder, reverb, gating, a stuttering pattern) comes from
    //     the treatments that fit a noise.
    //   - no key is written (`colours` is empty) and `piano` and `bells` go in Exclude.
    //   - no wording about stopping and starting, which invites a staged re-entry, and the
    //     one-loop structure is rolled about half the time.
    // A second noise answers the hook on nearly every roll (percShare 1). The genre words "funk",
    // "glitch", "electronic", "crunk", "club" and "arp" stay banned: the oddness is in what the
    // sounds are and what is done to them.
    id: 'odd',
    name: 'Odd',
    tagline: 'Odd noises: a mangled found sound for a hook over hard drums',
    weight: 1,
    scenes: [
      { id: 'odd-noises', text: 'minimal hip hop built from odd noises' },
      { id: 'odd-experimental', text: 'hard experimental hip hop' },
      { id: 'odd-percussive', text: 'percussive hip hop where every sound is a drum' },
      { id: 'odd-collage', text: 'hard hip hop built from found sounds' },
      { id: 'odd-one-sample', text: 'left-field hip hop built on one strange sample' },
    ],
    tempos: [
      { id: 'odd-straight', bpm: BASE, halfTime: false, weight: 2, text: 'tight and dry' },
      { id: 'odd-double', bpm: BASE_DOUBLE, halfTime: true, weight: 1.25, text: 'slow lurching knock' },
      { id: 'odd-quick', bpm: [96, 104], halfTime: false, weight: 1.25, text: 'quick and jumpy' },
    ],
    colours: [],
    moods: [
      { id: 'strange-confident', text: 'strange and confident' },
      { id: 'sly-menacing', text: 'sly and menacing', ...GRIM },
      { id: 'cocky-cold', text: 'cocky and cold', ...GRIM },
      SHARED_MOODS.restlessSharp,
      { id: 'wild-loud', text: 'wild and loud' },
      SHARED_MOODS.mischievousQuick,
      SHARED_MOODS.cockyGrinning,
      SHARED_MOODS.hypnoticStrange,
      SHARED_MOODS.unhinged,
    ],
    hooks: NOISES,
    signatures: [
      { id: 'noises-trade', text: 'two odd noises trade hits across the bar' },
      { id: 'all-short', text: 'every sound short and dry with air between' },
      { id: 'hook-as-perc', text: 'the hook noise doubles as percussion' },
      { id: 'noise-is-lead', text: 'the mangled noise is the only lead sound' },
      SHARED_SIGNATURES.hookWith808,
      SHARED_SIGNATURES.oneLoop,
    ],
    model: 'wild',
    // The owner (2026-12-16): every Odd take stops at about 50 seconds. About half its rolls now
    // take a ten-section form that states eight bars a section (`long` in STRUCTURES).
    tags: ['long', 'bass-lead'],
    sparseBias: 0.5,
    percShare: 1,
    // More minimal (the owner, 2026-12-19): a third of rolls are bare. Half carry a splice, and
    // on this pad that is nearly always the guitar hits the owner asked for; never the piano.
    bareShare: 0.3,
    spliceShare: 0.5,
    bias: { splice: { 'guitar-stabs': 5, 'muted-stabs': 4, 'guitar-chops': 4, 'cabaret-keys': 0, 'luxury-strings': 0.5 } },
    exclude: ['piano', 'bells'],
    sliders: { weirdness: 65, styleInfluence: 75 },
  },
  {
    // The bank (2026-12-28). Eight hand-written prompts for one track failed and the ninth was
    // praised: "The last one was good I liked it ... we should make like a big Bank so we can
    // create a bunch of these" (research/12). This pad is that prompt with the two noises changed
    // on every roll: DNA in src/data/shared.js holds it, says what a DNA roll leaves out, and
    // leans the drums. Everything here that is not a lead or an answer stays close to that take:
    // its scene, its tempo zone (no tempo phrase: it had none), a minor key, its mood most often,
    // one loop with the Instrumental switch on, the regular model, Weirdness 60, and its Exclude.
    // Change one thing at a time from here, and only on the owner's word.
    id: 'anomaly',
    name: 'Anomaly',
    tagline: 'Anomaly: two noises that do not belong in a beat trade hits over dry twitching drums',
    weight: 1,
    scenes: [
      { id: 'anomaly-syncopated', text: 'syncopated hip hop' },
    ],
    tempos: [
      { id: 'anomaly-straight', bpm: BASE, halfTime: false },
    ],
    colours: [
      { id: 'minor-restless', text: 'restless minor key', weight: 3 },
      HYPNOTIC_MINOR,
      { id: 'minor-mysterious', text: 'mysterious minor key' },
    ],
    moods: [
      { ...SHARED_MOODS.cockyGrinning, weight: 3 },
      SHARED_MOODS.slyPrecise,
      SHARED_MOODS.restlessSharp,
      SHARED_MOODS.hypnoticStrange,
      { id: 'strange-confident', text: 'strange and confident' },
    ],
    hooks: NOISES.filter((h) => !h.vocal),
    // Never rolled while every roll carries the DNA, which has two lines of its own in this place.
    signatures: [
      { id: 'hook-as-perc', text: 'the hook noise doubles as percussion' },
      { id: 'noise-is-lead', text: 'the mangled noise is the only lead sound' },
      SHARED_SIGNATURES.oneLoop,
    ],
    dnaShare: 1,
    // The praised take said nothing about where its hook sat in pitch.
    omit: ['register'],
    sparseBias: 1,
    bareShare: 0,
    spliceShare: 0,
    // A full song unless one loop is asked for (the owner, 2026-12-30: "an entire song and not a
    // 40 second compilation of four, four bar riffs"). The praised take itself was one loop with the
    // Instrumental switch on, and `changes: 'loop'` still gives exactly that.
    // Asked for a splice, it never takes the piano or the strings: keys are what a found-sound pad is not.
    bias: { form: { loop: 0, switch: 0 }, splice: { 'cabaret-keys': 0, 'luxury-strings': 0 } },
    exclude: ['piano', 'bells', 'cowbell'],
    excludeVoices: ['vocals'],
    sliders: { weirdness: 60, styleInfluence: 75 },
  },
  {
    // The owner (2026-12-14): radio bangers "that can be sweet on ladies, rap with a little singy
    // thuggin, but also have that glitchy technical shit", a beat a lyricist can catch and ride:
    // the hazy late-2000s melodic record and the hard-edit, beat-switch record in one. Still an
    // instrumental: the owner is the voice. Written from what those records are made of (filtered
    // "underwater" pads and samples, an R&B voice as an instrument, 808s, hard edits and
    // switches); most of its wording has no count in research/11, so the ratings decide.
    //   - `sweet`: grieving sample feelings and military snares stay out, and three feelings of
    //     its own come in. Low, sad and slow together was "funeral music" (research/12).
    //   - "glitch" is an EDM word in Suno prompts; the stutters, skips and hard edits are said as
    //     what happens to the sound. Beat switches are rolled twice as often as elsewhere.
    id: 'radio',
    name: 'Radio',
    tagline: 'Radio: sweet late-night melody with stutters, skips and hard edits',
    weight: 1,
    tags: ['sweet'],
    scenes: [
      { id: 'radio-rnb-trap', text: 'moody R&B trap' },
      { id: 'radio-melodic', text: 'late-night melodic trap' },
      { id: 'radio-2000s', text: 'late 2000s atmospheric hip hop' },
      { id: 'radio-toronto', text: 'moody Toronto R&B hip hop' },
      { id: 'radio-melodic-hiphop', text: 'melodic late-night hip hop' },
    ],
    tempos: [
      { id: 'radio-straight', bpm: BASE, halfTime: false, weight: 2, text: 'steady and easy' },
      { id: 'radio-double', bpm: BASE_DOUBLE, halfTime: true, weight: 1.25, text: 'slow and close' },
      { id: 'radio-slow-half', bpm: [140, 160], halfTime: true, weight: 1.25, text: 'slow late-night crawl' },
    ],
    colours: [
      { id: 'minor-bittersweet', text: 'bittersweet minor key' },
      { id: 'minor-yearning', text: 'yearning minor key' },
      { id: 'minor-unresolved', text: 'minor key that hangs unresolved' },
      { id: 'major-bittersweet', text: 'bittersweet major key', weight: 0.5 },
    ],
    moods: [
      { id: 'tender-confident', text: 'tender and confident' },
      { id: 'flirting-cool', text: 'flirtatious and cool' },
      { id: 'heartbroken-proud', text: 'heartbroken but proud' },
      { id: 'rich-lonely', text: 'rich and lonely' },
      { id: 'wanting', text: 'late-night and wanting' },
    ],
    hooks: [
      { id: 'rnb-vox-down', kind: 'sample', name: 'the R&B sample', text: 'a pitched-down R&B vocal sample', vocal: true, voice: 'solo' },
      { id: 'rnb-vox-up', kind: 'sped', name: 'the chop', text: 'a pitched-up R&B vocal chop', vocal: true, voice: 'solo' },
      { id: 'slow-jam', kind: 'sample', name: 'the slow jam sample', text: 'an old slow jam sample filtered until it sounds underwater', treated: true },
      { id: 'underwater-pad', kind: 'pad', name: 'the pad', text: 'a hazy underwater synth pad holding four slow chords', treated: true },
      { id: 'filtered-keys', kind: 'line', name: 'the keys', text: 'soft filtered keys playing a sad four-chord loop', treated: true },
      { id: 'lonely-piano', kind: 'line', name: 'the piano', text: 'a lonely piano figure of four notes' },
      { id: 'glassy-bells', kind: 'line', name: 'the bell line', text: 'a soft glassy bell melody of five notes' },
      { id: 'harp-record', kind: 'sample', name: 'the harp sample', text: 'a harp phrase sampled off an old record' },
      { id: 'crying-synth', kind: 'line', name: 'the synth lead', text: 'a thin crying synth lead bending between notes', weight: 0.7 },
      { id: 'voice-pad', kind: 'pad', name: 'the pad', text: "a woman's high wordless voice stretched into a soft pad", vocal: true, treated: true },
      SHARED_HOOKS.oneWordVox,
    ],
    signatures: [
      { id: 'stuck-skip', text: 'the hook skips and repeats a split second at a time' },
      { id: 'stutter-hook', text: 'the hook stutters on its first syllable' },
      { id: 'muffled-crisp', text: 'muffled underwater drums with one crisp snare on top' },
      { id: 'hook-808-turns', text: 'the hook and the 808 take turns' },
    ],
    sparseBias: 0.3,
    bias: { form: { switch: 2 } },
    exclude: ['ballad', 'ambient'],
    sliders: { weirdness: 40, styleInfluence: 75 },
  },
  {
    // The owner (2026-12-18): "a twitchy, offbeat but on beat again, syncopated anomaly rendition"
    // of one record (named in research/12). The first two passes built the pad on a chopped old
    // record. The owner on those takes: kick runs on the fourth beat of every fourth bar, and
    // "tons of vocal samples", and then what the pad should be instead (2026-12-19): no samples at
    // all, "phonk experimental syncopated ... unique sparse rusty pipes and dripping water in a
    // sewer twisted and morphed into a hypnotic beat". So the pad is rebuilt the way Odd is built,
    // the one pad the owner has called dope:
    //   - the hook is a found sound (`kind: 'noise'`), named in a few
    //     words. The words "sample", "chopped" and "record" are nowhere on the pad: published
    //     prompts write them next to voices (research/11), and they are the likeliest source of the
    //     voice samples the owner heard.
    //   - every roll carries an edit: how that sound is twisted (morphed into a hypnotic loop,
    //     skipping like a stuck disc). It is done to the hook, never to
    //     the drums, and has no bar count in it, so it does not read as a drum fill.
    //   - no key is written and "trap" is not said (both brought keys and bells to Odd).
    //   - most rolls are sparse.
    // Then (2026-12-19): "It's all super high-pitched it just sounds like somebody plucking the
    // highest pitch piano chord wire ever or guitar wire ... needs to be less dark more artistic
    // and unique". A metal clang or squeal, pitched up and replayed as a pattern, is a plucked
    // wire. So the palette is water and hollow things that boom, the hook is never
    // pitched up, no edit replays it at several pitches, the metallic percussion hit is off, and
    // `piano` and `bells` are the pad's Exclude as on Odd. For the dark: "phonk", "sewer",
    // "industrial" and the heavy, nasty and gritty moods are gone, and the distorted 808 and the
    // gritty mix are rolled less.
    // Kept from before: busy drums, a timing phrase on every roll leaning to the ones that leave
    // the beat and come back, and every phrase that bunches kicks up into the beat switched off
    // (bias 0). No dark mood. All of it unproven.
    id: 'twitch',
    name: 'Twitch',
    tagline: 'Twitch: dripping water and hollow pipes twisted into a low hypnotic beat that drags and snaps back',
    weight: 1,
    crowded: true,
    sparseBias: 0.65,
    // More minimal (the owner, 2026-12-19): a third of rolls are bare, and half carry a splice:
    // the guitar hits, or a punk kit under it ("a glitchy offbeat" punk "drum track").
    bareShare: 0.3,
    spliceShare: 0.5,
    tags: ['bass-lead'],
    bias: {
      rhythm: { straight: 0, twitchy: 2.5 },
      splice: { 'guitar-stabs': 5, 'muted-stabs': 5, 'guitar-chops': 0, 'punk-kit': 2, 'pop-punk-stabs': 0, 'southern-slide': 0, 'psych-lead': 0, 'fuzz-stabs': 0, 'cabaret-keys': 0, 'luxury-strings': 0, 'choir-shout': 0 },
      timing: { 'drag-snap': 3, 'lean-catch': 3, 'third-early': 2, 'kick-early': 0, 'twitch-kick': 0 },
      snare: { twitch: 2, 'military-twitch': 1.5, 'dry-clap': 1.5 },
      feel: { 'kick-skips': 0, 'stutter-step': 0, 'kick-pairs': 0, 'hook-between': 2, 'empty-strong-beat': 2, 'late-808': 1.5 },
      steady: { 'same-pattern': 3 },
      // The owner (2026-12-19): "super high-pitched", like "plucking the highest pitch piano
      // chord wire", and too dark. The hook is never pitched up, the metallic percussion hit is
      // off, and the distorted 808 and gritty mix are rolled less, not more.
      register: { 'up-octave': 0, 'high-thin': 0, natural: 0.6, 'down-octave': 2, 'low-heavy': 2 },
      bass: { 'glide-808': 0.5 },
      mix: { raw: 0.5 },
      perc: { 'late-early': 0, knock: 2 },
    },
    scenes: [
      { id: 'odd-experimental', text: 'hard experimental hip hop' },
      { id: 'syncopated-hard', text: 'hard syncopated hip hop' },
      { id: 'found-sparse', text: 'sparse hip hop built from found sounds' },
      { id: 'water-leftfield', text: 'left-field hip hop built from water sounds' },
      { id: 'odd-percussive', text: 'percussive hip hop where every sound is a drum' },
    ],
    tempos: [
      { id: 'twitch-straight', bpm: BASE, halfTime: false, weight: 2, text: 'tight and restless' },
      { id: 'twitch-double', bpm: BASE_DOUBLE, halfTime: true, weight: 1.25, text: 'slow twitching knock' },
      { id: 'twitch-half', bpm: [130, 150], halfTime: true, weight: 1.25, text: 'slipping half-time knock' },
      // The pace of one of the owner's references (about 106 BPM, research/12), now and then.
      { id: 'twitch-stride', bpm: [100, 108], halfTime: false, weight: 0.75, text: 'a cocky mid-tempo stride' },
    ],
    colours: [],
    // No heavy, nasty or gritty mood: the owner heard the pad as too dark (2026-12-19).
    moods: [
      { ...SHARED_MOODS.hypnoticStrange, weight: 2 },
      { id: 'hypnotic-restless', text: 'hypnotic and restless', weight: 2 },
      { id: 'hypnotic-sly', text: 'hypnotic and sly', weight: 2 },
      { id: 'strange-confident', text: 'strange and confident' },
      SHARED_MOODS.slyPrecise,
      SHARED_MOODS.cockyGrinning,
      SHARED_MOODS.mischievousQuick,
      SHARED_MOODS.unhinged,
      { id: 'jittery-sure', text: 'jittery and sure of itself' },
    ],
    // Found sounds, named and not described. Never "sample", never a voice, never a note or a key.
    // Water, and hollow things that boom. Nothing that clangs, rattles, squeals or hisses: pitched
    // and repeated, those came back as a high plucked wire. And no word a mouth makes (moan, groan,
    // breathe, gulp, hum): the pad has already come back with voices once.
    hooks: [
      { id: 'sewer-drip', kind: 'noise', name: 'the dripping water', text: 'water dripping in a stone tunnel', weight: 3 },
      { id: 'rusty-pipe', kind: 'noise', name: 'the pipe boom', text: 'a big rusty pipe struck so it booms', weight: 3 },
      { id: 'pipe-groan', kind: 'noise', name: 'the pipe shudder', text: 'an old water pipe shuddering' },
      { id: 'pipe-wind', kind: 'noise', name: 'the pipe wind', text: 'wind blowing through a long hollow pipe' },
      { id: 'drain-gulp', kind: 'noise', name: 'the draining water', text: 'water draining down a hollow pipe' },
      { id: 'bubbles', kind: 'noise', name: 'the bubbles', text: 'air bubbling up through water' },
      { id: 'storm-drain', kind: 'noise', name: 'the rushing water', text: 'water rushing through a storm drain' },
      { id: 'tank-boom', kind: 'noise', name: 'the tank boom', text: 'a big empty water tank struck once' },
      { id: 'barrel-hit', kind: 'noise', name: 'the barrel hit', text: 'an empty oil barrel thumped with a fist' },
      { id: 'foghorn', kind: 'noise', name: 'the foghorn', text: 'a foghorn far across the water' },
    ],
    // How the sound is twisted, in one phrase that takes the place of the shared treatment.
    // "Glitch" is a banned word (it brings EDM), so each entry says what happens instead. Nothing
    // here is tied to a bar count: "every fourth bar" stages a fill.
    edits: [
      { id: 'twisted-hypnotic', text: 'twisted and morphed into a hypnotic loop', weight: 2 },
      { id: 'reverb-hypnotic', text: 'drenched in reverb and looped until it turns hypnotic', weight: 2 },
      { id: 'gated-pulse', text: 'reverbed then gated into a slow hypnotic pulse', weight: 2 },
      { id: 'stretched-groan', text: 'stretched and warped until it drones' },
      { id: 'slowed-breathes', text: 'slowed down until it rises and falls like a tide' },
      { id: 'blunt-figure', text: 'hammered out as one blunt four-hit figure over and over' },
      // The owner (2026-12-19): "a possessed soul having an exorcism performed on it", the soul
      // and the demon fighting. These three took the place of the stuck-disc and digital-stutter
      // edits: a disc that skips is a turntable, and "stutter" sits beside fill and riser words
      // in published prompts more than any genre word does (research/14 section 2).
      // "Possessed" is a voice word in every published use, so the fight is two versions of one
      // sound; the skipping frame is the one buffer-repeat wording found outside EDM (one source).
      { id: 'two-versions', text: 'flipping between two warped versions of itself mid-hit', weight: 1.5 },
      { id: 'detuned-answer', text: 'a dissonant detuned copy of it answering every hit', weight: 1.5 },
      { id: 'skipping-frame', text: 'freezing on a single hit and repeating it like a skipping frame' },
    ],
    signatures: [
      { id: 'drums-cut-hook', text: 'the drums cut the hook down each time they hit' },
      { id: 'hook-in-gaps', text: 'the hook sits in the gaps of the kick' },
      { id: '808-own-rhythm', text: 'the 808 plays its own rhythm against the kick' },
      SHARED_SIGNATURES.hookWith808,
      SHARED_SIGNATURES.oneLoop,
    ],
    exclude: ['piano', 'bells'],
    sliders: { weirdness: 60, styleInfluence: 75 },
  },
  {
    // The owner (2026-12-20) lined up a feature with a southern rapper (named in research/12) and
    // asked for a pad for him: "he has those deep sub hits and that" mid-2000s Houston "swing.
    // That country third beat rapping". Nobody here has heard his records, so the pad is built on
    // those three phrases and nothing else:
    //   - deep sub hits: the tempo line says sub-heavy or trunk-rattling near the head of the
    //     field, and two bass entries of the pad's own (`needs: 'slab'` in src/data/shared.js)
    //     are sub hits, one of them with the bigger hit on the three.
    //   - the swing: "swing" and "swung" are jazz words (src/data/banned.js), so it is said as the
    //     timings that lean late and catch up, the 808 that lands late, and slow tempos.
    //   - the third beat: about half of rolls are the count of three against the four (the waltz
    //     lever), which is what the owner's "third-beat or waltz cadence" was built as.
    // "Houston" is hip hop in 15 of 16 published prompts and "trunk-rattling" in 20 of 20;
    // "screwed" brings slowed voices and is not said. The slow end of that sound is written
    // half-time (144 to 164), since the owner's baseline has no straight tempo under 85. The
    // Exclude names the two nearest wrong neighbours of that era. All of it unproven.
    id: 'slab',
    name: 'Slab',
    tagline: 'Slab: slow Houston-style knock, deep sub hits, a late lean and a count of three',
    weight: 1,
    tags: ['slab'],
    scenes: [
      { id: 'houston-2000s', text: 'mid-2000s Houston hip hop' },
      { id: 'houston-slow', text: 'slow trunk-rattling Houston trap' },
      { id: 'texas-slow', text: 'slow heavy Texas hip hop' },
      { id: 'southern-slow', text: 'slow heavy southern trap' },
      { id: 'texas-hard', text: 'hard Texas trap' },
    ],
    tempos: [
      { id: 'slab-straight', bpm: BASE, halfTime: false, weight: 2, text: 'slow sub-heavy knock' },
      { id: 'slab-double', bpm: BASE_DOUBLE, halfTime: true, weight: 1, text: 'deep sub-heavy knock' },
      { id: 'slab-crawl', bpm: [144, 164], halfTime: true, weight: 1.25, text: 'slow sub-heavy crawl' },
    ],
    colours: [
      { id: 'minor-proud', text: 'proud minor key' },
      { id: 'minor-regal', text: 'regal minor key' },
      HYPNOTIC_MINOR,
      { id: 'major-regal', text: 'regal major key', weight: 0.4 },
    ],
    moods: [
      SHARED_MOODS.cockyGrinning,
      { id: 'unbothered', text: 'confident and unbothered' },
      { id: 'smug-expensive', text: 'smug and expensive' },
      { id: 'raw-proud', text: 'raw and proud' },
      { id: 'stately-sure', text: 'stately and sure of itself' },
      SHARED_MOODS.hypnoticHeavy,
    ],
    hooks: [
      { id: 'staccato-strings', big: true, kind: 'line', name: 'the string loop', text: 'a short staccato string loop of four notes' },
      { id: 'slow-synth-lead', kind: 'line', name: 'the synth lead', text: 'a thin slow synth lead holding three long notes' },
      { id: 'orch-hit', big: true, kind: 'hit', name: 'the orchestral hit', text: 'one huge orchestral hit' },
      { id: 'string-hits', big: true, kind: 'hit', name: 'the string hits', text: 'orchestral string hits' },
      { id: 'synth-brass-stabs', big: true, kind: 'hit', name: 'the brass stabs', text: 'low synth brass stabs', tags: ['brass'] },
      SHARED_HOOKS.lowChoirHits,
      SHARED_HOOKS.lowPianoRecord,
      SHARED_HOOKS.soulLowMids,
      SHARED_HOOKS.oneWordVox,
      { id: 'slowed-vox', kind: 'sample', name: 'the slowed sample', text: 'a slowed pitched-down vocal sample of one phrase', vocal: true, voice: 'solo', treated: true },
    ],
    signatures: [
      { id: 'hit-then-air', text: 'a huge hit followed by empty air' },
      { id: 'hook-808-turns', text: 'the hook and the 808 take turns' },
      { id: 'sub-under-hook', text: 'a sub hit lands under every hit of the hook' },
      SHARED_SIGNATURES.oneLoop,
    ],
    sparseBias: 0.45,
    bareShare: 0.15,
    spliceShare: 0.2,
    anthemShare: 0.12,
    bias: {
      rhythm: { waltz: 2.4, straight: 0.5 },
      timing: { 'lean-catch': 4, 'late-snare': 3, 'drag-snap': 2, 'off-grid': 0.5, 'kick-early': 0, 'twitch-kick': 0 },
      feel: { 'late-808': 3, 'empty-strong-beat': 2, 'kick-pairs': 0.5, 'kick-skips': 0.5, 'stutter-step': 0 },
      bass: { 'sub-hits': 3, 'sub-one-three': 3, 'glide-808': 0.3, 'punch-808': 0.5, 'two-note-808': 0.5 },
      kick: { boom: 3, 'dry-short': 0.5 },
      snare: { military: 0.5, 'military-twitch': 0.5, 'clap-snare': 2, 'dry-clap': 2 },
      hats: { sparse: 2, quiet: 1.5, skitter: 0.3 },
      mix: { 'clean-low': 3, 'low-crisp': 2, 'dry-drums-far-hook': 0.5 },
      register: { 'high-thin': 0.3 },
      splice: { 'southern-slide': 3, 'luxury-strings': 2, 'cabaret-keys': 0, 'pop-punk-stabs': 0, 'fuzz-stabs': 0, 'punk-kit': 0.5 },
    },
    exclude: ['funk', 'crunk'],
    sliders: { weirdness: 45, styleInfluence: 75 },
  },
  {
    // The owner (2026-12-24): "a syncopated twitchy technical hip Hop undertone masked with the
    // infectious music coming up on my feed", a "seattle Rebel grunge vibe", a blend of five
    // artists and bands (named in research/12), a pop singer on the hook "sometimes", and "each
    // generation need to produce a new sound/vibe as a lead form of melody while also ensuring it
    // will instantly click with the masses". The song on the feed could not be found, so the pad
    // is built on those words:
    //   - the undertone is the hip hop: the scene is one hip hop prompts write for this lane
    //     ("emo trap" 18 of 18, "alternative trap" 16 of 16, "melodic trap" 47 of 47), the drums
    //     are never straight, and the timing and the rhythmic idea lean to the twitchy ones.
    //   - the mask is a splice, on every roll that can carry one: a fuzzy detuned or pop punk guitar
    //     strand (the word "grunge" is not written: src/data/shared.js says why), a wailing fuzz note, an acoustic strum, or an old soul shout or horn sample. A
    //     guitar is still named nowhere else, and still as stabs, chops and lines (CLAUDE.md, "A
    //     splice"). It sits where every splice sits, after the hook; if the mask comes back too
    //     faint, moving it to the head of the field is the lever to try (docs/STATE.md).
    //   - a new lead every roll: fourteen hooks that are fourteen different sounds, each a short
    //     simple figure. "Catchy" is a pop word (banned); a figure of four or five notes on one
    //     loop is how it is said.
    //   - never a beat switch and seldom bare (about one roll in fourteen): neither carries a splice.
    // The first takes (2026-12-25, research/12): "50 second tracks ... a sample pack" (every one had
    // asked for one loop: the pad now rolls sections unless a loop is asked for); guitars "very Jazz
    // and funky like corny funky" (the acoustic strum, the wailing note and the muted, slide and
    // weeping strands are gone or off, and funk is in the Exclude); "always a chipmunk voice ...
    // illegible voice but can it just be hum or whistle or a grunt" (no hook is a sample of a
    // record any more, nothing is "chopped and rearranged", and a hum, a whistle and a grunt are
    // three of the leads).
    // The sung hook is not built: the generator is instrumental (rule 2) and has no words to
    // sing. The owner was told how to add a singer by hand. All of it unproven.
    id: 'rebel',
    name: 'Rebel',
    tagline: 'Rebel: twitchy hip hop drums under a fuzzy or pop punk guitar strand, a new lead every roll',
    weight: 1,
    tags: ['rebel'],
    scenes: [
      { id: 'emo-trap', text: 'melodic emo trap' },
      { id: 'alt-trap', text: 'alternative trap' },
      { id: 'alt-hiphop', text: 'melodic alternative hip hop' },
      { id: 'melodic-trap', text: 'hard melodic trap' },
    ],
    tempos: [
      { id: 'rebel-straight', bpm: BASE, halfTime: false, weight: 2, text: 'tight and restless' },
      { id: 'rebel-double', bpm: BASE_DOUBLE, halfTime: true, weight: 1.25, text: 'urgent and tight' },
      { id: 'rebel-fast', bpm: [150, 166], halfTime: true, weight: 1.25, text: 'quick and restless' },
    ],
    colours: [
      { id: 'major-reckless', text: 'reckless major key' },
      { id: 'major-bittersweet', text: 'bittersweet major key' },
      { id: 'minor-bittersweet', text: 'bittersweet minor key' },
      { id: 'minor-restless', text: 'restless minor key' },
    ],
    moods: [
      { id: 'reckless-grinning', text: 'reckless and grinning' },
      { id: 'bratty-proud', text: 'bratty and proud' },
      { id: 'heartbroken-proud', text: 'heartbroken but proud' },
      { id: 'bittersweet-reckless', text: 'bittersweet and reckless' },
      SHARED_MOODS.restlessSharp,
      SHARED_MOODS.cockyGrinning,
    ],
    hooks: [
      { id: 'whine-synth', kind: 'line', name: 'the synth lead', text: 'a whining detuned synth lead of five notes' },
      { id: 'siren-synth', kind: 'line', name: 'the siren lead', text: 'a siren synth lead rising and falling over four notes' },
      { id: 'crying-synth', kind: 'line', name: 'the synth lead', text: 'a thin crying synth lead bending between notes', weight: 0.7 },
      { id: 'nasal-synth', kind: 'line', name: 'the lead', text: 'a nasal synth lead playing a simple four-note tune' },
      { id: 'bent-lead', kind: 'line', name: 'the lead', text: 'one synth note bent up and down into a simple tune' },
      { id: 'detuned-upright', kind: 'line', name: 'the piano', text: 'a detuned upright piano figure of three notes' },
      { id: 'organ-drone-lead', kind: 'line', name: 'the lead', text: 'a buzzing reed organ lead of three long notes', weight: 0.6 },
      { id: 'tape-strings', kind: 'line', name: 'the string line', text: 'a wobbly tape string phrase of four notes' },
      { id: 'staccato-strings', big: true, kind: 'line', name: 'the string loop', text: 'a short staccato string loop of four notes' },
      { id: 'dial-tone-lead', kind: 'line', name: 'the lead', text: 'a phone dial tone bent into a simple four-note tune' },
      { id: 'bottle-lead', kind: 'line', name: 'the lead', text: 'a blown glass bottle playing a three-note tune' },
      // The owner (2026-12-25): "can it just be hum or whistle or a grunt". "Whistle" was a banned
      // pop word until then (src/data/banned.js); the hum and the grunt are voices, so the page's
      // vocal switch turns them off and the Exclude gives up "humming" for them.
      { id: 'low-hum', kind: 'line', name: 'the tune', text: 'a low hummed tune of four notes', vocal: true, treated: true, weight: 1.5 },
      { id: 'whistle-tune', kind: 'line', name: 'the whistle', text: 'a whistled tune of five notes', treated: true, weight: 1.5 },
      { id: 'grunt-hit', kind: 'hit', name: 'the grunt', text: 'one deep grunt repeated as a short rhythmic hit', vocal: true, treated: true },
    ],
    signatures: [
      SHARED_SIGNATURES.oneLoop,
      SHARED_SIGNATURES.fullStop,
      { id: 'hook-808-turns', text: 'the hook and the 808 take turns' },
      { id: 'stutter-hook', text: 'the hook stutters on its first syllable' },
    ],
    sparseBias: 0.4,
    bareShare: 0.07,
    spliceShare: 1,
    bias: {
      rhythm: { straight: 0, waltz: 0.7 },
      form: { switch: 0, loop: 0 },
      treatment: { chopped: 0 },
      timing: { 'off-kilter': 2, unquantized: 2, 'drag-snap': 2, 'off-grid': 1.5 },
      feel: { 'syncopated-kick': 2, 'stutter-step': 2, 'kick-skips': 1.5, 'hook-between': 1.5 },
      splice: {
        'fuzz-line': 3, 'fuzz-chops': 3, 'pop-punk-line': 3, 'pop-punk-stabs': 3, 'fuzz-stabs': 2, 'soul-horns': 1.5,
        // Off after the first takes: muted stabs and a slide or weeping line are what a funk guitar plays.
        'muted-stabs': 0, 'southern-slide': 0, 'psych-lead': 0, 'punk-kit': 0, 'cabaret-keys': 0, 'luxury-strings': 0, 'choir-shout': 0,
      },
    },
    exclude: ['funk', 'metal'],
    sliders: { weirdness: 50, styleInfluence: 75 },
  },
];

module.exports = { SOUNDS };
