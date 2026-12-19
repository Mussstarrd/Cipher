'use strict';
/**
 * Checks a finished block before it is shown: the invariants a prompt must hold whatever was rolled.
 * Returns errors (never ship) and warnings (worth a look).
 */
const { findDrift } = require('./guard');
const { SUNO } = require('../data/suno');
const { SPLICE_FAMILIES, EXCLUDE_MAX } = require('../data/shared');

const CUE_MAX_WORDS = 6;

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

  // A section name (Intro, Bridge, Outro) is a label; what is guarded is how the section is described.
  const described = lyrics.split('\n').map((line) => line.replace(/^\[[^|\]]*\|?/, '')).join('\n');
  // A splice is the one phrase that may name a sound from outside hip hop; the rest of the Style may not.
  const splice = block.splice ? block.splice.text : '';
  const styleProper = splice ? style.replace(splice, '') : style;
  for (const [field, text] of [['Style', styleProper], ['Lyrics', described], ['Title', title]]) {
    for (const hit of findDrift(text)) errors.push(`${field} carries "${hit.word}" (${hit.family}).`);
  }
  for (const hit of findDrift(splice, { skip: SPLICE_FAMILIES })) errors.push(`The splice carries "${hit.word}" (${hit.family}).`);
  if (/\b(no|without)\s+[a-z]/i.test(style)) errors.push('Style contains a negation; naming a thing to forbid it plants it.');

  if (!/\binstrumental\b/.test(style)) errors.push('Style must say "instrumental".');
  if (!/\b\d{2,3} BPM\b/.test(style)) errors.push('Style must state the tempo.');
  if (!/\bvocals\b/.test(exclude)) errors.push('Exclude must ban vocals (or lead vocals when the hook is a sampled voice).');
  if (exclude.split(', ').length > EXCLUDE_MAX) errors.push(`Exclude names more than ${EXCLUDE_MAX} things; a long list thins the take out.`);

  if (block.settings.instrumental) {
    // A loop roll: the switch is on, Suno hides the Lyrics box, and there is nothing to paste.
    if (lyrics) errors.push('The Instrumental switch hides the Lyrics box; a roll with the switch on has no Lyrics.');
    return finish();
  }
  const lines = lyrics.split('\n').filter((l) => l.trim());
  if (lines[0] !== '[Instrumental]') errors.push('Lyrics must begin with [Instrumental].');
  if (lines[lines.length - 1] !== '[End]') errors.push('Lyrics must end with [End].');
  if (lines.some((l) => !/^\[[^\]]+\]$/.test(l))) errors.push('Every Lyrics line must be one bracket tag; bare text gets sung.');
  if (/[()]/.test(lyrics)) errors.push('Lyrics must not contain parentheses; Suno sings them.');
  if (lines.length < 8) errors.push('Lyrics must carry a full structure of six sections or more.');
  // A cue is a few words: long bracket text is what gets sung or turned to noise.
  const cues = lines.map((l) => (l.match(/\|\s*([^\]]*)\]/) || [])[1]).filter(Boolean);
  if (cues.some((cue) => cue.includes(',') || cue.trim().split(/\s+/).length > CUE_MAX_WORDS)) errors.push(`A Lyrics cue is at most ${CUE_MAX_WORDS} words with no comma.`);

  return finish();
}

module.exports = { check };
