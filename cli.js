#!/usr/bin/env node
'use strict';
/**
 * suno-forge on the command line. A thin shell over src/index.js.
 *
 *   node cli.js                              one roll of any sound
 *   node cli.js --sound boss --count 4       four Boss rolls
 *   node cli.js --seed 42 --density sparse   a reproducible sparse roll
 *   node cli.js --anthem --count 4           four anthems
 *   node cli.js --drums plain --count 4      four rolls with plain drums
 *   node cli.js --ratings ratings.json       lean toward what the owner rated a banger
 *   node cli.js sounds                       list the sounds
 *   node cli.js report ratings.json          what the ratings have taught the generator
 */
const fs = require('node:fs');
const { parseArgs } = require('node:util');
const { generate, SOUNDS, learn, format } = require('./src');

const OPTIONS = {
  sound: { type: 'string', short: 's', default: 'any' },
  seed: { type: 'string' },
  count: { type: 'string', short: 'n', default: '1' },
  density: { type: 'string' },
  'no-vocal-chops': { type: 'boolean', default: false },
  anthem: { type: 'boolean', default: false },
  drums: { type: 'string' },
  ratings: { type: 'string' },
  json: { type: 'boolean', default: false },
  help: { type: 'boolean', short: 'h', default: false },
};

const HELP = `suno-forge: Suno prompts for hip hop instrumentals

  node cli.js [options]          roll prompts
  node cli.js sounds             list the sounds
  node cli.js report <file>      summarize a ratings file exported from the page

Options
  -s, --sound <id>       ${SOUNDS.map((s) => s.id).join(', ')} or any (default)
  -n, --count <n>        how many rolls (default 1)
      --seed <value>     reproduce a roll; with --count, seeds run seed, seed+1, ...
      --density <d>      sparse or full (rolled when omitted)
      --no-vocal-chops   leave out chopped-vocal and choir hooks
      --anthem           every roll an anthem: a big hook at full size from the first bar
      --drums <d>        plain or busy (rolled evenly when omitted)
      --ratings <file>   ratings JSON exported from the page; rolls lean toward the bangers
      --json             print the blocks as JSON
`;

/**
 * A ratings file is a bare array, `{ "ratings": [...] }`, or the text the page's "Copy my ratings"
 * button produces (a summary, then the JSON after a marker), pasted into a file as it is.
 */
function readRatings(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const start = Math.min(...['[', '{'].map((c) => raw.indexOf(c, Math.max(0, raw.indexOf('SUNO-FORGE-RATINGS')))).filter((i) => i >= 0));
  const end = Math.max(raw.lastIndexOf(']'), raw.lastIndexOf('}'));
  let parsed;
  try { parsed = JSON.parse(raw.slice(start, end + 1)); } catch (error) { throw new Error(`${file}: no ratings found (${error.message})`); }
  const ratings = Array.isArray(parsed) ? parsed : parsed.ratings;
  if (!Array.isArray(ratings)) throw new Error(`${file}: expected an array of ratings or { "ratings": [...] }`);
  return ratings;
}

function main(argv) {
  const { values, positionals } = parseArgs({ args: argv, options: OPTIONS, allowPositionals: true });
  if (values.help) return console.log(HELP);

  const [command, argument] = positionals;
  if (command === 'sounds') {
    return console.log(SOUNDS.map((s) => `${s.id.padEnd(8)} ${s.tagline}`).join('\n'));
  }
  if (command === 'report') {
    if (!argument) throw new Error('report needs a ratings file: node cli.js report ratings.json');
    return console.log(format.formatSummary(learn.summarize(readRatings(argument))));
  }
  if (command) throw new Error(`Unknown command "${command}". Try --help.`);

  const count = Number.parseInt(values.count, 10);
  if (!Number.isInteger(count) || count < 1 || count > 200) throw new Error('--count must be a whole number from 1 to 200');
  if (values.density && !['sparse', 'full'].includes(values.density)) throw new Error('--density must be sparse or full');
  if (values.drums && !['plain', 'busy'].includes(values.drums)) throw new Error('--drums must be plain or busy');
  const ratings = values.ratings ? readRatings(values.ratings) : [];
  const numericSeed = values.seed !== undefined && /^\d+$/.test(values.seed) ? Number(values.seed) : null;

  const blocks = [];
  for (let i = 0; i < count; i += 1) {
    let seed = values.seed;
    if (numericSeed !== null) seed = numericSeed + i;
    else if (seed !== undefined && count > 1) seed = `${seed}#${i}`;
    blocks.push(generate({ sound: values.sound, seed, density: values.density, vocalChops: !values['no-vocal-chops'], anthem: values.anthem || undefined, drums: values.drums, ratings }));
  }
  console.log(values.json ? JSON.stringify(blocks, null, 2) : blocks.map(format.formatBlock).join('\n\n---\n\n'));
  if (blocks.some((b) => !b.qa.ok)) process.exitCode = 1;
}

try {
  main(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
