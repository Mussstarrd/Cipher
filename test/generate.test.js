'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { generate, SOUNDS, SUNO } = require('../src');
const { findDrift } = require('../src/domain/guard');

const SEEDS = Array.from({ length: 400 }, (_, i) => i * 7919 + 13);
const SOUND_IDS = SOUNDS.map((s) => s.id);

test('same seed, same block; a different seed differs', () => {
  assert.deepEqual(generate({ sound: 'boss', seed: 42 }), generate({ sound: 'boss', seed: 42 }));
  assert.notEqual(generate({ sound: 'boss', seed: 42 }).style, generate({ sound: 'boss', seed: 43 }).style);
  assert.equal(generate({ seed: 'a word' }).seed, generate({ seed: 'a word' }).seed);
});

test('every roll of every sound is clean, short and well-formed', () => {
  for (const sound of ['any', ...SOUND_IDS]) for (const seed of SEEDS) {
    const b = generate({ sound, seed });
    assert.ok(b.qa.ok, `${sound}/${seed}: ${b.qa.errors.join(' | ')}\n${b.style}`);
    assert.deepEqual(b.qa.warnings, [], `${sound}/${seed}: ${b.qa.warnings.join(' | ')}\n${b.style}`);
    assert.ok(b.style.length <= SUNO.styleTarget.maxChars, `${sound}/${seed}: ${b.style.length} characters`);
    const decisions = b.style.split(', ');
    assert.ok(decisions.includes('instrumental'));
    assert.ok(decisions.findIndex((d) => /\d+ BPM/.test(d)) === 1, `${sound}/${seed}: the tempo follows the scene`);
    assert.ok(b.style.indexOf(' as the hook') < 260, `${sound}/${seed}: the hook must sit in the front of the field\n${b.style}`);
    assert.equal(new Set(decisions).size, decisions.length, `${sound}/${seed}: a decision repeats\n${b.style}`);
    assert.ok(b.exclude.split(', ').length <= 13 && /snare rolls/.test(b.exclude) && /jazz/.test(b.exclude) && /funk/.test(b.exclude) && /EDM/.test(b.exclude) && /pop/.test(b.exclude) && /toms/.test(b.exclude) && /guitar/.test(b.exclude), b.exclude);
    assert.ok(/^[A-Z]\w+ [A-Z]\w+$/.test(b.title) && findDrift(b.title).length === 0, b.title);
  }
});

test('a sparse roll is few sounds and says its space; a full roll carries hats and a signature', () => {
  let sparse = 0;
  for (const seed of SEEDS) {
    const b = generate({ sound: 'any', seed });
    if (b.density === 'sparse') {
      sparse++;
      assert.ok(!b.picks.hats && !b.picks.signature && !/hi-hats|hats\b/.test(b.style), b.style);
      assert.ok(/empty space|pockets of silence|negative space|air between|rests for half/.test(b.style), b.style);
    } else {
      assert.ok(b.picks.hats && b.picks.signature, JSON.stringify(b.picks));
    }
  }
  assert.ok(sparse > SEEDS.length * 0.3 && sparse < SEEDS.length * 0.65, `${sparse}/${SEEDS.length} sparse`);
  assert.equal(generate({ sound: 'boss', seed: 1, density: 'sparse' }).density, 'sparse');
});

test('a sampled-voice hook keeps its place in the Exclude list, and can be switched off', () => {
  let vocal = 0;
  for (const seed of SEEDS) {
    const b = generate({ sound: 'any', seed });
    if (b.hook.vocal) { vocal++; assert.match(b.exclude, /^lead vocals, rapping, singing, drum fills/); assert.ok(!/(^|, )vocals(,|$)/.test(b.exclude)); }
    else assert.match(b.exclude, /^vocals, drum fills/);
    assert.equal(generate({ sound: 'any', seed, vocalChops: false }).hook.vocal, false);
  }
  assert.ok(vocal > SEEDS.length * 0.15 && vocal < SEEDS.length * 0.6, `${vocal}/${SEEDS.length} sampled-voice hooks`);
});

