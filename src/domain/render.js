'use strict';
/**
 * Rendering a recipe into the three Suno fields. Pure: recipe in, text out.
 *
 * The Style field is a list of decisions, most important first (research/07: the model listens to
 * the genre, mood and era words and a few named sounds; long descriptions get averaged away):
 *   scene, tempo and feel, the head nod, the off-grid timing (most rolls), key colour with its
 *   tonic, mood, the anthem line (anthem rolls),
 *   "instrumental", the hook with its register, who and what the sample is (sample hooks), its treatment, the
 *   edit (how the hook sound is twisted, on a sound that has edits), the answer and its two lines (a roll with the Anomaly DNA), the splice (a strand from outside hip hop), the signature, the bass, kick, snare, rhythmic feel, the steady-loop statement, an odd percussion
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
    // How the drums leave the grid comes straight after the tempo: the head of the field carries
    // the most weight, and syncopation is the first thing the owner listens for.
    p.timing && p.timing.text,
    p.tempo.text,
    p.nod && p.nod.text,
    p.colour && withTonic(p.colour.text, recipe.tonic),
    p.mood.text,
    p.anthem && p.anthem.text,
    // A stitched roll is not instrumental: the hook is the owner's sentence, and the roll's own
    // hook sound is the lead under it.
    ...(recipe.stitched ? shared.STITCH.style : ['instrumental']),
    `${p.hook.text}${p.register ? ` ${p.register.text}` : ''} as the ${recipe.stitched ? 'lead' : 'hook'}`,
    sampleCharacter(p),
    p.treatment && p.treatment.text,
    p.edit && p.edit.text,
    // The Anomaly DNA: a second sound answering the hook, and the two lines that followed it.
    p.answer && p.answer.text,
    p.trade && p.trade.text,
    p.air && p.air.text,
    p.splice && p.splice.text,
    p.signature && p.signature.text,
    p.structure && p.structure.styleNote,
    p.bass.text,
    p.kick.text,
    p.snarePitch ? `${p.snare.text} ${p.snarePitch.text}` : p.snare.text,
    p.feel && p.feel.text,
    p.steady && p.steady.text,
    p.perc && p.perc.text,
    p.hats && p.hats.text,
    p.space.text,
    p.mix && p.mix.text,
  ]);
}

/**
 * How a Lyrics tag names the roll's drums: "minimal off-kilter unquantized drums". The structure
 * itself then says minimal, twitchy or three-count when the roll is.
 */
function beatCue(recipe) {
  const rhythm = shared.RHYTHMS.find((r) => r.id === recipe.rhythm);
  return `${recipe.density === 'full' ? '' : 'minimal '}${rhythm.cue}`;
}

/**
 * The Lyrics field. A loop roll has none: the Instrumental switch is on and Suno hides the box.
 * Any other roll is section tags with a cue of a few words each; the voice is live there, so the
 * first line is [Instrumental] and no cue is long enough to be sung (research/14 section 2).
 */
function renderLyrics(recipe) {
  if (recipe.form === 'loop') return '';
  const lines = recipe.parts.structure.lines.map((line) => line.replace(/\{HOOK\}/g, recipe.parts.hook.name).replace(/\{BEAT\}/g, beatCue(recipe)));
  if (recipe.stitched) return [...lines.flatMap(stitchedSection(recipe.stitched)), '[End]'].join('\n\n');
  return ['[Instrumental]', ...lines, '[End]'].join('\n\n');
}

/**
 * A stitched roll's sections. Every Hook tag becomes the stitched one with the phrase under it, one
 * word to a line and every second word in parentheses (a second voice takes those). Every verse is
 * said twice, eight bars each, with nothing under it: the takes made by hand skipped a verse that
 * was one tag (research/12, 2026-12-25).
 */
const stitchedSection = (words) => (line) => {
  if (/^\[Hook\b/.test(line)) return [[shared.STITCH.hookTag, ...words.map((word, i) => (i % 2 ? `(${word})` : word))].join('\n')];
  const verse = line.match(/^\[(Verse \d) \| ([^\]]+)\]$/);
  if (verse) return [`[${verse[1]} | instrumental, ${verse[2]}, 8 bars]`, `[${verse[1]} part two | instrumental, ${verse[2]}, 8 bars]`];
  return [line];
};

/** At most six bare nouns; a sound's own term gives way when the roll's splice names that very thing. */
function renderExclude(recipe) {
  const { hook, splice } = recipe.parts;
  const sampled = hook.vocal || (splice && splice.vocal) ? shared.EXCLUDE_VOCALS.vocalHook : shared.EXCLUDE_VOCALS.instrumental;
  // A sound may name its own voice terms (Anomaly: the Exclude of the take it is cut from).
  const ownVoice = !hook.vocal && !(splice && splice.vocal) && recipe.sound.excludeVoices;
  const vocals = recipe.stitched ? shared.STITCH.exclude : ownVoice || sampled;
  const own = (recipe.sound.exclude || []).filter((term) => !(splice && splice.text.includes(term)));
  return [...vocals, ...shared.EXCLUDE_BASE, ...own].slice(0, shared.EXCLUDE_MAX).join(', ');
}

function renderTitle(recipe) {
  const rng = createRng(recipe.titleSeed);
  return `${rng.pick(shared.TITLE_A)} ${rng.pick(shared.TITLE_B)}`.slice(0, SUNO.limits.title);
}

/** One fixed pair per sound (version 4): a slider that changed by a few points a roll was an untracked experiment. */
function renderSliders(recipe) {
  const { weirdness, styleInfluence } = recipe.sound.sliders;
  return { weirdness, styleInfluence };
}

/** @returns {{style: string, lyrics: string, exclude: string, title: string, sliders: {weirdness: number, styleInfluence: number}}} */
function render(recipe) {
  return { style: renderStyle(recipe), lyrics: renderLyrics(recipe), exclude: renderExclude(recipe), title: renderTitle(recipe), sliders: renderSliders(recipe) };
}

module.exports = { render, renderStyle };
