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
  for (const slot of ['TREATMENTS', 'VOICES', 'EMOTIONS', 'REGISTERS', 'SNARE_PITCHES', 'KICKS', 'SNARES', 'FEELS', 'NODS', 'ANTHEMS', 'TIMINGS', 'PERCS', 'STEADY', 'HATS', 'BASS', 'MIXES']) for (const item of shared[slot]) yield { where: slot, item };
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
    check(`${sound.id}.colours`, sound.colours, sound.id === 'odd' ? 0 : 2); // Odd writes no key: a key brought keys and bells
    check(`${sound.id}.moods`, sound.moods, 4);
    check(`${sound.id}.hooks`, sound.hooks, 6);
    check(`${sound.id}.signatures`, sound.signatures, 3);
    assert.ok(sound.hooks.filter((h) => !h.vocal).length >= 4, `${sound.id}: needs four hooks that are not a sampled voice`);
    assert.ok(sound.hooks.every((h) => h.name && /^the /.test(h.name)), `${sound.id}: every hook needs a short name`);
    for (const h of sound.hooks) {
      assert.ok(['hit', 'line', 'sample', 'sped', 'pad', 'noise'].includes(h.kind), `${sound.id}/${h.id}: kind "${h.kind}"`);
      if (!h.treated) assert.ok(shared.TREATMENTS.filter((t) => t.fits.includes(h.kind)).length >= 3, `${sound.id}/${h.id}: too few treatments fit a ${h.kind}`);
    }
  }
  for (const slot of ['TREATMENTS', 'KICKS', 'SNARES', 'FEELS', 'HATS', 'BASS', 'MIXES', 'STRUCTURES']) check(slot, shared[slot], 4);
  check('TIMINGS', shared.TIMINGS, 8);
  check('NODS', shared.NODS, 5);
  check('ANTHEMS', shared.ANTHEMS, 4);
  assert.ok(shared.STRUCTURES.filter((s) => s.anthem).every((s) => /^\[Hook /.test(s.lines[0])) && shared.STRUCTURES.filter((s) => s.anthem).length >= 2, 'an anthem structure opens on the hook');
  for (const sound of SOUNDS) if (sound.anthemShare) assert.ok(sound.hooks.filter((h) => h.big && !h.vocal).length >= 3, `${sound.id}: needs three big hooks that are not a sampled voice`);
  check('REGISTERS', shared.REGISTERS, 5);
  check('SNARE_PITCHES', shared.SNARE_PITCHES, 4);
  check('EMOTIONS', shared.EMOTIONS, 10);
  check('VOICES', shared.VOICES, 10);
});

test('a sampled voice has someone behind it: five solo voices, five groups, each a short clean phrase with any feeling', () => {
  for (const kind of ['solo', 'group']) assert.ok(shared.VOICES.filter((v) => v.fits.includes(kind)).length >= 5, kind);
  for (const voice of shared.VOICES) for (const emotion of shared.EMOTIONS) {
    const phrase = `the sample is ${voice.text} sounding ${emotion.text}`;
    assert.ok(phrase.length <= 80, `${phrase.length}: ${phrase}`);
    assert.deepEqual(findDrift(phrase), [], phrase);
  }
  for (const sound of SOUNDS) for (const h of sound.hooks) {
    if (h.voice === undefined) continue;
    assert.ok(['solo', 'group'].includes(h.voice) && h.vocal, `${sound.id}/${h.id}: only a sampled-voice hook has a voice`);
  }
});

test('samples come from more than one kind of record, and every key colour can take a tonic', () => {
  for (const sound of SOUNDS) for (const c of sound.colours) assert.match(c.text, /\b(minor|major) key\b/, `${sound.id}/${c.id}`);
  const samples = new Set(SOUNDS.flatMap((s) => s.hooks).filter((h) => h.kind === 'sample' || h.kind === 'sped').map((h) => h.id));
  assert.ok(samples.size >= 16, `${samples.size} sample hooks`);
  const triumph = SOUNDS.find((s) => s.id === 'triumph').hooks.filter((h) => h.kind === 'sample' || h.kind === 'sped');
  assert.ok(triumph.filter((h) => !/soul/.test(h.text)).length >= 3, 'Triumph needs samples that are not soul records');
});

