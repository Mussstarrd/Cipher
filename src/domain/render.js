'use strict';
/**
 * Rendering a recipe into the three Suno fields. Pure: recipe in, text out.
 *
 * The Style field is a list of decisions, most important first (research/07: the model listens to
 * the genre, mood and era words and a few named sounds; long descriptions get averaged away):
 *   scene, tempo and feel, the off-grid timing (most rolls), key colour with its tonic, mood,
 *   "instrumental", the hook, who and what the sample is (sample hooks), its treatment, the
 *   signature, the bass, kick, snare, rhythmic feel, the steady-loop statement, an odd percussion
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
    p.timing && p.timing.text,
    withTonic(p.colour.text, recipe.tonic),
    p.mood.text,
    'instrumental',
    `${p.hook.text} as the hook`,
    sampleCharacter(p),
    p.treatment && p.treatment.text,
    p.signature && p.signature.text,
    p.structure.styleNote,
    p.bass.text,
    p.kick.text,
    p.snare.text,
    p.feel.text,
    p.steady && p.steady.text,
    p.perc && p.perc.text,
    p.hats && p.hats.text,
    p.space.text,
    p.mix.text,
  ]);
}

/** A single-section roll has no structure to state: it uses Suno's Instrumental switch, which hides the Lyrics box. */
const usesInstrumentalSwitch = (recipe) => recipe.parts.structure.lines.length === 1;

function renderLyrics(recipe) {
  if (usesInstrumentalSwitch(recipe)) return '';
  const lines = recipe.parts.structure.lines.map((line) => line.replace(/\{HOOK\}/g, recipe.parts.hook.name));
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

/** @returns {{style: string, lyrics: string, exclude: string, title: string, instrumental: boolean, sliders: {weirdness: number, styleInfluence: number}}} */
function render(recipe) {
  return {
    style: renderStyle(recipe), lyrics: renderLyrics(recipe), exclude: renderExclude(recipe), title: renderTitle(recipe),
    instrumental: usesInstrumentalSwitch(recipe), sliders: renderSliders(recipe),
  };
}

module.exports = { render, renderStyle };
