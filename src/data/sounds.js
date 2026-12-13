'use strict';
/**
 * The five sounds: one pad each. A sound is a production recipe distilled from hit records
 * (research/10-hit-anatomy.md, twelve archetypes) and written in the words Suno has seen next to
 * trap and hard hip hop (research/11-suno-lexicon.md). The records and artists are named only in
 * research and docs, never in a prompt.
 *
 * Every pool entry is `{ id, text }` (see src/data/shared.js for the rules). An id means one thing:
 * where two sounds share an id they share the text, and ratings for it are pooled.
 *
 * Hooks carry more:
 *   name     the short name the Lyrics tags use for the hook sound
 *   kind     what the hook physically is (hit, line, sample, sped = a pitched-up sample, pad), so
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
 * A key colour says "minor key" or "major key"; the roll writes a tonic in front of it.
 *
 * `anthemShare` is how often a roll of the sound comes out as an anthem when nobody asked for one;
 * `percShare` overrides how often a roll carries an odd percussion sound.
 *
 * `exclude` is the one bare noun a sound adds to the Exclude list: its nearest wrong genre.
 *
 * Watched words (kept on purpose, flagged by the lexicon research as pop-leaning; the ratings will
 * decide): "triumphant" and "major key", both only in the Triumph sound.
 */
const BASE = [85, 95];
const BASE_DOUBLE = [170, 190];

const SHARED_HOOKS = {
  synthBrassChords: { id: 'synth-brass-chords', big: true, kind: 'line', name: 'the synth brass', text: 'slow regal synth brass chords', tags: ['brass'] },
  lowChoirHits: { id: 'low-choir-hits', big: true, kind: 'hit', name: 'the choir hits', text: 'deep low male choir hits', vocal: true },
  oneWordVox: { id: 'one-word-vox', kind: 'sample', name: 'the vocal chop', text: 'a one-word vocal sample', vocal: true, voice: 'solo' },
  soulLowMids: { id: 'soul-low-mids', kind: 'sample', name: 'the soul sample', text: 'an old soul sample with thick low mids' },
  workChant: { id: 'work-chant', big: true, kind: 'sample', name: 'the chant', text: 'an old work song chant sample', vocal: true, voice: 'group' },
  operaNote: { id: 'opera-note', kind: 'sample', name: 'the opera sample', text: 'an old opera sample of one long held note', vocal: true, voice: 'solo', weight: 0.6 },
};

const SHARED_SIGNATURES = {
  answerLow: { id: 'answer-low', text: 'the hook answers itself an octave lower' },
  oneLoop: { id: 'one-loop', text: 'one short loop repeated until it sticks' },
  fullStop: { id: 'full-stop', text: 'one full stop of dead silence inside the hook' },
};