test('a structure is a full song form of six to eight sections, each written as a state, never a build', () => {
  for (const s of shared.STRUCTURES) {
    for (const line of s.lines) {
      const tag = line.match(/^\[(Intro|Verse [123]|Hook|Bridge|Beat Switch|Outro) \| ([^\]]+)\]$/);
      assert.ok(tag, `${s.id}: ${line}`);
      // The section name is a label; what the section is said to contain is guarded like any prompt text.
      assert.deepEqual(findDrift(tag[2]), [], `${s.id}: ${line}`);
      assert.doesNotMatch(tag[2], /build|rise|swell|enters|comes in|drop|fade/i, `${s.id}: a section is a state, not an event: ${line}`);
    }
    assert.ok(s.lines.length >= 6 && s.lines.length <= 8, `${s.id}: ${s.lines.length} sections`);
    assert.ok(s.lines.filter((l) => /^\[Hook /.test(l)).length >= 2, `${s.id}: the hook must come round at least twice`);
    assert.ok(s.lines.filter((l) => /^\[(Intro|Outro) /.test(l)).length <= 2 && s.lines.filter((l) => /^\[Outro /.test(l)).length <= 1, `${s.id}: one outro at most`);
    assert.ok(s.lines.some((l) => l.includes('{HOOK}')), `${s.id}: never names the hook`);
    if (s.styleNote) assert.deepEqual(findDrift(s.styleNote), []);
  }
});

test('the owner\'s sounds are in the vocabulary', () => {
  const all = [...entries()].map((e) => e.item.text).join(' | ');
  for (const word of ['choir', 'low male choir', 'chopped', 'slurs', 'military snare', 'empty space', 'syncopated', 'triumphant', 'stutter', 'silence', 'unquantized', 'off the grid', 'three-count', 'twitchy', 'head-nod', 'backbeat', 'anthem', 'odd noises']) {
    assert.ok(all.includes(word), `"${word}" is missing from the vocabulary`);
  }
});

test('the owner\'s words that drift in Suno are said another way, never verbatim', () => {
  // research/11: these keep the wrong company in published prompts (funk, rock, brass band, reggae).
  for (const word of ['swagger', 'defiant', 'tuba', 'trombones', 'marching snares', 'a piano riff', 'off-beat stabs', 'boom bap', 'glitchy', 'a baritone choir', 'a bouncy beat', 'funky noises', 'electronic bleeps']) {
    assert.notDeepEqual(findDrift(`a beat with ${word}`), [], `"${word}" should be caught by the guard`);
  }
});

test('the Odd pad is found sounds, never a melody instrument', () => {
  const odd = SOUNDS.find((s) => s.id === 'odd');
  assert.ok(odd.hooks.length >= 24, `${odd.hooks.length} noises`);
  for (const h of odd.hooks) {
    assert.equal(h.kind, 'noise', h.id);
    // "melody", "tuned" and "notes" are what brought keys and bells back on seven takes in ten.
    assert.doesNotMatch(h.text, /melod|tuned|notes?\b|chord|synth|bells?\b|\bkeys?\b|piano/i, h.text);
    assert.ok(h.text.length <= 40, `${h.id}: a noise is named, not described: "${h.text}"`);
  }
  const mangles = shared.TREATMENTS.filter((t) => t.fits.includes('noise'));
  assert.ok(mangles.length >= 8 && mangles.some((t) => /vocod/.test(t.text)) && mangles.some((t) => /reverb/.test(t.text)), `${mangles.length} ways to mangle a noise`);
  const words = [...odd.scenes, ...odd.tempos, ...odd.moods, ...odd.signatures].map((e) => e.text).join(' | ');
  assert.doesNotMatch(words, /stop|trap\b/, 'stopping and starting invites a staged re-entry; "trap" brings the stock bells and piano');
  assert.deepEqual(odd.exclude, ['piano', 'bells']);
  assert.equal(odd.colours.length, 0);
});

test('a sound adds one or two bare nouns to the Exclude list', () => {
  for (const sound of SOUNDS) {
    assert.ok(Array.isArray(sound.exclude) && sound.exclude.length >= 1 && sound.exclude.length <= 2, sound.id);
    for (const term of sound.exclude) assert.match(term, /^[A-Za-z-]+( [A-Za-z-]+)?$/, `${sound.id}: "${term}"`);
  }
});
