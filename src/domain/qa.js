'use strict';
/**
 * Checks a finished block before it is shown: the invariants a prompt must hold whatever was rolled.
 * Returns errors (never ship) and warnings (worth a look).
 */
const { findDrift } = require('./guard');
const { SUNO } = require('../data/suno');
const { SPLICE_FAMILIES, EXCLUDE_MAX, STITCH } = require('../data/shared');

const CUE_MAX_WORDS = 6;
/** A section label, with or without a cue after a bar. Any other bracket line is itself a cue. */
const SECTION_TAG = /^\[(Instrumental|End|Intro|Outro|Bridge|Hook|Beat Switch|Verse \d)( part two)?\s*(\|[^\]]*)?\]$/;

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

  // A stitched roll has words: the phrase under every Hook tag and nowhere else, one word to a line.
  const finishStitched = () => {
    if (/\binstrumental\b/.test(style)) errors.push('A stitched roll has a hook with words; its Style does not say "instrumental".');
    if (!/\b\d{2,3} BPM\b/.test(style)) errors.push('Style must state the tempo.');
    if (!/^rapping, ad-libs/.test(exclude) || /\bvocals\b/.test(exclude)) errors.push('A stitched roll excludes rapping and ad-libs, never vocals.');
    if (exclude.split(', ').length > EXCLUDE_MAX) errors.push(`Exclude names more than ${EXCLUDE_MAX} things; a long list thins the take out.`);
    if (block.settings.instrumental) errors.push('A stitched roll has Lyrics: the Instrumental switch is off.');
    const sections = lyrics.split('\n\n');
    if (sections[sections.length - 1] !== '[End]') errors.push('Lyrics must end with [End].');
    const phrase = stitched.map((word, i) => (i % 2 ? `(${word})` : word)).join('\n');
    let hooks = 0;
    for (const section of sections) {
      const [tag, ...under] = section.split('\n');
      if (!/^\[[^\]]+\]$/.test(tag)) errors.push('Every Lyrics section must start with a bracket tag.');
      if (tag === STITCH.hookTag) { hooks += 1; if (under.join('\n') !== phrase) errors.push('The phrase must sit whole under every Hook tag.'); }
      else if (under.length) errors.push('Words sit under a Hook tag and nowhere else; bare text gets sung.');
    }
    if (hooks < 2) errors.push('A stitched roll says its hook at least twice.');
    return finish();
  };

  if (style.length > limits.style) errors.push(`Style is ${style.length} characters; the limit is ${limits.style}.`);
  if (lyrics.length > limits.lyrics) errors.push(`Lyrics is ${lyrics.length} characters; the limit is ${limits.lyrics}.`);
  if (exclude.length > limits.exclude) errors.push(`Exclude is ${exclude.length} characters; the limit is ${limits.exclude}.`);
  if (title.length > limits.title) errors.push(`Title is ${title.length} characters; the limit is ${limits.title}.`);

  // A section name (Intro, Bridge, Outro) is a label; what is guarded is how the section is described.
  // (The words of a stitched hook are the owner's own and are not guarded; the tags still are.)
  const stitched = block.stitched || null;
  const described = lyrics.split('\n').filter((line) => !stitched || /^\[/.test(line))
    .map((line) => (stitched || SECTION_TAG.test(line) ? line.replace(/^\[[^|\]]*\|?/, '') : line.slice(1))).join('\n');
  // A splice is the one phrase that may name a sound from outside hip hop; the rest of the Style may not.
  const splice = block.splice ? block.splice.text : '';
  const withoutSplice = splice ? style.replace(splice, '') : style;
  // The stitched-hook wording is fixed text of its own (STITCH in src/data/shared.js).
  const styleProper = stitched ? STITCH.style.reduce((text, phrase) => text.replace(phrase, ''), withoutSplice) : withoutSplice;
  for (const [field, text] of [['Style', styleProper], ['Lyrics', described], ['Title', title]]) {
    for (const hit of findDrift(text)) errors.push(`${field} carries "${hit.word}" (${hit.family}).`);
  }
  for (const hit of findDrift(splice, { skip: SPLICE_FAMILIES })) errors.push(`The splice carries "${hit.word}" (${hit.family}).`);
  if (/\b(no|without)\s+[a-z]/i.test(style)) errors.push('Style contains a negation; naming a thing to forbid it plants it.');

  if (stitched) return finishStitched();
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
  // In a written-out song a cue is a bracket line of its own under the section tag.
  const cues = lines.map((l) => (SECTION_TAG.test(l) ? (l.match(/\|\s*([^\]]*)\]/) || [])[1] : l.slice(1, -1))).filter(Boolean);
  if (cues.some((cue) => cue.includes(',') || cue.trim().split(/\s+/).length > CUE_MAX_WORDS)) errors.push(`A Lyrics cue is at most ${CUE_MAX_WORDS} words with no comma.`);

  return finish();
}

module.exports = { check };