const SOUNDS = [
  {
    id: 'boss',
    name: 'Boss',
    tagline: 'Southern boss trap: big hits, booming 808, swagger',
    weight: 1,
    scenes: [
      { id: 'southern-slow', text: 'slow heavy southern trap' },
      { id: 'atl-2000s', text: 'mid-2000s Atlanta trap' },
      { id: 'southern-dark', text: 'dark southern trap' },
      { id: 'texas-hard', text: 'hard Texas trap' },
      { id: 'southern-minimal', text: 'hard minimal southern trap' },
    ],
    tempos: [
      { id: 'boss-straight', bpm: BASE, halfTime: false, weight: 2, text: 'steady and hard' },
      { id: 'boss-double', bpm: BASE_DOUBLE, halfTime: true, weight: 1.25, text: 'slow heavy knock' },
      { id: 'boss-slow-half', bpm: [124, 144], halfTime: true, weight: 0.75, text: 'slow half-time knock' },
      { id: 'boss-up-half', bpm: [146, 158], halfTime: true, weight: 0.75, text: 'heavy half-time knock' },
    ],
    colours: [
      { id: 'minor-dark', text: 'dark minor key' },
      { id: 'minor-proud', text: 'proud minor key' },
      { id: 'minor-regal', text: 'regal minor key' },
    ],
    moods: [
      { id: 'menacing-confident', text: 'menacing and confident' },
      { id: 'unbothered', text: 'confident and unbothered' },
      { id: 'raw-proud', text: 'raw and proud' },
      { id: 'gritty-victorious', text: 'gritty and victorious' },
    ],
    hooks: [
      SHARED_HOOKS.synthBrassChords,
      { id: 'synth-brass-stabs', big: true, kind: 'hit', name: 'the brass stabs', text: 'low synth brass stabs', tags: ['brass'] },
      { id: 'orch-hit', big: true, kind: 'hit', name: 'the orchestral hit', text: 'one huge orchestral hit' },
      { id: 'string-hits', big: true, kind: 'hit', name: 'the string hits', text: 'orchestral string hits' },
      SHARED_HOOKS.lowChoirHits,
      SHARED_HOOKS.oneWordVox,
      { id: 'shout-hit', big: true, kind: 'hit', name: 'the shout', text: 'a two-word shout sample hit like a drum', vocal: true },
      { id: 'eerie-low-piano', kind: 'line', name: 'the piano loop', text: 'an eerie low piano loop of three notes' },
      { id: 'organ-climb', kind: 'line', name: 'the organ line', text: 'an eerie minor organ line climbing five notes' },
      { id: 'dark-bells', kind: 'line', name: 'the bell melody', text: 'a dark bell melody of four notes' },
      SHARED_HOOKS.soulLowMids,
      SHARED_HOOKS.workChant,
    ],
    signatures: [
      { id: 'slow-over-fast', text: 'a slow melody of long notes over fast tense hats' },
      SHARED_SIGNATURES.answerLow,
      { id: 'hit-then-air', text: 'a huge hit followed by empty air' },
      { id: 'hook-808-turns', text: 'the hook and the 808 take turns' },
      SHARED_SIGNATURES.oneLoop,
      SHARED_SIGNATURES.fullStop,
    ],
    anthemShare: 0.2,
    exclude: ['brass band'],
    sliders: { weirdness: [40, 52], styleInfluence: [72, 82] },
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
      { id: 'soul-strings-up', big: true, kind: 'sped', name: 'the string sample', text: 'a pitched-up soul string sample' },
      { id: 'soul-strings-keys', big: true, kind: 'sample', name: 'the soul sample', text: 'a 1970s soul sample of strings and keys' },
      { id: 'soul-choir', big: true, kind: 'sample', name: 'the choir chop', text: 'a soul choir sample', vocal: true, voice: 'group' },
      { id: 'soul-piano', kind: 'sample', name: 'the piano chop', text: 'a soul piano sample' },
      { id: 'soul-last-bar', kind: 'sample', name: 'the soul loop', text: 'the last bar of an old soul song looped so it hangs' },
      SHARED_HOOKS.lowChoirHits,
      SHARED_HOOKS.soulLowMids,
      { id: 'soul-60s-strings', kind: 'sample', name: 'the string sample', text: 'a 1960s soul sample of weeping strings' },
      { id: 'low-piano-record', kind: 'sample', name: 'the piano sample', text: 'two low piano chords sampled off an old record' },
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
    sliders: { weirdness: [38, 50], styleInfluence: [72, 82] },
  },
  {
    id: 'dark',
    name: 'Dark technical',
    tagline: 'Dark technical: tense samples, syncopated drums, a hard cut',
    weight: 1,
    scenes: [
      { id: 'dark-trap', text: 'dark trap' },
      { id: 'dark-atl', text: 'dark Atlanta trap' },
      { id: 'minimal-hard', text: 'hard minimal trap' },
      { id: 'cold-menacing', text: 'cold menacing trap' },
      { id: 'hardcore-dark', text: 'dark hardcore hip hop' },
    ],
    tempos: [
      { id: 'dark-straight', bpm: BASE, halfTime: false, weight: 2, text: 'steady and tense' },
      { id: 'dark-double', bpm: BASE_DOUBLE, halfTime: true, weight: 1.25, text: 'slow tense knock' },
      { id: 'dark-half', bpm: [130, 150], halfTime: true, weight: 0.75, text: 'tense half-time knock' },
      { id: 'dark-fast-half', bpm: [152, 168], halfTime: true, weight: 0.75, text: 'slow pulse with a restless top' },
    ],
    colours: [
      { id: 'minor-dark', text: 'dark minor key' },
      { id: 'minor-flat2', text: 'minor key with a tense flat second' },
      { id: 'minor-cold', text: 'cold minor key' },
    ],
    moods: [
      { id: 'tense-hungry', text: 'tense and hungry' },
      { id: 'cold-menacing', text: 'cold and menacing' },
      { id: 'ominous-coiled', text: 'ominous and coiled' },
      { id: 'sinister-sharp', text: 'sinister and sharp' },
    ],
    hooks: [
      { id: 'chant', big: true, kind: 'sample', name: 'the chant', text: 'a wordless male chant sample', vocal: true },
      { id: 'old-choir', big: true, kind: 'sample', name: 'the choir sample', text: 'an old choir sample', vocal: true, voice: 'group' },
      { id: 'eastern-choir', big: true, kind: 'sample', name: 'the choir sample', text: 'an old Eastern European choir sample', vocal: true, voice: 'group' },
      SHARED_HOOKS.operaNote,
      { id: 'old-strings-record', big: true, kind: 'sample', name: 'the string sample', text: 'a tense string phrase sampled off an old record' },
      { id: 'eerie-choir-hits', big: true, kind: 'hit', name: 'the choir hits', text: 'low eerie choir hits', vocal: true },
      SHARED_HOOKS.oneWordVox,
      { id: 'cold-bell', kind: 'line', name: 'the bell', text: 'a single cold bell note with a long dark tail' },
      { id: 'detuned-piano', kind: 'line', name: 'the piano figure', text: 'a detuned low piano figure of two notes' },
      { id: 'eerie-piano', kind: 'line', name: 'the piano loop', text: 'an eerie dark piano loop' },
      { id: 'low-strings', big: true, kind: 'hit', name: 'the low strings', text: 'low strings sawing one note in short strokes' },
      { id: 'string-stabs', big: true, kind: 'hit', name: 'the string stabs', text: 'tense staccato string stabs' },
      { id: 'soul-dark', kind: 'sample', name: 'the soul chop', text: 'a darkened soul sample' },
      { id: 'piano-stab', kind: 'hit', name: 'the piano stab', text: 'a choked low piano stab of two notes' },
    ],
    signatures: [
      { id: '808-own-rhythm', text: 'the 808 plays its own rhythm against the kick' },
      { id: 'one-wrong-note', text: 'one deliberately wrong note in the loop' },
      { id: 'hook-in-gaps', text: 'the hook sits in the gaps of the kick' },
      SHARED_SIGNATURES.answerLow,
      SHARED_SIGNATURES.fullStop,
    ],
    structureBias: { 'switch-half': 2.5, 'switch-key': 2.5 },
    anthemShare: 0.1,
    exclude: ['dubstep'],
    sliders: { weirdness: [45, 58], styleInfluence: [70, 80] },
  },
  {
    id: 'moody',
    name: 'Moody 808',
    tagline: 'Moody sparse 808: few sounds, long bass, cold confidence',
    weight: 1,
    scenes: [
      { id: 'moody-minimal', text: 'moody minimal trap' },
      { id: 'late-night-cold', text: 'cold late-night trap' },
      { id: 'dark-atmospheric', text: 'dark atmospheric trap' },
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
      { id: 'minor-dark', text: 'dark minor key' },
      { id: 'minor-cold', text: 'cold minor key' },
      { id: 'minor-unresolved', text: 'minor key that hangs unresolved' },
    ],
    moods: [
      { id: 'cold-confident', text: 'cold and confident' },
      { id: 'brooding-sure', text: 'brooding and sure of itself' },
      { id: 'quiet-menace', text: 'quiet menace' },
      { id: 'wounded-proud', text: 'wounded but proud' },
    ],
    hooks: [
      { id: 'muffled-piano', kind: 'line', name: 'the piano loop', text: 'a muffled piano loop heard from the next room', treated: true },
      { id: 'piano-note', kind: 'hit', name: 'the piano note', text: 'one low piano note with a long tail' },
      { id: 'dark-pad', kind: 'pad', name: 'the pad', text: 'a muffled dark pad holding two chords', treated: true },
      { id: 'choir-wall', kind: 'pad', name: 'the choir', text: 'a pitched-down choir pad heard through a wall', vocal: true, treated: true, voice: 'group' },
      { id: 'vox-smear', kind: 'pad', name: 'the vocal sample', text: 'a pitched-down vocal sample smeared into a pad', vocal: true, treated: true, voice: 'solo' },
      { id: 'lonely-bell', kind: 'line', name: 'the bell', text: 'a lonely bell melody of few notes' },
      { id: 'buzz-synth', kind: 'line', name: 'the synth line', text: 'a thin buzzing synth line stepping down three notes' },
      { id: 'soul-murmur', kind: 'pad', name: 'the soul sample', text: 'an old soul sample filtered down to a murmur', treated: true },
    ],
    signatures: [
      { id: 'hook-far', text: 'the hook far away and the drums close' },
      { id: '808-leads', text: 'the 808 says more than the melody' },
      { id: 'bass-leaves', text: 'the bass leaves and the kick carries alone' },
      SHARED_SIGNATURES.oneLoop,
    ],
    sparseBias: 0.7,
    exclude: ['lo-fi'],
    sliders: { weirdness: [40, 52], styleInfluence: [70, 80] },
  },
  {
    // The owner (2026-12-13): "experimental funky noises mixed together that just create magic".
    // The hook is a noise, a second noise answers it on every roll (percShare 1), and the drums
    // stop and start. No hook here is a record, so none takes a sample feeling. The genre words
    // "funk", "glitch" and "electronic" stay banned: the oddness is in what the sounds are.
    id: 'odd',
    name: 'Odd',
    tagline: 'Odd noises: strange sounds traded over stop-start drums',
    weight: 1,
    scenes: [
      { id: 'odd-noises', text: 'minimal hip hop built from odd noises' },
      { id: 'odd-experimental', text: 'hard experimental hip hop' },
      { id: 'odd-trap', text: 'strange minimal trap' },
      { id: 'odd-2000s', text: 'early 2000s stop-start hip hop' },
      { id: 'odd-percussive', text: 'percussive hip hop where every sound is a drum' },
    ],
    tempos: [
      { id: 'odd-straight', bpm: BASE, halfTime: false, weight: 2, text: 'tight and stop-start' },
      { id: 'odd-double', bpm: BASE_DOUBLE, halfTime: true, weight: 1.25, text: 'slow lurching knock' },
      { id: 'odd-quick', bpm: [96, 104], halfTime: false, weight: 1.25, text: 'quick and jumpy' },
    ],
    colours: [
      { id: 'minor-dark', text: 'dark minor key' },
      { id: 'minor-cold', text: 'cold minor key' },
      { id: 'minor-bare', text: 'bare minor key with one chord' },
    ],
    moods: [
      { id: 'strange-confident', text: 'strange and confident' },
      { id: 'sly-menacing', text: 'sly and menacing' },
      { id: 'cocky-cold', text: 'cocky and cold' },
      { id: 'restless-sharp', text: 'restless and sharp' },
    ],
    hooks: [
      { id: 'mouth-clicks', kind: 'hit', name: 'the mouth clicks', text: 'tongue clicks and mouth pops played like drums', vocal: true },
      { id: 'synth-squelch', kind: 'line', name: 'the squelch', text: 'a rubbery synth squelch bending between two notes' },
      { id: 'synth-whine', kind: 'line', name: 'the whine', text: 'a detuned whining synth note that slides upward' },
      { id: 'water-drips', kind: 'hit', name: 'the water drips', text: 'dripping water sounds tuned into a three-note melody' },
      { id: 'hinge-squeak', kind: 'line', name: 'the squeak', text: 'a squeaking door hinge played as a melody' },
      { id: 'game-bleeps', kind: 'line', name: 'the bleeps', text: 'an old video game bleep melody of three notes', weight: 0.7 },
      { id: 'pipe-hits', kind: 'hit', name: 'the pipe hits', text: 'steel pipe hits tuned into a four-note melody' },
      { id: 'baby-coo', kind: 'hit', name: 'the baby coo', text: 'a baby coo sample played as a melody', vocal: true },
      { id: 'alarm-buzz', kind: 'line', name: 'the buzz', text: 'a buzzing alarm tone pulsing between two notes' },
      { id: 'wood-blocks', kind: 'hit', name: 'the wood blocks', text: 'hollow wood block hits tuned to three notes' },
      { id: 'bottle-notes', kind: 'hit', name: 'the bottle notes', text: 'blown glass bottle notes in a short loop' },
      { id: 'stutter-buzz', kind: 'line', name: 'the synth buzz', text: 'a one-note synth buzz that stutters' },
      SHARED_HOOKS.oneWordVox,
    ],
    signatures: [
      { id: 'noises-trade', text: 'two odd noises trade hits across the bar' },
      { id: 'all-short', text: 'every sound short and dry with silence between' },
      { id: 'stop-dead', text: 'the whole beat stops dead for one beat in every bar' },
      { id: 'hook-as-perc', text: 'the hook noise doubles as percussion' },
      SHARED_SIGNATURES.fullStop,
    ],
    sparseBias: 0.5,
    percShare: 1,
    exclude: ['chiptune'],
    sliders: { weirdness: [55, 68], styleInfluence: [68, 78] },
  },
];

module.exports = { SOUNDS };
