'use strict';
/**
 * Checks a finished block before it is shown: the invariants a prompt must hold whatever was rolled.
 * Returns errors (never ship) and warnings (worth a look).
 */
const { findDrift } = require('./guard');
const { SUNO } = require('../data/suno');

function check(block) {
  const errors = [];
  const warnings = [];
  const { style, lyrics, exclude, title } = block;
  const { limits, styleTarget } = SUNO;

  const finish = () => {
    const decisions = style.split(', ').length;
    if (style.length > styleTarget.maxChars) warnings.push(`Style is ${style.length} characters; the target is under ${styleTarget.maxChars}.`);
    if (style.length < styleTarget.minChars) warnings.push(`Style is only ${style.length} characters.`);
    if (decisions > styleTarget.maxDecisions + 6) warnings.push(`Style makes ${decisions} decisions; fewer land harder.`);
    return { ok: errors.length === 0, errors, warnings };
  };

  if (style.length > limits.style) errors.push(`Style is ${style.length} characters; the limit is ${limits.style}.`);
  if (lyrics.length > limits.lyrics) errors.push(`Lyrics is ${lyrics.length} characters; the limit is ${limits.lyrics}.`);
  if (exclude.length > limits.exclude) errors.push(`Exclude is ${exclude.length} characters; the limit is ${limits.exclude}.`);
  if (title.length > limits.title) errors.push(`Title is ${title.length} characters; the limit is ${limits.title}.`);

  for (const [field, text] of [['Style', style], ['Lyrics', lyrics], ['Title', title]]) {
    for (const hit of findDrift(text)) errors.push(`${field} carries "${hit.word}" (${hit.family}).`);
  }
  if (/\b(no|without)\s+[a-z]/i.test(style)) errors.push('Style contains a negation; naming a thing to forbid it plants it.');

  if (!/\binstrumental\b/.test(style)) errors.push('Style must say "instrumental".');
  if (!/\b\d{2,3} BPM\b/.test(style)) errors.push('Style must state the tempo.');
  if (!/\bvocals\b/.test(exclude)) errors.push('Exclude must ban vocals (or lead vocals when the hook is a sampled voice).');
  // Instrumental on hides the Lyrics box: such a roll must carry none. Otherwise the tags are the structure.
  if (block.settings.instrumental) {
    if (lyrics) errors.push('A roll that uses the Instrumental switch must leave Lyrics empty: Suno hides the box.');
    return finish();
  }
  const lines = lyrics.split('\n').filter((l) => l.trim());
  if (lines[0] !== '[Instrumental]') errors.push('Lyrics must begin with [Instrumental].');
  if (lines[lines.length - 1] !== '[End]') errors.push('Lyrics must end with [End].');
  if (lines.some((l) => !/^\[[^\]]+\]$/.test(l))) errors.push('Every Lyrics line must be one bracket tag; bare text gets sung.');
  if (/[()]/.test(lyrics)) errors.push('Lyrics must not contain parentheses; Suno sings them.');

  return finish();
}

module.exports = { check };