test('a treatment always fits its hook: nothing sped-up is slowed, no pad is dry and up front', () => {
  for (const sound of SOUND_IDS) for (const seed of SEEDS) {
    const b = generate({ sound, seed });
    assert.ok(!(/sped-up/.test(b.style) && /slowed until it drags/.test(b.style)), b.style);
    assert.ok(!(/\bpad\b/.test(b.style) && /dry and loud up front/.test(b.style)), b.style);
  }
});

test('"any" reaches all four sounds; the wording varies', () => {
  const sounds = {}, styles = new Set(), hooks = new Set();
  for (const seed of SEEDS) { const b = generate({ seed }); sounds[b.sound.id] = (sounds[b.sound.id] || 0) + 1; styles.add(b.style); hooks.add(b.picks.hook); }
  for (const id of SOUND_IDS) assert.ok(sounds[id] > SEEDS.length * 0.15, `${id}: ${sounds[id]}`);
  assert.ok(styles.size > SEEDS.length * 0.99, `${styles.size} distinct prompts`);
  assert.ok(hooks.size >= 24, `${hooks.size} distinct hooks`);
});

test('unknown sounds are refused with the list of real ones', () => {
  assert.throws(() => generate({ sound: 'polka' }), /Unknown sound "polka".*boss/);
});

test('a military snare never sits beside a brass hook: together they read as a marching band', () => {
  let brass = 0;
  for (let seed = 0; seed < 1500; seed += 1) {
    const b = generate({ sound: 'boss', seed });
    if (!/brass/.test(b.picks.hook)) continue;
    brass += 1;
    assert.doesNotMatch(b.style, /military/, b.style);
  }
  assert.ok(brass > 100, `${brass} brass rolls`);
});

test('a hook that already says how it is processed takes no treatment', () => {
  let treated = 0;
  for (let seed = 0; seed < 400; seed += 1) {
    const b = generate({ sound: 'moody', seed });
    if (['muffled-piano', 'dark-pad', 'choir-wall', 'vox-smear', 'soul-murmur'].includes(b.picks.hook)) { treated += 1; assert.equal(b.picks.treatment, undefined); }
    else assert.ok(b.picks.treatment);
  }
  assert.ok(treated > 50);
});

test('tempos sit in the two zones the hit records use: half-time written 120-170, straight 86-104', () => {
  for (let seed = 0; seed < 800; seed += 1) {
    const b = generate({ seed });
    if (b.halfTime) assert.ok(b.bpm >= 120 && b.bpm <= 170, `${b.sound.id} ${b.bpm} half-time`);
    else assert.ok(b.bpm >= 86 && b.bpm <= 104, `${b.sound.id} ${b.bpm}`);
  }
});

test('the drums are stated as one loop unless the roll is a beat switch, and half the rolls have one section', () => {
  let oneSection = 0;
  const N = 1000;
  for (let seed = 0; seed < N; seed += 1) {
    const b = generate({ seed });
    const isSwitch = /^switch-/.test(b.picks.structure);
    assert.equal(!!b.picks.steady, !isSwitch, b.style);
    assert.equal(/Beat Switch/.test(b.lyrics), isSwitch);
    if (b.picks.structure === 'one-loop') oneSection += 1;
  }
  assert.ok(oneSection > N * 0.38 && oneSection < N * 0.6, `${oneSection}/${N} single-section rolls`);
});

test('about a third of rolls carry one odd percussion sound', () => {
  let perc = 0;
  const N = 1000;
  for (let seed = 0; seed < N; seed += 1) if (generate({ seed }).picks.perc) perc += 1;
  assert.ok(perc > N * 0.27 && perc < N * 0.43, `${perc}/${N}`);
});
