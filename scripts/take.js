#!/usr/bin/env node
'use strict';
/**
 * Reads the record of a take from a Suno share link: what was actually typed into Suno and how it
 * was set. The share page carries the Styles, Lyrics and Exclude text, the sliders, the model, the
 * length and whether the Instrumental switch was on, so a take the owner shares can be matched to
 * its prompt without a rating.
 *
 *   node scripts/take.js https://suno.com/s/<code>      fetch (needs suno.com on the network allowlist)
 *   node scripts/take.js saved-page.html                read a page saved to disk
 *
 * It does not fetch audio: Suno does not serve a playable file for a non-public song to a link.
 */
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');

const FIELDS = ['title', 'id', 'major_model_version', 'tags', 'negative_tags', 'prompt', 'duration', 'make_instrumental', 'is_public', 'created_at'];

/** @param {string} html the share page @returns {object|null} the take's record, or null when the page carries none */
function parseTake(html) {
  const text = html.replace(/\\"/g, '"');
  const from = text.indexOf('"dehydratedState"');
  if (from < 0) return null;
  const body = text.slice(from);
  const read = (key) => {
    const match = body.match(new RegExp(`"${key}"\\s*:\\s*("(?:[^"\\\\]|\\\\.)*"|\\{[^}]*\\}|[^,}]*)`));
    if (!match) return undefined;
    try { return JSON.parse(match[1].replace(/\\\\n/g, '\\n')); } catch { return match[1]; }
  };
  const take = {};
  for (const key of FIELDS) take[key] = read(key);
  const sliders = read('control_sliders') || {};
  return {
    title: take.title,
    id: take.id,
    model: take.major_model_version,
    style: take.tags,
    exclude: take.negative_tags,
    lyrics: take.prompt || '',
    seconds: take.duration,
    instrumental: take.make_instrumental,
    public: take.is_public,
    createdAt: take.created_at,
    styleInfluence: sliders.style_weight === undefined ? null : Math.round(sliders.style_weight * 100),
    weirdness: sliders.weirdness_constraint === undefined ? null : Math.round(sliders.weirdness_constraint * 100),
  };
}

function main() {
  const source = process.argv[2];
  if (!source) { console.error('Usage: node scripts/take.js <suno share link | saved page>'); process.exitCode = 1; return; }
  const html = /^https:\/\/suno\.com\//.test(source)
    ? execFileSync('curl', ['-sSL', '-m', '40', '-A', 'Mozilla/5.0', source], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 })
    : fs.readFileSync(source, 'utf8');
  const take = parseTake(html);
  if (!take) { console.error('No take record on that page.'); process.exitCode = 1; return; }
  console.log(JSON.stringify(take, null, 2));
}

if (require.main === module) main();

module.exports = { parseTake };
