'use strict';
/**
 * Rolling a recipe: choosing one entry per slot for a sound. Deterministic for a given seed,
 * options and learned weights. A recipe is data; src/domain/render.js turns it into Suno's fields.
 */
const { createRng, toSeed, randomSeed } = require('../core/rng');
const { SOUNDS } = require('../data/sounds');
const shared = require('../data/shared');
const { SUNO } = require('../data/suno');
const { renderStyle } = require('./render');

const SOUND_BY_ID = new Map(SOUNDS.map((s) => [s.id, s]));
const DEFAULT_SPARSE_SHARE = 0.4;

/** A hook that is a sample of a record: it has a source, so it can have a voice and a feeling of its own. */
const isSample = (hook) => hook.kind === 'sample' || hook.kind === 'sped' || !!hook.voice;

/**
 * @typedef {Object} RollOptions
 * @property {string} [sound] a sound id, or 'any' (default)
 * @property {number|string} [seed] random when omitted
 * @property {boolean} [vocalChops=true] allow sampled-voice hooks (chopped vocals, choir hits)
 * @property {'sparse'|'full'} [density] force a density; rolled when omitted
 * @property {boolean} [anthem] true: every roll is an anthem; false: none is; omitted: a sound's own share
 * @property {'plain'|'busy'} [drums] force plain or busy drums; rolled evenly when omitted
 * @property {(slot: string, id: string) => number} [weight] learned multiplier per ingredient (default: 1)
 */

/**
 * @param {RollOptions} [options]
 * @returns {{seed: number, sound: object, bpm: number, halfTime: boolean, tonic: string, density: 'sparse'|'full', anthem: boolean, drums: 'plain'|'busy',
 *   parts: Record<string, {id: string, text: string}>, picks: Record<string, string>}}
 */
