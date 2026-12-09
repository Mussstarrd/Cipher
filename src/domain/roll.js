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
 * @property {(slot: string, id: string) => number} [weight] learned multiplier per ingredient (default: 1)
 */

/**
 * @param {RollOptions} [options]
 * @returns {{seed: number, sound: object, bpm: number, halfTime: boolean, tonic: string, density: 'sparse'|'full',
 *   parts: Record<string, {id: string, text: string}>, picks: Record<string, string>}}
 */
function roll(options = {}) {
  const seed = options.seed === undefined || options.seed === null || options.seed === '' ? randomSeed() : toSeed(options.seed);
  const rng = createRng(seed);
  const learned = options.weight || (() => 1);
  const vocalChops = options.vocalChops !== false;

  const choose = (slot, pool, bias = {}) => {
    if (!pool.length) throw new Error(`roll: the pool for "${slot}" is empty`);
    return rng.weighted(pool.map((item) => [item, (item.weight || 1) * (bias[item.id] || 1) * learned(slot, item.id)]));
  };

  const sound = pickSound(options.sound, choose);
  const hooks = sound.hooks.filter((h) => vocalChops || !h.vocal);
  const sparseShare = sound.sparseBias === undefined ? DEFAULT_SPARSE_SHARE : sound.sparseBias;
  const density = options.density || choose('density', [{ id: 'sparse', weight: sparseShare }, { id: 'full', weight: 1 - sparseShare }]).id;

  // The hook comes first: everything else is chosen to leave it alone.
  const hook = choose('hook', hooks);
  // Where the hook sits in pitch, unless its text already says or it is a voice that gets described.
  const register = !hook.voice && !shared.STATES_REGISTER.test(hook.text) ? choose('register', shared.REGISTERS) : null;
  const tags = [...(hook.tags || []), ...((register && register.tags) || [])];
  const besideHook = (pool) => pool.filter((item) => !(item.avoidWith || []).some((tag) => tags.includes(tag)));
  const tempo = choose('tempo', sound.tempos);
  const parts = {
    scene: choose('scene', sound.scenes),
    tempo,
    colour: choose('colour', sound.colours),
    mood: choose('mood', sound.moods),
    hook,
    bass: choose('bass', besideHook(shared.BASS)),
    kick: choose('kick', besideHook(shared.KICKS)),
    snare: choose('snare', besideHook(shared.SNARES)),
    feel: choose('feel', besideHook(shared.FEELS)),
    space: choose('space', shared.SPACES[density]),
    mix: choose('mix', shared.MIXES),
    structure: choose('structure', shared.STRUCTURES, sound.structureBias),
  };
  // A hook whose text already says how it is processed takes no treatment.
  if (register) parts.register = register;
  if (!hook.treated) parts.treatment = choose('treatment', besideHook(shared.TREATMENTS).filter((t) => t.fits.includes(hook.kind)));
  // Most rolls say where the snare is tuned, so it is not the same note every time.
  if (rng.chance(shared.SNARE_PITCH_SHARE)) parts.snarePitch = choose('snarePitch', shared.SNARE_PITCHES);
  // A sample gets a feeling of its own, and a sampled voice gets a person or a group behind it.
  if (hook.voice) parts.voice = choose('voice', shared.VOICES.filter((v) => v.fits.includes(hook.voice)));
  if (isSample(hook)) parts.emotion = choose('emotion', shared.EMOTIONS);
  // A beat switch describes its own drums; every other roll says its drums are one loop.
  if (!parts.structure.styleNote) parts.steady = choose('steady', shared.STEADY);
  // A sparse roll is few sounds: it carries no hats and no second idea.
  if (density === 'full') parts.hats = choose('hats', shared.HATS);

  const recipe = {
    seed, sound, bpm: rng.int(tempo.bpm[0], tempo.bpm[1]), halfTime: tempo.halfTime, tonic: rng.pick(shared.TONICS), density, parts,
    titleSeed: rng.int(0, 1e9),
  };
  // Extras, each kept only while the Style field stays short. A full roll carries a second idea
  // (left out only in the rare roll that is already long); most rolls say the drums sit off the
  // grid; a little under half carry one odd percussion sound with a cadence of its own.
  if (density === 'full') addIfShort(recipe, 'signature', choose('signature', sound.signatures));
  addIfShort(recipe, 'timing', rng.chance(shared.TIMING_SHARE) && choose('timing', shared.TIMINGS));
  addIfShort(recipe, 'perc', rng.chance(shared.PERC_SHARE) && choose('perc', shared.PERCS));

  recipe.picks = { sound: sound.id, density };
  for (const [slot, item] of Object.entries(parts)) recipe.picks[slot] = item.id;
  return recipe;
}

/** Adds an optional part unless it would push the Style field past its target length. */
function addIfShort(recipe, slot, item) {
  if (!item) return;
  recipe.parts[slot] = item;
  if (renderStyle(recipe).length > SUNO.styleTarget.maxChars) delete recipe.parts[slot];
}

function pickSound(requested, choose) {
  if (requested && requested !== 'any') {
    const sound = SOUND_BY_ID.get(requested);
    if (!sound) throw new Error(`Unknown sound "${requested}". Available: any, ${SOUNDS.map((s) => s.id).join(', ')}`);
    return sound;
  }
  return choose('sound', SOUNDS);
}

module.exports = { roll, SOUND_BY_ID };
