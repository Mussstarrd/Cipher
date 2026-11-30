'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { generate, catalogue, format, learn } = require('../src');

test('every pick of every roll has a readable name', () => {
  const known = new Set(catalogue.entries().map((row) => `${row.slot}:${row.id}`));
  for (let seed = 0; seed < 300; seed += 1) {
    const block = generate({ seed });
    for (const [slot, id] of Object.entries(block.picks)) {
      assert.ok(known.has(`${slot}:${id}`), `${slot}:${id} is missing from the catalogue`);
      assert.ok(catalogue.SLOT_LABELS[slot], `slot "${slot}" has no label`);
    }
  }
});

test('an ingredient id means one thing: ratings are credited to slot:id across sounds', () => {
  const seen = new Map();
  for (const row of catalogue.entries()) {
    const key = `${row.slot}:${row.id}`;
    if (seen.has(key)) assert.equal(row.text, seen.get(key), `${key} has two different texts`);
    seen.set(key, row.text);
  }
});

test('every slot a rejection reason blames is a slot a roll picks', () => {
  for (const reason of Object.values(learn.REASONS)) for (const slot of reason.blames) assert.ok(catalogue.SLOT_LABELS[slot], slot);
});

test('an unknown key falls back to its id instead of throwing', () => {
  assert.equal(catalogue.describe('hook:retired-sound').text, 'retired-sound');
  assert.equal(catalogue.describe('nonsense').text, '');
});

test('a formatted block carries the three fields in Suno order, each fenced', () => {
  const block = generate({ seed: 5, sound: 'boss' });
  const out = format.formatBlock(block);
  const order = ['LYRICS', 'STYLES', 'EXCLUDE STYLES'].map((label) => out.indexOf(`\n${label}`));
  assert.ok(order.every((at) => at > 0) && order[0] < order[1] && order[1] < order[2]);
  assert.equal(out.match(/```/g).length, 6);
  for (const field of [block.lyrics, block.style, block.exclude]) assert.ok(out.includes(field));
  assert.match(out, /Instrumental On \| Variety Off \| Max Mode On/);
});

test('a summary reads in plain words', () => {
  const liked = generate({ seed: 1, sound: 'triumph' });
  const hated = generate({ seed: 2, sound: 'boss' });
  const out = format.formatSummary(learn.summarize([
    { verdict: 'banger', picks: liked.picks },
    { verdict: 'trash', reasons: ['fills'], picks: hated.picks },
  ]));
  assert.match(out, /2 rated: 1 bangers, 0 ok, 1 trash/);
  assert.match(out, /Fills, lead-ins, scratches: 1/);
  assert.match(out, /Rolling more of\n- Sound: Triumph/);
  assert.doesNotMatch(out, /undefined|\[object/);
});
