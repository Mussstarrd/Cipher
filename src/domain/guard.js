'use strict';
/**
 * The guard: finds words that pull a prompt somewhere the owner does not want it to go.
 * Pure functions over text; the vocabulary tests and the QA step both call it.
 */
const { DRIFT, NAMES } = require('../data/banned');

const compile = (words) => new RegExp(`\\b(${words.join('|')})\\b`, 'i');
const FAMILIES = Object.entries(DRIFT).map(([family, words]) => ({ family, pattern: compile(words) }));
const NAME_PATTERN = compile(NAMES);
const COMPARISON = /\b(type beat|in the style of|sounds? like [A-Z])/;

/**
 * @param {string} text
 * @param {{allow?: RegExp, skip?: string[]}} [options] allow: words to ignore (a caller that needs one banned word says
 *   so explicitly); skip: drift families not to check (a splice may name the rock or pop sound it injects)
 * @returns {Array<{family: string, word: string}>} every drift word, artist name or comparison found
 */
function findDrift(text, { allow, skip = [] } = {}) {
  if (!text) return [];
  const scrubbed = allow ? text.replace(new RegExp(allow.source, 'gi'), ' ') : text;
  const hits = [];
  for (const { family, pattern } of FAMILIES) {
    if (skip.includes(family)) continue;
    const match = scrubbed.match(pattern);
    if (match) hits.push({ family, word: match[0] });
  }
  const name = scrubbed.match(NAME_PATTERN);
  if (name) hits.push({ family: 'names', word: name[0] });
  const comparison = scrubbed.match(COMPARISON);
  if (comparison) hits.push({ family: 'names', word: comparison[0] });
  return hits;
}

const isClean = (text, options) => findDrift(text, options).length === 0;

module.exports = { findDrift, isClean };
