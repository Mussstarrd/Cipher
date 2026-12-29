'use strict';
/**
 * suno-forge: public API. `generate()` rolls a recipe, renders it and checks it.
 * Everything else (the page, the CLI) is a thin shell around this function.
 */
const { roll } = require('./domain/roll');
const { render } = require('./domain/render');
const { check } = require('./domain/qa');
const learn = require('./domain/learn');
const catalogue = require('./domain/catalogue');
const format = require('./domain/format');
const { SOUNDS } = require('./data/sounds');
const { SUNO } = require('./data/suno');

/**
 * @param {import('./domain/roll').RollOptions & {ratings?: object[], model?: 'default'|'wild'}} [options]
 *   ratings: the owner's past verdicts; the roll leans toward what they called a banger.
 *   dna: true lays the Anomaly DNA over any sound
 *   model: set the block to Suno's regular or wild model whatever the sound's own is
 */
function generate(options = {}) {
  const weight = options.weight || (options.ratings && options.ratings.length ? learn.weightsFrom(options.ratings) : undefined);
  const recipe = roll({ ...options, weight });
  const fields = render(recipe);
  const ownModel = recipe.sound.model || 'default';
  const modelKey = SUNO.models[options.model] ? options.model : ownModel;
  const block = {
    // One id per thing that can be heard: the same seed in another form or on another model is another take.
    id: [recipe.sound.id, recipe.seed.toString(36), recipe.form, ...(recipe.stitched ? ['stitched'] : []), ...(recipe.dna && !recipe.sound.dnaShare ? ['dna'] : []), ...(modelKey === ownModel ? [] : [modelKey])].join('-'),
    seed: recipe.seed,
    sound: { id: recipe.sound.id, name: recipe.sound.name },
    bpm: recipe.bpm,
    halfTime: recipe.halfTime,
    tonic: recipe.tonic,
    density: recipe.density,
    rhythm: recipe.rhythm,
    form: recipe.form,
    anthem: recipe.anthem,
    // The Anomaly DNA: an odd noise answering the hook over that take's drums (DNA in src/data/shared.js).
    dna: recipe.dna,
    answer: recipe.parts.answer ? { id: recipe.parts.answer.id, text: recipe.parts.answer.text } : null,
    drums: recipe.drums,
    splice: recipe.parts.splice ? { id: recipe.parts.splice.id, text: recipe.parts.splice.text, vocal: !!recipe.parts.splice.vocal } : null,
    // The owner's hook phrase as words, when the roll stitches one in; otherwise null.
    stitched: recipe.stitched || null,
    hook: { id: recipe.parts.hook.id, name: recipe.parts.hook.name, vocal: !!recipe.parts.hook.vocal },
    picks: recipe.picks,
    ...fields,
    // The Instrumental switch follows the form: on for a loop roll, which has no Lyrics.
    settings: { model: SUNO.models[modelKey], ...SUNO.settings, instrumental: recipe.form === 'loop' },
  };
  block.qa = check(block);
  return block;
}

module.exports = { generate, SOUNDS, SUNO, learn, catalogue, format };
