'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { parseTake } = require('../scripts/take');

// The shape of a Suno share page: the take's record sits in escaped JSON inside a script.
const page = (record) => `<html><script>self.__next_f.push([1,"x:${JSON.stringify({ prefetched: { dehydratedState: { queries: [{ state: { data: record } }] } } }).replace(/"/g, '\\"')}"])</script></html>`;

test('a share page gives back what was typed into Suno and how it was set', () => {
  const take = parseTake(page({
    title: 'String Sample', id: 'abc', major_model_version: 'v6', is_public: false, created_at: '2026-12-08T02:40:35.093Z',
    metadata: { tags: 'southern sample trap, 94 BPM, instrumental', negative_tags: 'vocals, drum fills', prompt: '[Instrumental]\n\n[Hook | full beat]\n\n[End]', duration: 70.84, make_instrumental: false, control_sliders: { style_weight: 0.75, weirdness_constraint: 0.45 } },
  }));
  assert.equal(take.title, 'String Sample');
  assert.equal(take.style, 'southern sample trap, 94 BPM, instrumental');
  assert.equal(take.exclude, 'vocals, drum fills');
  assert.equal(take.lyrics, '[Instrumental]\n\n[Hook | full beat]\n\n[End]');
  assert.deepEqual([take.seconds, take.instrumental, take.public, take.styleInfluence, take.weirdness], [70.84, false, false, 75, 45]);
});

test('an Instrumental take has no Lyrics, an unset slider reads as null, and a page without a record is null', () => {
  const take = parseTake(page({ title: 'Loop', metadata: { tags: 'dark trap', prompt: '', make_instrumental: true, control_sliders: { style_weight: 0.78 } } }));
  assert.deepEqual([take.lyrics, take.instrumental, take.styleInfluence, take.weirdness], ['', true, 78, null]);
  assert.equal(parseTake('<html>nothing here</html>'), null);
});
