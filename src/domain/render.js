'use strict';
/**
 * Rendering a recipe into the three Suno fields. Pure: recipe in, text out.
 *
 * The Style field is a list of decisions, most important first (research/07: the model listens to
 * the genre, mood and era words and a few named sounds; long descriptions get averaged away):
 *   scene, tempo and feel, the head nod, the off-grid timing (most rolls), key colour with its
 *   tonic, mood, the anthem line (anthem rolls),
 *   "instrumental", the hook with its register, who and what the sample is (sample hooks), its treatment, the
 *   edit (how the sample breaks, on a sound that has edits), the signature, the bass, kick, snare, rhythmic feel, the steady-loop statement, an odd percussion
 *   sound (some rolls), hats, space, mix.
 */
const { createRng } = require('../core/rng');
const shared = require('../data/shared');
const { SUNO } = require('../data/suno');

const joinDecisions = (decisions) => decisions.filter(Boolean).join(', ');

/** "bittersweet minor key" with a tonic of F# reads "bittersweet F# minor key". */
const withTonic = (colour, tonic) => colour.replace(/\b(minor|major) key\b/, `${tonic} $1 key`);

/** One phrase for what the sampled record is: whose voice (if it is a voice) and how it feels. */
function sampleCharacter(parts) {
  if (!parts.emotion) return null;
  return parts.voice ? `the sample is ${parts.voice.text} sounding ${parts.emotion.text}` : `the sample sounds ${parts.emotion.text}`;
}

function renderStyle(recipe) {
  const p = recipe.parts;
  return joinDecisions([
    p.scene.text,
    `${recipe.bpm} BPM${recipe.halfTime ? ' half-time' : ''}`,
    p.tempo.text,
    p.nod.text,
    p.timing && p.timing.text,
    p.colour && withTonic(p.colour.text, recipe.tonic),
    p.mood.text,
    p.anthem && p.anthem.text,
    'instrumental',
    `${p.hook.text}${p.register ? ` ${p.register.text}` : ''} as the hook`,
    sampleCharacter(p),
    p.treatment && p.treatment.text,
    p.edit && p.edit.text,
    p.signature && p.signature.text,
    p.structure.styleNote,
    p.bass.text,
    p.kick.text,
    p.snarePitch ? `${p.snare.text} ${p.snarePitch.text}` : p.snare.text,
    p.feel && p.feel.text,
    p.steady && p.steady.text,
    p.perc && p.perc.text,
    p.hats && p.hats.text,
    p.space.text,
    p.mix.text,
  ]);
}

/**
 * The Instrumental switch is off (it hides this field), so the voice is live and every section
 * has to say for itself that nobody sings in it: the owner (2026-12-16) heard takes "flooded with
 * AI vocal gibberish" on v6.1, which obeys bracket text more closely than v6 did.
 */
function renderLyrics(recipe) {
  const lines = recipe.parts.structure.lines.map((line) => line.replace(/\{HOOK\}/g, recipe.parts.hook.name).replace(' | ', ' | instrumental, '));
  return ['[Instrumental]', ...lines, '[End]'].join('\n\n');
}

function renderExclude(recipe) {
  const vocals = recipe.parts.hook.vocal ? shared.EXCLUDE_VOCALS.vocalHook : shared.EXCLUDE_VOCALS.instrumental;
  return [...vocals, ...shared.EXCLUDE_BASE, ...(recipe.sound.exclude || [])].join(', ');
}

function renderTitle(recipe) {
  const rng = createRng(recipe.titleSeed);
  return `${rng.pick(shared.TITLE_A)} ${rng.pick(shared.TITLE_B)}`.slice(0, SUNO.limits.title);
}

function renderSliders(recipe) {
  const rng = createRng(recipe.titleSeed + 1);
  const { weirdness, styleInfluence } = recipe.sound.sliders;
  return { weirdness: rng.int(weirdness[0], weirdness[1]), styleInfluence: rng.int(styleInfluence[0], styleInfluence[1]) };
}

/** @returns {{style: string, lyrics: string, exclude: string, title: string, sliders: {weirdness: number, styleInfluence: number}}} */
function render(recipe) {
  return { style: renderStyle(recipe), lyrics: renderLyrics(recipe), exclude: renderExclude(recipe), title: renderTitle(recipe), sliders: renderSliders(recipe) };
}

module.exports = { render, renderStyle };
