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
const DEFAULT_BARE_SHARE = 0.1;
/** The form has a random stream of its own, so one seed gives the same Styles in every form. */
const FORM_STREAM = 0x5f3759df;
/** So has the Anomaly DNA (DNA in src/data/shared.js): asking for it leaves the other draws where they were. */
const DNA_STREAM = 0x9e3779b9;

/** A hook that is a sample of a record: it has a source, so it can have a voice and a feeling of its own. */
const isSample = (hook) => hook.kind === 'sample' || hook.kind === 'sped' || !!hook.voice;

/**
 * @typedef {Object} RollOptions
 * @property {string} [sound] a sound id, or 'any' (default)
 * @property {number|string} [seed] random when omitted
 * @property {boolean} [vocalChops=true] allow sampled-voice hooks and splices (chopped vocals, choir hits)
 * @property {'full'|'sparse'|'bare'} [density] how much is in the roll; rolled when omitted
 * @property {'straight'|'twitchy'|'waltz'} [rhythm] how the drums move; rolled when omitted. A sound
 *   that cannot carry the one asked for (Twitch is never straight) rolls its own.
 * @property {'loop'|'sections'|'switch'} [changes] the form: Instrumental on and no Lyrics, section
 *   tags, or sections with a beat switch; rolled when omitted
 * @property {boolean} [splice] true: every roll carries a strand from outside hip hop; false: none does;
 *   omitted: a sound's own share
 * @property {boolean} [dna] true: every roll carries the Anomaly DNA (an odd noise answering the hook in the
 *   gaps over that take's dry twitching drums); omitted or false: only a sound made of it does (Anomaly)
 * @property {boolean} [anthem] true: every roll is an anthem; false: none is; omitted: a sound's own share
 * @property {'plain'|'busy'} [drums] the older name for rhythm: plain is straight, busy is one of the other two
 * @property {string} [hookWords] the owner's hook phrase: the roll gets sections, and the phrase is stitched
 *   under every Hook tag out of chopped vocal samples, one word at a time (STITCH in src/data/shared.js)
 * @property {(slot: string, id: string) => number} [weight] learned multiplier per ingredient (default: 1)
 */

/**
 * @param {RollOptions} [options]
 * @returns {{seed: number, sound: object, bpm: number, halfTime: boolean, tonic: string, density: 'full'|'sparse'|'bare', anthem: boolean, dna: boolean,
 *   drums: 'plain'|'busy', rhythm: 'straight'|'twitchy'|'waltz', form: 'loop'|'sections'|'switch',
 *   parts: Record<string, {id: string, text: string}>, picks: Record<string, string>}}
 */