function roll(options = {}) {
  const seed = options.seed === undefined || options.seed === null || options.seed === '' ? randomSeed() : toSeed(options.seed);
  const rng = createRng(seed);
  const learned = options.weight || (() => 1);
  const vocalChops = options.vocalChops !== false;

  const choose = (slot, pool, bias = {}) => {
    if (!pool.length) throw new Error(`roll: the pool for "${slot}" is empty`);
    return rng.weighted(pool.map((item) => [item, (item.weight || 1) * (bias[item.id] ?? 1) * learned(slot, item.id)]));
  };

  const sound = pickSound(options.sound, choose, options.anthem === true);
  // An anthem is asked for, or comes up now and then by itself in the sounds that can carry one
  // (never against an explicit request for a sparse roll). It is always a full roll.
  const anthem = options.anthem === true
    || (options.anthem !== false && options.density !== 'sparse' && rng.chance(sound.anthemShare || 0));
  // Plain drums or busy ones (src/data/shared.js DRUMS): asked for, or rolled.
  const drums = options.drums || sound.drums || choose('drums', shared.DRUMS).id;
  // A sound can lean a shared pool toward some of its entries, or switch one off with a zero
  // (`bias` in src/data/sounds.js).
  const lean = (slot) => (sound.bias && sound.bias[slot]) || {};
  // The mood comes first: a grim one lets the dark-worded scenes, keys, hooks and sample feelings
  // in, and any other mood keeps them out.
  const mood = choose('mood', sound.moods);
  const rollTags = [...(sound.tags || []), ...(mood.tags || []), ...(anthem ? ['anthem'] : []), ...(drums === 'plain' ? ['plain'] : [])];
  const fitting = (tags) => (pool) => pool.filter((item) => !(item.avoidWith || []).some((tag) => tags.includes(tag)) && (!item.needs || tags.includes(item.needs)));
  const allowed = fitting(rollTags)(sound.hooks).filter((h) => vocalChops || !h.vocal);
  const bigHooks = allowed.filter((h) => h.big);
  const hooks = anthem && bigHooks.length ? bigHooks : allowed;
  const sparseShare = sound.sparseBias === undefined ? DEFAULT_SPARSE_SHARE : sound.sparseBias;
  const density = anthem ? 'full' : options.density || choose('density', [{ id: 'sparse', weight: sparseShare }, { id: 'full', weight: 1 - sparseShare }]).id;

  // Then the hook: everything else is chosen to leave it alone.
  const hook = choose('hook', hooks);
  // Where the hook sits in pitch, unless its text already says or it is a voice that gets described.
  const register = !hook.voice && !shared.STATES_REGISTER.test(hook.text) ? choose('register', shared.REGISTERS, lean('register')) : null;
  // The head nod: what stays fixed in the drums. Its tags keep away anything that would move it.
  const nod = choose('nod', shared.NODS);
  const besideHook = fitting([...rollTags, ...(hook.tags || []), ...((register && register.tags) || []), ...(nod.tags || [])]);
  const tempo = choose('tempo', besideHook(sound.tempos));
  const structures = besideHook(anthem ? shared.STRUCTURES.filter((s) => s.anthem) : shared.STRUCTURES);
  const parts = {
    scene: choose('scene', besideHook(sound.scenes)),
    tempo,
    nod,
    mood,
    hook,
    bass: choose('bass', besideHook(shared.BASS), lean('bass')),
    kick: choose('kick', besideHook(shared.KICKS)),
    snare: choose('snare', besideHook(shared.SNARES), lean('snare')),
    space: choose('space', shared.SPACES[density]),
    mix: choose('mix', besideHook(shared.MIXES), lean('mix')),
    structure: choose('structure', structures, sound.structureBias),
  };
  // An anthem is direct: the nod and a big hook, and no second rhythmic puzzle. Every other roll
  // carries one rhythmic idea.
  // A sound with no colours writes no key (Odd).
  if (sound.colours.length) parts.colour = choose('colour', besideHook(sound.colours));
  if (anthem) parts.anthem = choose('anthem', shared.ANTHEMS);
  else parts.feel = choose('feel', besideHook(shared.FEELS), lean('feel'));
  // A hook whose text already says how it is processed takes no treatment; nor does a sound with
  // edits of its own.
  if (register) parts.register = register;
  if (!hook.treated && !sound.edits) parts.treatment = choose('treatment', besideHook(shared.TREATMENTS).filter((t) => t.fits.includes(hook.kind)));
  // A sound with edits (Twitch) says on every roll how the sample is chopped and how it breaks
  // (skips, stutters, errors); that takes the place of the shared treatment above.
  if (sound.edits) parts.edit = choose('edit', besideHook(sound.edits));
  // Most rolls say where the snare is tuned, so it is not the same note every time.
  // (Where the timing is a fixed part, the tuning waits its turn among the extras below.)
  const fixedTiming = (sound.timingShare || 0) >= 1;
  const snarePitch = () => rng.chance(shared.SNARE_PITCH_SHARE) && choose('snarePitch', shared.SNARE_PITCHES);
  if (!fixedTiming) { const pitch = snarePitch(); if (pitch) parts.snarePitch = pitch; }
  // A sample gets a feeling of its own, and a sampled voice gets a person or a group behind it.
  if (hook.voice) parts.voice = choose('voice', shared.VOICES.filter((v) => v.fits.includes(hook.voice)));
  // (Where the timing is a fixed part the feeling is an extra too: the field is already long.)
  const emotion = () => isSample(hook) && choose('emotion', besideHook(shared.EMOTIONS));
  if (!fixedTiming) { const feeling = emotion(); if (feeling) parts.emotion = feeling; }
  // A beat switch describes its own drums; every other roll says its drums are one loop.
  if (!parts.structure.styleNote) parts.steady = choose('steady', shared.STEADY, lean('steady'));
  // A sparse roll is few sounds: it carries no hats and no second idea.
  if (density === 'full') parts.hats = choose('hats', besideHook(shared.HATS));

  const recipe = {
    seed, sound, bpm: rng.int(tempo.bpm[0], tempo.bpm[1]), halfTime: tempo.halfTime, tonic: rng.pick(shared.TONICS), density, anthem, drums, parts,
    titleSeed: rng.int(0, 1e9),
  };
  // Extras, each kept only while the Style field stays short. A full roll carries a second idea
  // (left out only in the rare roll that is already long); most rolls say the drums sit off the
  // grid; a little under half carry one odd percussion sound with a cadence of its own.
  // A sound built on a second noise (percShare 1) adds it before anything else can crowd it out;
  // any other sound leaves the odd percussion out of a plain-drums roll.
  const percShare = sound.percShare === undefined ? (drums === 'plain' ? 0 : shared.PERC_SHARE) : sound.percShare;
  const timingShare = sound.timingShare === undefined ? shared.TIMING_SHARE : sound.timingShare;
  const extras = [
    ['signature', () => density === 'full' && choose('signature', sound.signatures)],
    ['timing', () => rng.chance(timingShare) && choose('timing', besideHook(shared.TIMINGS), lean('timing'))],
    ['perc', () => rng.chance(percShare) && choose('perc', shared.PERCS, lean('perc'))],
  ];
  if (percShare >= 1) extras.unshift(extras.pop());
  // A sound that always says its timing (Twitch) keeps it whatever the length: it is a fixed
  // part there, and the sample's feeling and the snare tuning become extras after the rest.
  if (fixedTiming) {
    parts.timing = extras.splice(extras.findIndex(([slot]) => slot === 'timing'), 1)[0][1]();
    extras.push(['emotion', emotion], ['snarePitch', snarePitch]);
  }
  for (const [slot, pick] of extras) addIfShort(recipe, slot, pick());
  // The rare roll whose fixed parts alone run long gives up the snare tuning, then the treatment,
  // then (only where the timing is a fixed part and already says how the drums move) the feel
  // and at the very last the hook's register.
  for (const slot of ['snarePitch', 'treatment', ...(fixedTiming ? ['feel', 'register'] : [])]) if (tooLong(recipe)) delete parts[slot];

  recipe.picks = { sound: sound.id, density, drums };
  for (const [slot, item] of Object.entries(parts)) recipe.picks[slot] = item.id;
  return recipe;
}

/** Adds an optional part unless it would push the Style field past its target length. */
function addIfShort(recipe, slot, item) {
  if (!item) return;
  recipe.parts[slot] = item;
  if (tooLong(recipe)) delete recipe.parts[slot];
}

const tooLong = (recipe) => renderStyle(recipe).length > SUNO.styleTarget.maxChars;

/** A named sound, or any of them; when an anthem is asked for, any of the sounds that carry one. */
function pickSound(requested, choose, anthem) {
  if (requested && requested !== 'any') {
    const sound = SOUND_BY_ID.get(requested);
    if (!sound) throw new Error(`Unknown sound "${requested}". Available: any, ${SOUNDS.map((s) => s.id).join(', ')}`);
    return sound;
  }
  return choose('sound', anthem ? SOUNDS.filter((s) => s.anthemShare) : SOUNDS);
}

module.exports = { roll, SOUND_BY_ID };
