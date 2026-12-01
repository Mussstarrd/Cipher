'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { findDrift } = require('../src/domain/guard');
const { SOUNDS } = require('../src/data/sounds');
const shared = require('../src/data/shared');

/** Every `{ id, text }` entry in the vocabulary, with where it lives. */
function* entries() {
  for (const sound of SOUNDS) {
    for (const slot of ['scenes', 'tempos', 'colours', 'moods', 'hooks', 'signatures']) for (const item of sound[slot]) yield { where: `${sound.id}.${slot}`, item };
  }
  for (const slot of ['TREATMENTS', 'KICKS', 'SNARES', 'FEELS', 'PERCS', 'STEADY', 'HATS', 'BASS', 'MIXES']) for (const item of shared[slot]) yield { where: slot, item };
  for (const [density, items] of Object.entries(shared.SPACES)) for (const item of items) yield { where: `SPACES.${density}`, item };
}

test('every vocabulary text passes the guard, is one short decision, and never negates', () => {
  let count = 0;
  for (const { where, item } of entries()) {
    count++;
    assert.match(item.id, /^[a-z0-9-]+$/, `${where}: id "${item.id}"`);
    assert.deepEqual(findDrift(item.text), [], `${where}/${item.id}: "${item.text}"`);
    assert.ok(item.text.length >= 6 && item.text.length <= 72, `${where}/${item.id}: ${item.text.length} characters`);
    assert.ok(!/[.;:]$/.test(item.text) && !/\b(no|without|never)\b/i.test(item.text), `${where}/${item.id}: "${item.text}"`);
    assert.ok(!item.text.includes(','), `${where}/${item.id}: a decision is one phrase with no comma: "${item.text}"`);
  }
  assert.ok(count > 120, `${count} entries`);
});

test('ids are unique inside each pool, and pools are deep enough to vary', () => {
  const check = (where, items, min) => {
    assert.equal(new Set(items.map((i) => i.id)).size, items.length, `${where}: duplicate id`);
    assert.ok(items.length >= min, `${where}: only ${items.length} entries`);
  };
  for (const sound of SOUNDS) {
    check(`${sound.id}.scenes`, sound.scenes, 4);
    check(`${sound.id}.tempos`, sound.tempos, 2);
    check(`${sound.id}.colours`, sound.colours, 2);
    check(`${sound.id}.moods`, sound.moods, 4);
    check(`${sound.id}.hooks`, sound.hooks, 6);
    check(`${sound.id}.signatures`, sound.signatures, 3);
    assert.ok(sound.hooks.filter((h) => !h.vocal).length >= 4, `${sound.id}: needs four hooks that are not a sampled voice`);
    assert.ok(sound.hooks.every((h) => h.name && /^the /.test(h.name)), `${sound.id}: every hook needs a short name`);
    for (const h of sound.hooks) {
      assert.ok(['hit', 'line', 'sample', 'sped', 'pad'].includes(h.kind), `${sound.id}/${h.id}: kind "${h.kind}"`);
      if (!h.treated) assert.ok(shared.TREATMENTS.filter((t) => t.fits.includes(h.kind)).length >= 3, `${sound.id}/${h.id}: too few treatments fit a ${h.kind}`);
    }
  }
  for (const slot of ['TREATMENTS', 'KICKS', 'SNARES', 'FEELS', 'HATS', 'BASS', 'MIXES', 'STRUCTURES']) check(slot, shared[slot], 4);
});

test('structures use only steady section tags and name the hook', () => {
  for (const s of shared.STRUCTURES) {
    for (const line of s.lines) {
      assert.match(line, /^\[(Hook|Verse|Beat Switch) \| [^\]]+\]$/, `${s.id}: ${line}`);
      assert.deepEqual(findDrift(line), [], `${s.id}: ${line}`);
    }
    assert.ok(s.lines.length <= 4, `${s.id}: more than four sections`);
    assert.ok(s.lines.some((l) => l.includes('{HOOK}')), `${s.id}: never names the hook`);
    if (s.styleNote) assert.deepEqual(findDrift(s.styleNote), []);
  }
});

test('the owner\'s sounds are in the vocabulary', () => {
  const all = [...entries()].map((e) => e.item.text).join(' | ');
  for (const word of ['choir', 'low male choir', 'chopped', 'slurs', 'military snare', 'empty space', 'syncopated', 'triumphant', 'stutter', 'silence']) {
    assert.ok(all.includes(word), `"${word}" is missing from the vocabulary`);
  }
});

test('the owner\'s words that drift in Suno are said another way, never verbatim', () => {
  // research/11: these keep the wrong company in published prompts (funk, rock, brass band, reggae).
  for (const word of ['swagger', 'defiant', 'tuba', 'trombones', 'marching snares', 'a piano riff', 'off-beat stabs', 'boom bap', 'glitchy', 'a baritone choir']) {
    assert.notDeepEqual(findDrift(`a beat with ${word}`), [], `"${word}" should be caught by the guard`);
  }
});

test('a sound adds one bare noun to the Exclude list', () => {
  for (const sound of SOUNDS) {
    assert.ok(Array.isArray(sound.exclude) && sound.exclude.length === 1, sound.id);
    for (const term of sound.exclude) assert.match(term, /^[A-Za-z-]+( [A-Za-z-]+)?$/, `${sound.id}: "${term}"`);
  }
});
