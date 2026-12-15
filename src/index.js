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
 * @param {import('./domain/roll').RollOptions & {ratings?: object[]}} [options]
 *   ratings: the owner's past verdicts; the roll leans toward what they called a banger
 */
function generate(options = {}) {
  const weight = options.weight || (options.ratings && options.ratings.length ? learn.weightsFrom(options.ratings) : undefined);
  const recipe = roll({ ...options, weight });
  const fields = render(recipe);
  const block = {
    id: `${recipe.sound.id}-${recipe.seed.toString(36)}`,
    seed: recipe.seed,
    sound: { id: recipe.sound.id, name: recipe.sound.name },
    bpm: recipe.bpm,
    halfTime: recipe.halfTime,
    tonic: recipe.tonic,
    density: recipe.density,
    anthem: recipe.anthem,
    drums: recipe.drums,
    hook: { id: recipe.parts.hook.id, name: recipe.parts.hook.name, vocal: !!recipe.parts.hook.vocal },
    picks: recipe.picks,
    ...fields,
    settings: { model: SUNO.models[recipe.sound.model] || SUNO.models.default, ...SUNO.settings },
  };
  block.qa = check(block);
  return block;
}

module.exports = { generate, SOUNDS, SUNO, learn, catalogue, format };
