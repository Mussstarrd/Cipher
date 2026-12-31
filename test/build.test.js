'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');
const { build, bundle } = require('../scripts/build');
const forge = require('../src');

const ROOT = path.join(__dirname, '..');

test('the bundle behaves exactly like the source', () => {
  const sandbox = { window: {} };
  vm.runInNewContext(bundle(), sandbox);
  for (const options of [{ seed: 11 }, { seed: 12, sound: 'moody', vocalChops: false }, { seed: 13, sound: 'dark', density: 'sparse' }]) {
    const fromBundle = JSON.parse(JSON.stringify(sandbox.window.SunoForge.generate(options)));
    assert.deepEqual(fromBundle, JSON.parse(JSON.stringify(forge.generate(options))));
  }
});

test('the built pages on disk are up to date with src/', () => {
  for (const [file, text] of Object.entries(build())) {
    assert.equal(fs.readFileSync(path.join(ROOT, file), 'utf8'), text, `${file} is stale: run npm run build`);
  }
});

test('the published page is a fragment and the standalone page is a document', () => {
  const outputs = build();
  assert.doesNotMatch(outputs['app/artifact.html'], /<!doctype|<html|<body/i);
  assert.match(outputs['app/artifact.html'], /^<title>Suno Forge<\/title>/);
  assert.match(outputs['app/index.html'], /^<!doctype html>/);
  for (const page of Object.values(outputs)) assert.doesNotMatch(page, /<!--BUNDLE-->/);
  // The page itself never asks for audio: no file inputs, no reference clips.
  assert.doesNotMatch(fs.readFileSync(path.join(ROOT, 'app/src/page.html'), 'utf8'), /type="file"|Audio Influence|upload|MIDI/i);
  // The page keeps what the owner does in three lists and never drives Suno itself.
  const source = fs.readFileSync(path.join(ROOT, 'app/src/page.html'), 'utf8');
  for (const needle of ["ratings: {", "rolls: {", "notes: {", 'id="d-space"', 'id="d-rhythm"', 'id="d-changes"', 'id="d-splice"', 'SUNO-FORGE-RATINGS']) assert.ok(source.includes(needle), needle);
  assert.doesNotMatch(source, /auto_generate|api\.suno|cookie/i);
  // The sliders are said last, where Suno has them, and no dial that changes the beat hides in More.
  for (const needle of ['id="d-anthem"', 'Sliders, under Exclude in More Options']) assert.ok(source.includes(needle), needle);
  for (const dial of ['d-anthem', 'd-model', 'vocal-chops', 'hook-words']) assert.ok(source.indexOf(`id="${dial}"`) < source.indexOf('id="sheet-more"'), `${dial} sits with the dials`);
  // The page follows Suno's form as it is on the owner's phone (research/12, 2026-12-25): the title is
  // the last thing pasted, and nothing names a setting that form does not have.
  assert.match(source, /\['lyrics', 'style', 'exclude', 'title'\]/);
  // The vibe is a drop-down at the very top, above the views, and every beat says whether it was drawn or chosen.
  assert.ok(source.indexOf('<select id="vibe">') > 0 && source.indexOf('<select id="vibe">') < source.indexOf('id="tabs"'), 'the vibe picker comes first');
  for (const needle of ['Random pick: ', "'Vibe: '"]) assert.ok(source.includes(needle), needle);
  for (const sound of forge.SOUNDS) assert.match(source, new RegExp(`\\b${sound.id}: '`), `${sound.id} has words in the vibe list`);
  assert.doesNotMatch(source, /Max Mode|Duration|Custom mode|Exclude Styles/);
  assert.deepEqual(Object.keys(forge.SUNO.settings), ['mode', 'instrumental', 'variety']);
  assert.equal(forge.SUNO.settings.mode, 'Advanced Song');
  assert.doesNotMatch(source, /type="checkbox" id="anthem"/);
});

test('the CLI rolls reproducibly, lists sounds and reports ratings', () => {
  const run = (...args) => execFileSync(process.execPath, [path.join(ROOT, 'cli.js'), ...args], { encoding: 'utf8' });
  assert.equal(run('--seed', '9', '--sound', 'boss'), run('--seed', '9', '--sound', 'boss'));
  assert.equal(JSON.parse(run('--seed', '9', '--count', '3', '--json')).length, 3);
  assert.match(run('sounds'), /^boss\s/m);
  const file = path.join(fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'forge-')), 'ratings.json');
  fs.writeFileSync(file, JSON.stringify({ ratings: [{ verdict: 'banger', picks: forge.generate({ seed: 3 }).picks }] }));
  assert.match(run('report', file), /1 rated: 1 bangers/);
  assert.match(run('--ratings', file, '--seed', '4'), /STYLES/);
  // The page's "Copy my ratings" text, pasted into a file as it is, is a ratings file too.
  fs.writeFileSync(file, `1 rated: 1 bangers, 0 ok, 0 trash\n\nSUNO-FORGE-RATINGS ${JSON.stringify({ v: 3, ratings: [{ id: 'x', verdict: 'banger', picks: forge.generate({ seed: 3 }).picks }] })}\n`);
  assert.match(run('report', file), /1 rated: 1 bangers/);
  assert.throws(() => run('--sound', 'polka'), /Unknown sound/);
  // The levers of version 4.
  assert.match(run('--seed', '9', '--sound', 'twitch', '--space', 'bare', '--rhythm', 'waltz', '--changes', 'loop'), /Twitch \| \d+ BPM( half-time)? \| bare \| waltz \| one loop \|[\s\S]*Instrumental On[\s\S]*LYRICS: none/);
  assert.match(run('--seed', '9', '--sound', 'radio', '--splice', '--changes', 'sections', '--model', 'wild'), /\| sections \| splice \|[\s\S]*Model v6\.1-wild[\s\S]*Instrumental Off/);
  assert.throws(() => run('--rhythm', 'polka'), /--rhythm must be straight, twitchy or waltz/);
});

test('the checkpoint file exists and names what a new session needs', () => {
  const state = fs.readFileSync(path.join(ROOT, 'docs/STATE.md'), 'utf8');
  for (const needle of ['## Pick up in five minutes', '## Next, in order', '## Waiting on the owner', '## Lines not to cross', '## Checkpoint log', 'claude/suno-forge-toolkit-rmhoj7']) assert.ok(state.includes(needle), needle);
  // No share link, song id or account name in it.
  assert.doesNotMatch(state, /suno\.com\/(s|song|@)|@gmail/i);
  assert.match(fs.readFileSync(path.join(ROOT, 'CLAUDE.md'), 'utf8'), /Start here:\*\* `docs\/STATE\.md`/);
  // The handoff stands alone: the open threads, the praised prompt, the rules, a starting message; nothing private.
  const handoff = fs.readFileSync(path.join(ROOT, 'docs/HANDOFF.md'), 'utf8');
  for (const needle of ['## 4. Where things stand right now', '## 5. What has worked, verbatim', '## 7. The rules of the craft', '## 13. Lines not to cross', '## 14. A message the owner can paste', 'a typewriter clatter sample as the hook', 'claude/suno-forge-toolkit-rmhoj7']) assert.ok(handoff.includes(needle), needle);
  assert.doesNotMatch(handoff, /suno\.com\/(s|song|@)|@gmail/i);
});
