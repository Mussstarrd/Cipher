'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { generate, learn } = require('../src');

const rated = (verdict, picks, reasons) => ({ verdict, picks, reasons });

test('no evidence changes nothing', () => {
  const w = learn.weightsFrom([]);
  assert.equal(w('hook', 'low-choir-hits'), 1);
  assert.equal(learn.multiplier(undefined), 1);
});

test('bangers lift every ingredient of the roll; rejections sink the blamed ones', () => {
  const picks = { sound: 'boss', hook: 'low-choir-hits', snare: 'military', structure: 'one-loop', hats: 'triplet' };
  const up = learn.weightsFrom([rated('banger', picks), rated('banger', picks), rated('banger', picks)]);
  assert.ok(up('hook', 'low-choir-hits') > 1.8 && up('snare', 'military') > 1.8);
  assert.equal(up('hook', 'low-piano'), 1);

  const down = learn.weightsFrom([rated('trash', picks, ['fills']), rated('trash', picks, ['fills']), rated('trash', picks, ['fills'])]);
  assert.ok(down('structure', 'one-loop') < 0.3 && down('hats', 'triplet') < 0.3, 'fills blame the structure and the hats');
  assert.equal(down('hook', 'low-choir-hits'), 1, 'fills do not blame the hook');
});

test('a rejection with no reason blames the whole recipe lightly, and "ok" is no evidence', () => {
  const picks = { hook: 'x', kick: 'y' };
  const w = learn.weightsFrom([rated('trash', picks), rated('ok', picks)]);
  assert.ok(w('hook', 'x') < 1 && w('hook', 'x') > 0.6);
});

test('the multiplier is bounded: nothing is rolled forever, nothing is ever removed', () => {
  const picks = { hook: 'x' };
  const many = (verdict, reasons) => Array.from({ length: 200 }, () => rated(verdict, picks, reasons));
  assert.equal(learn.weightsFrom(many('banger'))('hook', 'x') <= learn.MAX_MULTIPLIER, true);
  assert.equal(learn.weightsFrom(many('trash', ['generic']))('hook', 'x'), learn.MIN_MULTIPLIER);
});

test('malformed ratings are ignored', () => {
  assert.equal(learn.weightsFrom([null, {}, { verdict: 'banger' }, { verdict: 'nonsense', picks: { hook: 'x' } }])('hook', 'x'), 1);
});

test('ratings steer what gets rolled', () => {
  const count = (ratings) => { let n = 0; for (let seed = 0; seed < 600; seed++) if (generate({ sound: 'boss', seed, ratings }).picks.hook === 'low-choir-hits') n++; return n; };
  const liked = Array.from({ length: 4 }, () => rated('banger', { hook: 'low-choir-hits' }));
  const hated = Array.from({ length: 4 }, () => rated('trash', { hook: 'low-choir-hits' }, ['generic']));
  const base = count([]);
  assert.ok(count(liked) > base * 1.5, `liked ${count(liked)} vs ${base}`);
  assert.ok(count(hated) < base * 0.5, `hated ${count(hated)} vs ${base}`);
  assert.ok(count(hated) > 0, 'a rejected ingredient is rolled less, never removed');
});

test('the summary names the best and worst ingredients and counts the reasons', () => {
  const s = learn.summarize([rated('banger', { hook: 'a' }), rated('trash', { hook: 'b', structure: 'c' }, ['jazzy', 'fills']), rated('ok', { hook: 'a' })]);
  assert.deepEqual([s.total, s.bangers, s.ok, s.trash], [3, 1, 1, 1]);
  assert.equal(s.best[0].key, 'hook:a');
  assert.ok(s.worst.some((w) => w.key === 'hook:b') && s.worst.some((w) => w.key === 'structure:c'));
  assert.deepEqual(s.reasons, { jazzy: 1, fills: 1 });
});

test('every reason blames slots that exist in a recipe', () => {
  const slots = new Set();
  for (let seed = 0; seed < 200; seed += 1) for (const slot of Object.keys(generate({ seed }).picks)) slots.add(slot);
  for (const [id, reason] of Object.entries(learn.REASONS)) for (const slot of reason.blames) assert.ok(slots.has(slot), `${id} blames "${slot}", which no recipe has`);
});