function roll(options = {}) {
  const seed = options.seed === undefined || options.seed === null || options.seed === '' ? randomSeed() : toSeed(options.seed);
  const rng = createRng(seed);
  const learned = options.weight || (() => 1);
  const vocalChops = options.vocalChops !== false;

  const chooseFrom = (random) => (slot, pool, bias = {}) => {
    if (!pool.length) throw new Error(`roll: the pool for "${slot}" is empty`);
    return random.weighted(pool.map((item) => [item, (item.weight || 1) * (bias[item.id] ?? 1) * learned(slot, item.id)]));
  };
  const choose = chooseFrom(rng);

  const sound = pickSound(options.sound, choose, options.anthem === true);
  // A sound can lean a shared pool toward some of its entries, or switch one off with a zero
  // (`bias` in src/data/sounds.js).
  // The Anomaly DNA: asked for, or the sound is made of it. Its bias is laid over the sound's own,
  // and the slots the praised take did not have are drawn (so the other draws stay put) and dropped.
  const chooseDna = chooseFrom(createRng((seed ^ DNA_STREAM) >>> 0));
  const dna = options.dna === true || (sound.dnaShare || 0) >= 1;
  const lean = (slot) => {
    const own = (sound.bias && sound.bias[slot]) || {};
    return dna && shared.DNA.bias[slot] ? { ...own, ...shared.DNA.bias[slot] } : own;
  };
  const kept = (slot) => !(dna && shared.DNA.omit.includes(slot)) && !(sound.omit || []).includes(slot);
  const on = (slot) => (item) => (lean(slot)[item.id] ?? 1) > 0;
  // An anthem is asked for, or comes up now and then by itself in the sounds that can carry one
  // (never against an explicit request for a sparse or bare roll). It is always a full roll.
  const anthemCame = options.anthem === true
    || (options.anthem !== false && !['sparse', 'bare'].includes(options.density) && rng.chance(sound.anthemShare || 0));
  const anthem = anthemCame && !dna;

  // How the drums move (RHYTHMS in src/data/shared.js). Each lever is drawn whether or not it was
  // asked for, so asking for one changes as little else of the roll as it can.
  const rhythms = shared.RHYTHMS.filter(on('rhythm'));
  const asked = options.rhythm || (options.drums === 'plain' ? 'straight' : null);
  const moving = rhythms.filter((r) => r.id !== 'straight');
  let rhythm = choose('rhythm', options.drums === 'busy' && moving.length ? moving : rhythms, lean('rhythm')).id;
  if (asked && rhythms.some((r) => r.id === asked)) rhythm = asked;
  const drums = rhythm === 'straight' ? 'plain' : 'busy';
  // A waltz roll leans the percussion and the rhythmic idea toward a count of three as well.
  const leanFor = (slot) => (rhythm === 'waltz' && shared.WALTZ_BIAS[slot] ? { ...shared.WALTZ_BIAS[slot], ...lean(slot) } : lean(slot));

  // The mood comes first: a grim one lets the dark-worded scenes, keys, hooks and sample feelings
  // in, and any other mood keeps them out.
  const mood = choose('mood', sound.moods);
  const rollTags = [...(sound.tags || []), ...(mood.tags || []), ...(anthem ? ['anthem'] : []), ...(drums === 'plain' ? ['plain'] : []), ...(dna ? ['dna'] : [])];
  const fitting = (tags) => (pool) => pool.filter((item) => !(item.avoidWith || []).some((tag) => tags.includes(tag)) && (!item.needs || tags.includes(item.needs)));
  const allowed = fitting(rollTags)(sound.hooks).filter((h) => vocalChops || !h.vocal);
  const bigHooks = allowed.filter((h) => h.big);
  const hooks = anthem && bigHooks.length ? bigHooks : allowed;

  // How much is in the roll: full, sparse (no hats, no second idea) or bare (drums, bass, the
  // hook and nothing optional: the short prompt).
  const sparseShare = sound.sparseBias === undefined ? DEFAULT_SPARSE_SHARE : sound.sparseBias;
  const bareShare = sound.bareShare === undefined ? DEFAULT_BARE_SHARE : sound.bareShare;
  let density = choose('density', [
    { id: 'bare', weight: bareShare }, { id: 'sparse', weight: sparseShare * (1 - bareShare) }, { id: 'full', weight: (1 - sparseShare) * (1 - bareShare) },
  ]).id;
  if (dna) density = 'sparse';
  if (options.density) density = options.density;
  if (anthem) density = 'full';
  const bare = density === 'bare';

  // The form, from its own stream: Instrumental on and no Lyrics, sections, or a beat switch.
  const chooseForm = chooseFrom(createRng((seed ^ FORM_STREAM) >>> 0));
  let form = chooseForm('form', shared.FORMS, lean('form')).id;
  if (options.changes) form = options.changes;
  // A stitched hook needs Hook tags to sit under, so such a roll has sections whatever was asked.
  const stitched = stitchWords(options.hookWords);
  if (stitched && form === 'loop') form = 'sections';
  // A written-out song (`song: true`), where the roll can take one, is the only structure it is given.
  const structuresFor = (kind) => {
    const pool = fitting(rollTags)(shared.STRUCTURES).filter((s) => !!s.switch === (kind === 'switch') && (!anthem || s.anthem));
    // A stitched hook writes its own lines under the tags, so it keeps to the one-line structures.
    if (stitched) return pool.filter((s) => !s.song);
    const songs = pool.filter((s) => s.song);
    return songs.length ? songs : pool;
  };
  // An anthem opens on its hook; no beat switch does, so an anthem with a switch is given sections.
  // A bare roll is one beat: it switches only when asked.
  if (form === 'switch' && (!structuresFor('switch').length || (bare && !options.changes))) form = 'sections';

  // Then the hook: everything else is chosen to leave it alone.
  const hook = choose('hook', hooks);
  // Where the hook sits in pitch, unless its text already says or it is a voice that gets described.
  const registerDrawn = !hook.voice && !shared.STATES_REGISTER.test(hook.text) ? choose('register', shared.REGISTERS, lean('register')) : null;
  const register = kept('register') ? registerDrawn : null;
  // The head nod: what stays fixed in the drums. Its tags keep away anything that would move it.
  const nodDrawn = choose('nod', shared.NODS, lean('nod'));
  const nod = kept('nod') ? nodDrawn : null;
  // The DNA's second sound, answering the hook in the gaps; a bare roll is one sound and has none.
  const answer = dna && !bare ? chooseDna('answer', shared.ANSWERS.filter((a) => a.not !== hook.id)) : null;
  const besideHook = fitting([...rollTags, ...(hook.tags || []), ...((register && register.tags) || []), ...((nod && nod.tags) || []), ...(answer ? ['answer'] : [])]);
  const tempo = choose('tempo', besideHook(sound.tempos));
  const parts = {
    scene: choose('scene', besideHook(sound.scenes)),
    tempo,
    ...(nod ? { nod } : {}),
    mood,
    hook,
    bass: choose('bass', besideHook(shared.BASS), lean('bass')),
    kick: choose('kick', besideHook(shared.KICKS), lean('kick')),
    snare: choose('snare', besideHook(shared.SNARES), lean('snare')),
    space: choose('space', shared.SPACES[density], lean('space')),
    mix: choose('mix', besideHook(shared.MIXES), lean('mix')),
  };
  if (form !== 'loop') parts.structure = chooseForm('structure', structuresFor(form));
  // A sound with no colours writes no key (Odd, Twitch).
  if (sound.colours.length) parts.colour = choose('colour', besideHook(sound.colours));
  // A roll that is not straight says how its drums leave the grid, on every roll.
  if (rhythm !== 'straight') parts.timing = choose('timing', besideHook(shared.TIMINGS).filter((t) => t.rhythm === rhythm), lean('timing'));
  // An anthem is direct: the nod and a big hook, and no second rhythmic puzzle. Every other roll
  // carries one rhythmic idea; in a bare roll that already has a timing, the timing is the idea.
  if (anthem) parts.anthem = choose('anthem', shared.ANTHEMS);
  else if (!bare || !parts.timing) parts.feel = choose('feel', besideHook(shared.FEELS), leanFor('feel'));
  // A hook whose text already says how it is processed takes no treatment; nor does a sound with
  // edits of its own, which says on every roll how the hook sound is twisted instead.
  if (register) parts.register = register;
  if (!hook.treated && !sound.edits) parts.treatment = choose('treatment', besideHook(shared.TREATMENTS).filter((t) => t.fits.includes(hook.kind)), lean('treatment'));
  if (sound.edits) parts.edit = choose('edit', besideHook(sound.edits));
  if (answer) Object.assign(parts, { answer, trade: shared.DNA.trade[hook.kind === 'noise' ? 'noise' : 'other'], air: shared.DNA.air });
  // A splice: one strand from outside hip hop. Asked for, or on a share of rolls; a bare roll
  // takes one only when asked.
  const splices = besideHook(shared.SPLICES).filter((x) => (vocalChops || !x.vocal) && on('splice')(x));
  // (A beat switch is an event of its own: such a roll takes a splice only when asked, too.)
  const spliceCame = rng.chance(bare || form === 'switch' ? 0 : (sound.spliceShare === undefined ? shared.SPLICE_SHARE : sound.spliceShare));
  const splice = splices.length ? choose('splice', splices, lean('splice')) : null;
  if (splice && (options.splice === true || (options.splice !== false && spliceCame && kept('splice')))) parts.splice = splice;
  // Most rolls say where the snare is tuned, so it is not the same note every time. A sample gets
  // a feeling of its own, and a sampled voice a person or a group behind it. A bare roll says
  // neither, and a crowded sound (Twitch) lets both wait their turn among the extras below.
  const crowded = !!sound.crowded;
  const snarePitch = () => { const pitch = !bare && rng.chance(shared.SNARE_PITCH_SHARE) && choose('snarePitch', shared.SNARE_PITCHES); return kept('snarePitch') && pitch; };
  const emotion = () => !bare && isSample(hook) && choose('emotion', besideHook(shared.EMOTIONS));
  if (!crowded) { const pitch = snarePitch(); if (pitch) parts.snarePitch = pitch; }
  if (hook.voice && !bare) parts.voice = choose('voice', shared.VOICES.filter((v) => v.fits.includes(hook.voice)));
  if (!crowded) { const feeling = emotion(); if (feeling) parts.emotion = feeling; }
  // A beat switch describes its own drums; every other roll but a bare one says its drums are one loop.
  if (form !== 'switch' && !bare) { const steady = choose('steady', shared.STEADY, lean('steady')); if (kept('steady')) parts.steady = steady; }
  // Only a full roll carries hats.
  if (density === 'full') parts.hats = choose('hats', besideHook(shared.HATS), lean('hats'));

  const recipe = {
    seed, sound, bpm: rng.int(tempo.bpm[0], tempo.bpm[1]), halfTime: tempo.halfTime, tonic: rng.pick(shared.TONICS), density, anthem, dna, drums, rhythm, form, parts,
    titleSeed: rng.int(0, 1e9),
  };
  if (stitched) recipe.stitched = stitched;
  // Extras, each kept only while the Style field stays short. A full roll carries a signature; a
  // roll that is not straight may carry one odd percussion sound with a cadence of its own. A
  // splice is the second voice of its roll and takes the place of both, and a bare roll has none.
  const ownPercShare = sound.percShare === undefined ? (rhythm === 'straight' ? 0 : shared.PERC_SHARE) : sound.percShare;
  const percShare = bare || parts.splice || !kept('perc') ? 0 : ownPercShare;
  const extras = [
    ['signature', () => density === 'full' && !parts.splice && kept('signature') && choose('signature', sound.signatures)],
    ['perc', () => rng.chance(percShare) && choose('perc', shared.PERCS, leanFor('perc'))],
  ];
  // The second noise of a sound built on one is a fixed part; a waltz adds its percussion first.
  if (percShare >= 1) parts.perc = extras.pop()[1]();
  else if (rhythm === 'waltz') extras.reverse();
  if (crowded) extras.push(['emotion', emotion], ['snarePitch', snarePitch]);
  for (const [slot, pick] of extras) addIfShort(recipe, slot, pick());
  // The rare roll whose fixed parts alone run long gives up the snare tuning, then (where a
  // timing already says how the drums move) the second rhythmic idea, then the sample's feeling,
  // the steady-loop line, the hats, the treatment, the hook's register and at the very last the mix.
  for (const slot of ['snarePitch', ...(parts.timing ? ['feel'] : []), 'emotion', 'steady', 'hats', 'treatment', 'register', 'mix']) if (tooLong(recipe)) delete parts[slot];

  recipe.picks = { sound: sound.id, density, drums, rhythm, form };
  for (const [slot, item] of Object.entries(parts)) recipe.picks[slot] = item.id;
  return recipe;
}

/**
 * The owner's phrase as words: two to twelve of them, with nothing Suno would read as a tag or a
 * backing vocal. Fewer than two words is no sentence, and the roll stays instrumental.
 */
function stitchWords(phrase) {
  const words = String(phrase || '').replace(/[\[\](){}|]/g, ' ').split(/\s+/).map((w) => w.slice(0, 24)).filter(Boolean).slice(0, shared.STITCH.maxWords);
  return words.length >= 2 ? words : null;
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
