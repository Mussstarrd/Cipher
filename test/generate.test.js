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
    assert.ok(b.style.indexOf(' as the hook') < 400, `${sound}/${seed}: the hook must sit in the front of the field\n${b.style}`);
    assert.equal(new Set(decisions).size, decisions.length, `${sound}/${seed}: a decision repeats\n${b.style}`);
    // Exclude is at most six bare nouns (version 4): the voice terms, the two devices the owner keeps hearing, the sound's own.
    assert.ok(b.exclude.split(', ').length <= 6 && /, DJ scratches, drum fills/.test(b.exclude) && !/jazz|EDM|risers|snare rolls|country/.test(b.exclude), b.exclude);
    assert.ok(/^[A-Z]\w+ [A-Z]\w+$/.test(b.title) && findDrift(b.title).length === 0, b.title);
  }
});

test('a sparse roll is few sounds and says its space; a bare roll is a short prompt of drums, bass and the hook; a full roll carries hats', () => {
  let sparse = 0, bare = 0;
  for (const seed of SEEDS) {
    const b = generate({ sound: 'any', seed });
    assert.equal(b.picks.density, b.density);
    if (b.density === 'full') {
      // The hats and the signature yield only in a roll that is already long; a splice or the Odd pad's second noise takes the signature's place.
      assert.ok(b.picks.hats || b.style.length > 560, JSON.stringify(b.picks));
      // (A long signature gives way a little sooner: one of 66 characters will not fit a 554-character roll.)
      assert.ok(b.picks.signature || b.picks.splice || b.style.length > 545 || b.sound.id === 'odd', JSON.stringify(b.picks));
      continue;
    }
    assert.ok(!b.picks.hats && !b.picks.signature && !/hi-hats|hats\b/.test(b.style), b.style);
    if (b.density === 'sparse') { sparse++; assert.ok(/empty space|air around every hit|negative space|air between|rests for half/.test(b.style), b.style); continue; }
    bare++;
    assert.match(b.style, /minimal|only three elements|only drums and bass/, b.style);
    for (const slot of ['perc', 'snarePitch', 'emotion', 'voice', 'steady', 'splice']) assert.equal(b.picks[slot], undefined, `${slot} in a bare roll\n${b.style}`);
    assert.ok(!(b.picks.timing && b.picks.feel), `a bare roll carries one rhythm phrase\n${b.style}`);
    assert.ok(b.style.length < 560 && b.style.split(', ').length <= 15, `${b.style.length}\n${b.style}`);
  }
  assert.ok(sparse > SEEDS.length * 0.25 && sparse < SEEDS.length * 0.55, `${sparse}/${SEEDS.length} sparse`);
  assert.ok(bare > SEEDS.length * 0.08 && bare < SEEDS.length * 0.25, `${bare}/${SEEDS.length} bare`);
  assert.equal(generate({ sound: 'boss', seed: 1, density: 'sparse' }).density, 'sparse');
  // The owner (2026-12-19) asked for Odd and Twitch to be more minimal: about three rolls in ten there are bare.
  for (const sound of SOUND_IDS) {
    let n = 0, chars = 0, full = 0;
    for (const seed of SEEDS) {
      if (generate({ sound, seed }).density === 'bare') n += 1;
      const b = generate({ sound, seed, density: 'bare' });
      assert.ok(b.qa.ok && b.density === 'bare', b.qa.errors.join(' | '));
      chars += b.style.length;
      full += generate({ sound, seed, density: 'full' }).style.length;
    }
    assert.ok(chars < full - 90 * SEEDS.length, `${sound}: bare ${Math.round(chars / SEEDS.length)} against full ${Math.round(full / SEEDS.length)}`);
    // (Anomaly is the praised take's density on every roll: bare only when asked.)
    const [low, high] = ['odd', 'twitch'].includes(sound) ? [0.22, 0.38] : sound === 'anomaly' ? [0, 0] : [0.05, 0.16];
    assert.ok(n >= SEEDS.length * low && n <= SEEDS.length * high, `${sound}: ${n}/${SEEDS.length} bare`);
    assert.ok(chars / SEEDS.length < 490, `${sound}: a bare Style averages ${Math.round(chars / SEEDS.length)} characters`);
  }
});

test('a sampled voice keeps its place in the Exclude list, and can be switched off', () => {
  let vocal = 0;
  for (const seed of SEEDS) {
    const b = generate({ sound: 'any', seed });
    if (b.hook.vocal || (b.splice && b.splice.vocal)) { vocal++; assert.match(b.exclude, /^lead vocals, rapping, DJ scratches, drum fills/); assert.ok(!/(^|, )vocals(,|$)/.test(b.exclude)); }
    // (Anomaly keeps the Exclude of the take it is cut from, which had no "humming".)
    else assert.match(b.exclude, b.sound.id === 'anomaly' ? /^vocals, DJ scratches, drum fills, piano, bells, cowbell$/ : /^vocals, humming, DJ scratches, drum fills/);
    const off = generate({ sound: 'any', seed, vocalChops: false, splice: true });
    assert.equal(off.hook.vocal, false);
    assert.ok(!off.splice.vocal, off.picks.splice);
  }
  assert.ok(vocal > SEEDS.length * 0.15 && vocal < SEEDS.length * 0.6, `${vocal}/${SEEDS.length} sampled voices`);
});

test('a treatment always fits its hook: nothing sped-up is slowed, no pad is dry and up front', () => {
  for (const sound of SOUND_IDS) for (const seed of SEEDS) {
    const b = generate({ sound, seed });
    assert.ok(!(/sped-up/.test(b.style) && /slowed until it drags/.test(b.style)), b.style);
    assert.ok(!(/\bpad\b/.test(b.style) && /dry and loud up front/.test(b.style)), b.style);
  }
});

test('"any" reaches every sound; the wording varies', () => {
  const sounds = {}, styles = new Set(), hooks = new Set();
  for (const seed of SEEDS) { const b = generate({ seed }); sounds[b.sound.id] = (sounds[b.sound.id] || 0) + 1; styles.add(b.style); hooks.add(b.picks.hook); }
  for (const id of SOUND_IDS) assert.ok(sounds[id] > SEEDS.length * 0.06, `${id}: ${sounds[id]}`);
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
    if (['muffled-piano', 'dark-pad', 'choir-wall', 'vox-smear', 'soul-murmur', 'far-strings'].includes(b.picks.hook)) { treated += 1; assert.equal(b.picks.treatment, undefined); }
    else assert.ok(b.picks.treatment);
  }
  assert.ok(treated > 50);
});

test('tempo: the owner\'s baseline (85-95, or 170-190 written half-time) on most rolls of every sound, the hit-record zones on the rest', () => {
  const N = 800;
  for (const sound of SOUND_IDS) {
    let baseline = 0;
    for (let seed = 0; seed < N; seed += 1) {
      const b = generate({ sound, seed });
      if (b.halfTime) assert.ok(b.bpm >= 120 && b.bpm <= 190, `${b.sound.id} ${b.bpm} half-time`);
      else assert.ok(b.bpm >= 85 && b.bpm <= ({ odd: 104, twitch: 108 }[sound] || 95), `${b.sound.id} ${b.bpm}`);
      if ((!b.halfTime && b.bpm <= 95) || b.bpm >= 170) baseline += 1;
      assert.match(b.style, new RegExp(`, ${b.bpm} BPM${b.halfTime ? ' half-time' : ''}, `));
    }
    // (Anomaly has one tempo zone: the praised take's.)
    if (sound === 'anomaly') assert.equal(baseline, N);
    else assert.ok(baseline > N * 0.58 && baseline < N * 0.78, `${sound}: ${baseline}/${N} on the baseline`);
  }
});

test('a sample hook says what the sample feels like, and a sampled voice says whose it is', () => {
  const voices = new Set(), emotions = new Set();
  let samples = 0, eligible = 0, missing = 0;
  for (const sound of SOUND_IDS) for (let seed = 0; seed < 400; seed += 1) {
    const b = generate({ sound, seed });
    const hook = SOUNDS.find((s) => s.id === sound).hooks.find((h) => h.id === b.picks.hook);
    const isSample = hook.kind === 'sample' || hook.kind === 'sped' || !!hook.voice;
    // A bare roll says neither; on Twitch the feeling is an extra, and anywhere it gives way in a roll that is already long.
    if (b.density === 'bare') assert.ok(!b.picks.emotion && !b.picks.voice, b.style);
    else assert.ok(isSample || !b.picks.emotion, b.style);
    if (isSample && b.density !== 'bare') { eligible += 1; if (!b.picks.emotion) missing += 1; }
    assert.equal(!!b.picks.voice, !!hook.voice && b.density !== 'bare', b.style);
    if (!b.picks.emotion) { assert.doesNotMatch(b.style, /the sample (is|sounds)/); continue; }
    samples += 1;
    assert.match(b.style, hook.voice ? / as the hook, the sample is .+ sounding / : / as the hook, the sample sounds /, b.style);
    emotions.add(b.picks.emotion);
    if (b.picks.voice) voices.add(b.picks.voice);
  }
  assert.ok(samples > 400 && voices.size >= 10 && emotions.size >= 10, `${samples} samples, ${voices.size} voices, ${emotions.size} feelings`);
  assert.ok(missing < eligible * 0.2, `${missing}/${eligible} samples gave their feeling up for length`);
});

test('the hook and the snare do not sit in the same place every time', () => {
  const N = 1200;
  let high = 0, low = 0, stated = 0, snareHigh = 0, snareLow = 0;
  const shared = require('../src/data/shared');
  for (let seed = 0; seed < N; seed += 1) {
    const b = generate({ seed });
    const hook = SOUNDS.find((s) => s.id === b.sound.id).hooks.find((h) => h.id === b.picks.hook);
    const fixed = !!hook.voice || shared.STATES_REGISTER.test(hook.text);
    // (The Anomaly pad says nothing about where its hook sits, like the take it is cut from.)
    if (b.sound.id === 'anomaly') { assert.ok(!b.picks.register && !b.picks.snarePitch, b.style); continue; }
    // (The register is given up only in the very rare roll whose fixed parts alone run long.)
    if (b.style.length > 560) assert.ok(!fixed || !b.picks.register, b.style);
    else assert.equal(!!b.picks.register, !fixed, b.style);
    if (b.picks.register) {
      const text = shared.REGISTERS.find((r) => r.id === b.picks.register).text;
      assert.ok(b.style.includes(`${hook.text} ${text} as the hook`), b.style);
      // A hook pitched up is never also slowed and pitched down.
      if (/^(up-octave|high-thin)$/.test(b.picks.register)) { high += 1; assert.notEqual(b.picks.treatment, 'screwed', b.style); }
      if (/^(down-octave|low-heavy)$/.test(b.picks.register)) low += 1;
    } else if (!hook.voice) stated += 1;
    if (b.picks.snarePitch) {
      assert.match(b.style, /(snare|clap|crack|hit) tuned (high|low)/, b.style);
      if (/^high/.test(b.picks.snarePitch)) snareHigh += 1; else snareLow += 1;
    }
  }
  assert.ok(high > N * 0.15, `${high}/${N} hooks pitched up`);
  assert.ok(low > N * 0.1 && low + stated < N * 0.55, `${low} pitched down, ${stated} with a register of their own`);
  // (One pad in ten, Anomaly, names no snare tuning.)
  assert.ok(snareHigh > N * 0.17 && snareLow > N * 0.17 && snareHigh + snareLow < N * 0.82, `${snareHigh} high, ${snareLow} low`);
});

test('every roll names a tonic, and the twelve keys all come up', () => {
  const tonics = new Set();
  for (let seed = 0; seed < 400; seed += 1) {
    const b = generate({ seed });
    if (['odd', 'twitch'].includes(b.sound.id)) { assert.doesNotMatch(b.style, /\b(minor|major) key\b/, b.style); continue; } // the found-sound pads write no key
    assert.match(b.style, new RegExp(`\\b${b.tonic.replace('#', '\\#')} (minor|major) key\\b`), b.style);
    tonics.add(b.tonic);
  }
  assert.equal(tonics.size, 12);
});

test('every roll says what the head nods to, straight after the tempo, and nothing moves a pinned snare', () => {
  const shared = require('../src/data/shared');
  const nods = new Set();
  let pinned = 0;
  for (const sound of SOUND_IDS) for (let seed = 0; seed < 500; seed += 1) {
    const b = generate({ sound, seed });
    // (A roll with the Anomaly DNA has no nod line: the praised take had none.)
    if (b.dna) { assert.equal(b.picks.nod, undefined, b.style); continue; }
    const nod = shared.NODS.find((n) => n.id === b.picks.nod);
    assert.ok(nod, b.style);
    // (An off-grid roll says its timing first, straight after the BPM.)
    assert.equal(b.style.split(', ')[b.picks.timing ? 4 : 3], nod.text, b.style);
    nods.add(nod.id);
    if ((nod.tags || []).includes('backbeat')) { pinned += 1; assert.ok(!['late-snare', 'drag-snap'].includes(b.picks.timing), b.style); }
  }
  assert.equal(nods.size, shared.NODS.length);
  assert.ok(pinned > 500, `${pinned} rolls pin the snare`);
});

test('an anthem is a full roll with a big hook that opens on the hook, and comes up by itself now and then', () => {
  const shared = require('../src/data/shared');
  const lines = new Set(), sounds = new Set();
  for (let seed = 0; seed < 600; seed += 1) {
    const b = generate({ seed, anthem: true });
    assert.ok(b.qa.ok && b.anthem && b.density === 'full', b.style);
    const sound = SOUNDS.find((s) => s.id === b.sound.id);
    assert.ok(sound.anthemShare > 0, `${sound.id} does not carry an anthem`);
    assert.ok(sound.hooks.find((h) => h.id === b.picks.hook).big, `${b.picks.hook} is not a big hook`);
    const anthem = shared.ANTHEMS.find((a) => a.id === b.picks.anthem);
    const decisions = b.style.split(', ');
    assert.equal(decisions[decisions.indexOf('instrumental') - 1], anthem.text, b.style);
    assert.equal(b.picks.feel, undefined, 'an anthem carries no second rhythmic idea');
    // A grieving sample or a far-away hook under slow drums is a funeral, not an anthem.
    assert.doesNotMatch(b.style, /mournful|lament|weary|haunting|eerie and hollow|aching|cold and detached|distant/, b.style);
    // A loop roll has no Lyrics; with sections, an anthem opens on its hook.
    if (b.form === 'loop') assert.equal(b.lyrics, ''); else assert.match(b.lyrics, /^\[Instrumental\]\n\n\[Hook \| /, b.lyrics);
    assert.notEqual(b.form, 'switch');
    assert.match(require('../src').format.formatBlock(b), / anthem \| /);
    lines.add(anthem.id); sounds.add(sound.id);
  }
  assert.equal(lines.size, shared.ANTHEMS.length);
  assert.ok(sounds.size >= 3);
  assert.equal(generate({ sound: 'boss', seed: 3, anthem: true, vocalChops: false }).hook.vocal, false);
  // Left alone: about one roll in five of Boss and Triumph, none of Moody or Odd, none when sparse or switched off.
  const share = (options) => { let n = 0; for (let seed = 0; seed < 1000; seed += 1) if (generate({ ...options, seed }).anthem) n += 1; return n / 1000; };
  for (const sound of ['boss', 'triumph']) { const s = share({ sound }); assert.ok(s > 0.14 && s < 0.26, `${sound}: ${s}`); }
  for (const options of [{ sound: 'moody' }, { sound: 'odd' }, { sound: 'boss', density: 'sparse' }, { sound: 'boss', density: 'bare' }, { sound: 'boss', anthem: false }]) assert.equal(share(options), 0, JSON.stringify(options));
  for (let seed = 0; seed < 300; seed += 1) { const b = generate({ sound: 'boss', seed }); if (b.anthem) assert.equal(b.picks.feel, undefined); assert.equal(!!b.picks.anthem, b.anthem); }
});

test('the Odd pad: a mangled found sound for a hook, a second noise or a splice beside it, no key, no keys or bells', () => {
  let second = 0, eligible = 0, sections = 0, long = 0, splice = 0, stabs = 0;
  const hooks = new Set(), mangles = new Set();
  const shared = require('../src/data/shared');
  const N = 800;
  for (let seed = 0; seed < N; seed += 1) {
    const b = generate({ sound: 'odd', seed });
    assert.ok(b.qa.ok, b.qa.errors.join(' | '));
    // The second noise answers the hook unless the roll is bare or a splice is its second voice.
    if (b.density !== 'bare' && !b.picks.splice) { eligible += 1; if (b.picks.perc) second += 1; } else assert.equal(b.picks.perc, undefined, b.style);
    if (b.picks.splice) { splice += 1; if (/^(guitar-stabs|muted-stabs|guitar-chops)$/.test(b.picks.splice)) stabs += 1; }
    if (b.form !== 'loop') sections += 1;
    // Every Odd take stopped at about 50 seconds (2026-12-16): the long form states ten sections of eight bars.
    if (b.picks.structure === 'long-loop') { long += 1; assert.equal(b.lyrics.match(/8 bars/g).length, 10, b.lyrics); }
    assert.equal(b.picks.emotion, undefined, b.style);
    assert.equal(b.picks.colour, undefined, b.style);
    assert.doesNotMatch(b.style, /\b(minor|major) key\b|melod|piano|bells?\b|\bkeys\b|chord/, b.style);
    assert.match(b.exclude, /, piano, bells$/);
    assert.equal(b.sliders.weirdness, 65);
    hooks.add(b.picks.hook);
    // The rare over-long roll gives its treatment up; every other one says what is done to the noise.
    if (b.picks.treatment) { mangles.add(b.picks.treatment); assert.ok(shared.TREATMENTS.find((t) => t.id === b.picks.treatment).fits.includes('noise'), b.style); }
  }
  assert.ok(second > eligible * 0.9, `${second}/${eligible} carry the second noise`);
  assert.ok(long > sections * 0.28 && long < sections * 0.5, `${long}/${sections} rolls with sections take the long form`);
  // The owner (2026-12-19): "sparse and spotlighted ... guitar riff hits" on Odd: about a third of rolls, nearly all of them the stabs.
  assert.ok(splice > N * 0.25 && splice < N * 0.45 && stabs > splice * 0.6, `${splice}/${N} splices, ${stabs} guitar stabs`);
  for (const sound of SOUND_IDS.filter((id) => id !== 'odd')) for (let seed = 0; seed < 200; seed += 1) assert.notEqual(generate({ sound, seed }).picks.structure, 'long-loop');
  assert.ok(hooks.size >= 24 && mangles.size >= 8, `${hooks.size} noises, ${mangles.size} ways to mangle one`);
  assert.equal(generate({ sound: 'odd', seed: 1, vocalChops: false }).hook.vocal, false);
});

test('the Radio pad is sweet: no grieving sample, no military snare, its own feelings, more beat switches', () => {
  let switches = 0, own = 0, samples = 0;
  const N = 800;
  for (let seed = 0; seed < N; seed += 1) {
    const b = generate({ sound: 'radio', seed });
    assert.ok(b.qa.ok, b.qa.errors.join(' | '));
    assert.doesNotMatch(b.style, /mournful|lament|weary|eerie and hollow|cold and detached|military/, b.style);
    assert.match(b.exclude, /, ballad, ambient$/);
    if (b.form === 'switch') switches += 1;
    if (b.picks.emotion) { samples += 1; if (['longing', 'tender', 'sultry'].includes(b.picks.emotion)) own += 1; }
  }
  assert.ok(switches > N * 0.12 && switches < N * 0.28, `${switches}/${N} beat switches`);
  let plain = 0;
  for (let seed = 0; seed < N; seed += 1) if (generate({ sound: 'boss', seed }).form === 'switch') plain += 1;
  assert.ok(switches > plain * 1.4, `${switches} against ${plain} on Boss`);
  assert.ok(own > samples * 0.2, `${own}/${samples} samples carry a feeling of the pad's own`);
  // Those feelings are for this pad only.
  for (const sound of ['boss', 'triumph', 'dark', 'moody']) for (let seed = 0; seed < 300; seed += 1) assert.ok(!['longing', 'tender', 'sultry'].includes(generate({ sound, seed }).picks.emotion));
});

test('the model is v6.1, and the wild one for the Odd pad, unless the roll is told otherwise', () => {
  for (const sound of SOUND_IDS) assert.equal(generate({ sound, seed: 1 }).settings.model, sound === 'odd' ? 'v6.1-wild' : 'v6.1');
  assert.match(require('../src').format.formatBlock(generate({ sound: 'odd', seed: 1 })), /SETTINGS: Advanced Song \| Model v6\.1-wild \| Instrumental (On|Off)\n/);
  // The same prompt on the other model: the one comparison that costs no second paste.
  const [regular, wild] = [generate({ sound: 'boss', seed: 1 }), generate({ sound: 'boss', seed: 1, model: 'wild' })];
  assert.equal(wild.settings.model, 'v6.1-wild');
  assert.deepEqual([wild.style, wild.lyrics, wild.exclude], [regular.style, regular.lyrics, regular.exclude]);
  assert.equal(generate({ sound: 'odd', seed: 1, model: 'default' }).settings.model, 'v6.1');
});

test('every roll moves one of three ways: straight says no timing, twitchy and waltz say theirs straight after the BPM', () => {
  const shared = require('../src/data/shared');
  const count = { straight: 0, twitchy: 0, waltz: 0 };
  const N = 1400;
  let waltzPerc = 0, threes = 0;
  for (let seed = 0; seed < N; seed += 1) {
    const b = generate({ seed });
    count[b.rhythm] += 1;
    assert.equal(b.picks.rhythm, b.rhythm);
    assert.equal(b.drums, b.rhythm === 'straight' ? 'plain' : 'busy');
    if (b.rhythm === 'straight') { assert.equal(b.picks.timing, undefined, b.style); continue; }
    const timing = shared.TIMINGS.find((t) => t.id === b.picks.timing);
    assert.ok(timing && timing.rhythm === b.rhythm, `${b.rhythm}: ${b.picks.timing}`);
    assert.ok(/\d+ BPM/.test(b.style.split(', ')[1]));
    assert.equal(b.style.split(', ')[2], timing.text, b.style);
    if (b.rhythm === 'waltz') { assert.match(timing.text, /three|third/); if (b.picks.perc) { waltzPerc += 1; if (b.picks.perc === 'threes') threes += 1; } }
  }
  // The owner (2026-12-19): "Everything is Uber quantized now where's my syncopation". Straight is the exception.
  assert.ok(count.straight > N * 0.08 && count.straight < N * 0.2, JSON.stringify(count));
  assert.ok(count.twitchy > N * 0.5 && count.twitchy < N * 0.72, JSON.stringify(count));
  assert.ok(count.waltz > N * 0.17 && count.waltz < N * 0.33, JSON.stringify(count));
  assert.ok(threes > waltzPerc * 0.4, `${threes}/${waltzPerc} waltz percussion counts in threes`);
  // Asked for, a rhythm is given on every sound that can carry it; Twitch and Rebel are never straight.
  for (const sound of SOUND_IDS) for (const rhythm of ['straight', 'twitchy', 'waltz']) for (let seed = 0; seed < 60; seed += 1) {
    const b = generate({ sound, seed, rhythm });
    assert.ok(b.qa.ok, b.qa.errors.join(' | '));
    if (['twitch', 'rebel', 'anomaly'].includes(sound) && rhythm === 'straight') assert.notEqual(b.rhythm, 'straight'); else assert.equal(b.rhythm, rhythm);
  }
  assert.doesNotMatch(generate({ seed: 1 }).style + JSON.stringify(shared.FEELS), /dead on the grid/);
});

test('the form: a loop roll has the Instrumental switch on and no Lyrics; a roll with sections has cues of a few words', () => {
  const { formatBlock } = require('../src').format;
  const count = { loop: 0, sections: 0, switch: 0 };
  const N = 1000;
  for (let seed = 0; seed < N; seed += 1) {
    const b = generate({ seed });
    count[b.form] += 1;
    assert.equal(b.picks.form, b.form);
    assert.match(b.exclude, /(^|, )(lead )?vocals(,|$)/);
    // The drums are stated as one loop unless the roll is a beat switch or bare (or already long).
    if (b.form === 'switch' || b.density === 'bare') assert.equal(b.picks.steady, undefined, b.style);
    else assert.ok(b.picks.steady || b.dna || b.style.length > 560, b.style);
    assert.equal(/switches halfway/.test(b.style), b.form === 'switch', b.style);
    if (b.form === 'loop') {
      // Suno hides the Lyrics box when Instrumental is on: nothing to paste, and no live voice.
      assert.equal(b.settings.instrumental, true);
      assert.equal(b.lyrics, '');
      assert.equal(b.picks.structure, undefined);
      assert.match(formatBlock(b), /Instrumental On[\s\S]*LYRICS: none/);
      continue;
    }
    assert.equal(b.settings.instrumental, false);
    assert.equal(/Beat Switch/.test(b.lyrics), b.form === 'switch');
    const sections = b.lyrics.split('\n\n');
    assert.ok(sections.length >= 8 && sections.length <= 12, `${sections.length} lines\n${b.lyrics}`);
    assert.equal(sections[0], '[Instrumental]');
    assert.equal(sections[sections.length - 1], '[End]');
    // A cue is a few words with no comma: long bracket text is what gets sung. None names a voice.
    // A written-out song says the same thing on lines of their own under the section tag.
    for (const section of sections.slice(1, -1)) {
      const tag = section.match(/^\[(Intro|Verse [123]|Hook|Bridge|Beat Switch|Outro) \| ([^,\]]+)\]$/);
      const written = section.match(/^\[(Intro|Verse [123]|Hook|Outro)\]((?:\n\[[^,\]|]+\]){1,3})$/);
      assert.equal(!!written, b.picks.structure === 'full-song', section);
      const cues = tag ? [tag[2]] : written ? written[2].trim().split('\n').map((l) => l.slice(1, -1)) : null;
      assert.ok(cues && cues.every((cue) => cue.split(' ').length <= 6), section);
    }
    assert.doesNotMatch(b.lyrics, /choir|chant|vocal|voice|shout|opera|sing|song|hum|instrumental,/i, b.lyrics);
    assert.doesNotMatch(b.lyrics, /\{HOOK\}|\{BEAT\}|[()]/);
  }
  // The owner (2026-12-25): loop takes came back as "50 second tracks ... a sample pack". One roll in four, not one in two.
  assert.ok(count.loop > N * 0.15 && count.loop < N * 0.3, JSON.stringify(count));
  assert.ok(count.sections > N * 0.58 && count.sections < N * 0.78, JSON.stringify(count));
  assert.ok(count.switch > N * 0.06 && count.switch < N * 0.2, JSON.stringify(count));
});

test('one seed gives the same Styles in the loop and the sections form, and the tags say how the beat moves', () => {
  for (const sound of SOUND_IDS) for (let seed = 0; seed < 120; seed += 1) {
    const [loop, sections] = ['loop', 'sections'].map((changes) => generate({ sound, seed, changes }));
    assert.deepEqual([loop.form, sections.form], ['loop', 'sections']);
    assert.deepEqual([loop.style, loop.exclude, loop.sliders, loop.title], [sections.style, sections.exclude, sections.sliders, sections.title]);
    assert.ok(loop.lyrics === '' && sections.lyrics.length > 80);
  }
  // The owner (2026-12-19): "verbally or lyrically structure these ... minimalistic and twitchy and offbeat but on beat and waltz cadence".
  const cue = (options) => generate({ sound: 'twitch', seed: 7, changes: 'sections', ...options });
  let said = 0;
  for (let seed = 0; seed < 200; seed += 1) {
    const b = generate({ sound: 'twitch', seed, changes: 'sections', density: 'bare' });
    if (/minimal (off-kilter|three-count) drums/.test(b.lyrics)) said += 1;
    assert.equal(/three-count/.test(b.lyrics), /three-count/.test(b.lyrics) && b.rhythm === 'waltz');
  }
  assert.ok(said > 150, `${said}/200 bare Twitch structures say minimal and how the drums move`);
  assert.doesNotMatch(cue({ density: 'full', rhythm: 'twitchy' }).lyrics, /minimal/);
  assert.match(generate({ sound: 'boss', seed: 2, changes: 'sections', rhythm: 'straight', density: 'full' }).lyrics, /steady drums|full beat/);
});

test('some busy rolls outside the Odd pad carry one odd percussion sound: the timing phrase now says most of it', () => {
  let perc = 0, rolls = 0;
  for (let seed = 0; seed < 1400; seed += 1) {
    const b = generate({ seed, drums: 'busy' });
    if (b.sound.id === 'odd') continue;
    rolls += 1;
    if (b.picks.perc) perc += 1;
  }
  // (Fewer than before version 4: a bare roll and a roll with a splice carry none.)
  assert.ok(perc > rolls * 0.06 && perc < rolls * 0.3, `${perc}/${rolls}`);
});

// The owner (2026-12-15): "Anything that isn't soulful is just dark and angry."
const GRIM_WORDS = /\b(dark|darkened|cold|menacing|menace|sinister|ominous|tense|eerie|brooding|coiled|furious|warning)\b/;
const GRIM_MOODS = new Set(SOUNDS.flatMap((s) => s.moods.filter((m) => (m.tags || []).includes('grim')).map((m) => m.id)));

test('a roll is dark-worded only when its mood is: most rolls of every pad say something else', () => {
  const N = 1500;
  const expected = { boss: [0.03, 0.15], triumph: [0, 0], dark: [0.22, 0.42], moody: [0.14, 0.32], odd: [0.09, 0.25], radio: [0, 0], twitch: [0, 0], slab: [0, 0], rebel: [0, 0], anomaly: [0, 0] };
  for (const sound of SOUND_IDS) {
    let grim = 0;
    for (let seed = 0; seed < N; seed += 1) {
      const b = generate({ sound, seed });
      if (GRIM_MOODS.has(b.picks.mood)) grim += 1;
      else assert.ok(!GRIM_WORDS.test(b.style), `${sound}/${seed}: a dark word beside "${b.picks.mood}"\n${b.style}`);
    }
    const [low, high] = expected[sound];
    assert.ok(grim >= N * low && grim <= N * high, `${sound}: ${grim}/${N} grim rolls`);
  }
});

test('a pad that is not soul has many moods, and no single one takes over', () => {
  for (const sound of ['boss', 'dark', 'moody', 'odd']) {
    const seen = new Map();
    for (let seed = 0; seed < 1200; seed += 1) {
      const mood = generate({ sound, seed }).picks.mood;
      seen.set(mood, (seen.get(mood) || 0) + 1);
    }
    assert.ok(seen.size >= 8, `${sound}: ${seen.size} moods`);
    assert.ok(Math.max(...seen.values()) < 1200 * 0.25, `${sound}: ${JSON.stringify([...seen])}`);
  }
});

// The owner (2026-12-15) still hears "constant transitional rolling drums and snares".
const EXTRA_HITS = /military|ghost tap|second tap|triplet bursts|skittering|stutter-step|doubles up|twitchy|stumbles|jumps in early|drags late|catches up/;

test('straight rolls have plain drums: one hit per drum, no bursts or stumbles, no odd percussion', () => {
  let plain = 0;
  for (const seed of SEEDS) {
    const b = generate({ seed });
    assert.ok(['plain', 'busy'].includes(b.drums) && b.picks.drums === b.drums);
    if (b.drums === 'plain') plain += 1;
    for (const sound of SOUND_IDS.filter((id) => !['twitch', 'rebel', 'anomaly'].includes(id))) {
      const p = generate({ sound, seed, drums: 'plain' });
      assert.deepEqual([p.drums, p.rhythm], ['plain', 'straight']);
      assert.ok(!EXTRA_HITS.test(p.style), `${sound}/${seed}\n${p.style}`);
      assert.ok(sound === 'odd' || !p.picks.perc, `${sound}/${seed}: odd percussion on a plain roll`);
      assert.ok(p.picks.nod && p.picks.kick && p.picks.snare);
      assert.equal(generate({ sound, seed, drums: 'busy' }).drums, 'busy');
    }
  }
  assert.ok(plain > SEEDS.length * 0.07 && plain < SEEDS.length * 0.24, `${plain}/${SEEDS.length} plain`);
  let extra = 0;
  for (const seed of SEEDS) if (EXTRA_HITS.test(generate({ seed, drums: 'busy' }).style)) extra += 1;
  assert.ok(extra > SEEDS.length * 0.45, `${extra}/${SEEDS.length} busy rolls ask for extra hits`);
});

// The owner (2026-12-18): "a twitchy, offbeat but on beat again, syncopated anomaly rendition" of one record.
// On the first takes: kick runs on the fourth beat of the fourth bar, and voice samples. Then (2026-12-19): no
// samples at all, "phonk experimental syncopated ... sparse rusty pipes and dripping water in a sewer twisted
// and morphed into a hypnotic beat".
test('the Twitch pad: a found sound twisted into a low hypnotic loop, sparse or bare, never straight, a timing phrase and an edit on every roll', () => {
  const shared = require('../src/data/shared');
  const twitch = SOUNDS.find((s) => s.id === 'twitch');
  const KICK_RUNS = /kick jumps in early|double kick|stumbles into|kick skips|doubles up|kicks in tight pairs|stutter-step|trips over itself/;
  const SAMPLES = /sampl|chop|\brecords?\b|\b(vocals?|voices?|choirs?|chants?|opera|shouts?|sung|sing(s|ing|er)?)\b/i;
  const N = 1000;
  let leaveAndReturn = 0, extraHits = 0, sparse = 0, bare = 0, registers = 0, splice = 0, stabs = 0, hypnotic = 0, pipesOrDrips = 0, down = 0, samePattern = 0, steady = 0, feel = 0;
  const timings = new Set(), edits = new Set(), hooks = new Set();
  for (let seed = 0; seed < N; seed += 1) {
    const b = generate({ sound: 'twitch', seed });
    assert.ok(b.qa.ok, b.qa.errors.join(' | '));
    assert.equal(b.drums, 'busy');
    assert.ok(b.picks.timing, `no timing phrase\n${b.style}`);
    assert.equal(b.style.split(', ')[2], shared.TIMINGS.find((t) => t.id === b.picks.timing).text, b.style);
    timings.add(b.picks.timing);
    if (['drag-snap', 'lean-catch', 'third-early'].includes(b.picks.timing)) leaveAndReturn += 1;
    // Nothing describes kicks bunching up into the beat; nothing is a sample, a chop, a record or a voice.
    assert.doesNotMatch(b.style, KICK_RUNS);
    assert.doesNotMatch(b.style, SAMPLES);
    assert.doesNotMatch(b.lyrics, SAMPLES);
    assert.doesNotMatch(b.style, /\b(minor|major) key\b|\btrap\b/);
    assert.equal(b.hook.vocal, false);
    assert.equal(b.picks.emotion, undefined);
    assert.equal(b.exclude, 'vocals, humming, DJ scratches, drum fills, piano, bells');
    // The owner (2026-12-19): "super high-pitched", a plucked wire, and too dark.
    assert.ok([undefined, 'natural', 'down-octave', 'low-heavy'].includes(b.picks.register), b.style);
    assert.doesNotMatch(b.style, /pitched up|high and thin|metallic|different pitches|clang|squeal|rattl|hiss/);
    assert.doesNotMatch(b.style, /phonk|sewer|industrial|nasty|gritty and heavy/);
    // The edit: how the sound is twisted, straight after the hook, in place of the shared treatment.
    const edit = twitch.edits.find((e) => e.id === b.picks.edit);
    assert.ok(edit && b.style.includes(` as the hook, ${edit.text}, `), b.style);
    assert.equal(b.picks.treatment, undefined);
    edits.add(edit.id);
    hooks.add(b.picks.hook);
    if (b.picks.register) registers += 1; // given up only in the rare roll whose fixed parts alone run long
    if (b.picks.feel) feel += 1; // a bare roll's timing is its one rhythm phrase
    if (b.density === 'sparse') sparse += 1;
    if (b.density === 'bare') bare += 1;
    if (b.picks.splice) { splice += 1; if (/^(guitar-stabs|muted-stabs|guitar-chops)$/.test(b.picks.splice)) stabs += 1; assert.match(b.style, /guitar stabs|pop punk kit/, b.style); }
    if (/hypnotic/.test(b.style)) hypnotic += 1;
    if (b.picks.register !== 'natural') down += 1;
    if (['rusty-pipe', 'sewer-drip'].includes(b.picks.hook)) pipesOrDrips += 1;
    if (EXTRA_HITS.test(b.style)) extraHits += 1;
    if (b.picks.steady) { steady += 1; if (b.picks.steady === 'same-pattern') samePattern += 1; }
    assert.ok(!GRIM_WORDS.test(b.style), b.style);
    assert.equal(b.settings.model, SUNO.models.default);
  }
  assert.ok(leaveAndReturn > N * 0.45, `${leaveAndReturn}/${N} leave the beat and come back`);
  assert.ok(timings.size >= 6 && !timings.has('kick-early') && !timings.has('twitch-kick'), [...timings].join(' '));
  assert.equal(edits.size, twitch.edits.length);
  assert.equal(hooks.size, twitch.hooks.length);
  assert.ok(sparse + bare > N * 0.65 && bare > N * 0.22 && bare < N * 0.38, `${sparse}/${N} sparse, ${bare} bare`);
  assert.ok(hypnotic > N * 0.55, `${hypnotic}/${N} say hypnotic`);
  assert.ok(feel > N * 0.45 && registers > N * 0.97, `${feel}/${N} carry a second rhythm phrase, ${registers} a register`);
  // The owner (2026-12-19): "sparse and spotlighted ... guitar riff hits": about a third of rolls, nearly all of them the stabs.
  assert.ok(splice > N * 0.25 && splice < N * 0.45 && stabs > splice * 0.6, `${splice}/${N} splices, ${stabs} guitar stabs`);
  assert.ok(pipesOrDrips > N * 0.35, `${pipesOrDrips}/${N} are the rusty pipe or the dripping water`);
  assert.ok(down > N * 0.75, `${down}/${N} pitch the hook down`);
  assert.ok(extraHits > N * 0.5, `${extraHits}/${N} ask for extra hits`);
  assert.ok(samePattern > steady * 0.5, `${samePattern}/${steady} say the pattern is the same in every bar`);
  // Twitch is never straight, whatever is asked.
  assert.equal(generate({ sound: 'twitch', seed: 1, drums: 'plain' }).drums, 'busy');
});

// The owner (2026-12-19): Twitch and Odd need the DNA of two records (named in research/12). What carries over
// in words: one blunt figure hammered over and over, the hook and the 808 hitting together, the bass as the lead.
test('the found-sound pads carry the reference records\' DNA on about a third of rolls, and no other pad does', () => {
  const N = 1500;
  const carries = (b) => b.picks.bass === 'lead-bassline' || b.picks.edit === 'blunt-figure' || b.picks.treatment === 'blunt-figure' || b.picks.signature === 'hook-808-together';
  for (const sound of SOUND_IDS) {
    let n = 0, bassline = 0, figure = 0;
    for (let seed = 0; seed < N; seed += 1) {
      const b = generate({ sound, seed });
      if (carries(b)) n += 1;
      if (b.picks.bass === 'lead-bassline') { bassline += 1; assert.match(b.style, /, a thick 808 bassline that is the lead and carries the tune, /); }
      if (b.picks.edit === 'blunt-figure' || b.picks.treatment === 'blunt-figure') { figure += 1; assert.match(b.style, / as the hook, hammered out as one blunt four-hit figure over and over, /); }
    }
    if (['twitch', 'odd'].includes(sound)) assert.ok(n > N * 0.2 && n < N * 0.45 && bassline > N * 0.1 && figure > N * 0.06, `${sound}: ${n} ${bassline} ${figure}`);
    // (Anomaly is a found-sound pad too: it may hammer its noise into the blunt figure, and nothing else.)
    else if (sound === 'anomaly') assert.ok(bassline === 0 && n === figure, `${sound}: ${n} ${bassline} ${figure}`);
    else assert.equal(n, 0, sound);
  }
  // One of the two records sits near 106 BPM: Twitch walks at that pace now and then.
  let stride = 0;
  for (let seed = 0; seed < N; seed += 1) { const b = generate({ sound: 'twitch', seed }); if (b.picks.tempo === 'twitch-stride') { stride += 1; assert.ok(b.bpm >= 100 && b.bpm <= 108 && !b.halfTime); } }
  assert.ok(stride > N * 0.08 && stride < N * 0.2, `${stride}/${N} at a stride`);
});

test('a sound can switch a shared entry off with a bias of zero', () => {
  const twitch = SOUNDS.find((s) => s.id === 'twitch');
  const off = Object.entries(twitch.bias).flatMap(([slot, ids]) => Object.entries(ids).filter(([, w]) => w === 0).map(([id]) => `${slot}:${id}`));
  assert.ok(off.length >= 5, off.join(' '));
  for (let seed = 0; seed < 600; seed += 1) {
    const b = generate({ sound: 'twitch', seed });
    for (const key of off) { const [slot, id] = key.split(':'); assert.notEqual(b.picks[slot], id, `${key}\n${b.style}`); }
  }
});

// The owner (2026-12-19): "foundationally unique and mix DNA's even if just a little bit so that my tracks would be one of a kind".
test('a splice is one strand from outside hip hop: on about a quarter of rolls, in every roll that asks, in none that refuses', () => {
  const shared = require('../src/data/shared');
  const N = 1200;
  const seen = new Set();
  let n = 0;
  for (let seed = 0; seed < N; seed += 1) {
    const b = generate({ seed });
    assert.equal(!!b.splice, !!b.picks.splice);
    if (!b.splice) { assert.doesNotMatch(b.style, /guitar|punk|cabaret|choir shout/, b.style); continue; }
    n += 1;
    seen.add(b.picks.splice);
    // One phrase, after the hook and what is done to it; it is the roll's second voice, so no signature and no odd percussion.
    assert.ok(b.style.includes(`, ${b.splice.text}, `) && b.style.indexOf(b.splice.text) > b.style.indexOf(' as the hook'), b.style);
    assert.ok(!b.picks.signature && !b.picks.perc, b.style);
    assert.ok(b.density !== 'bare' && b.form !== 'switch', 'a bare roll or a beat switch takes a splice only when asked');
    assert.ok(!b.exclude.split(', ').some((term) => b.splice.text.includes(term)), `${b.exclude} | ${b.splice.text}`);
  }
  assert.ok(n > N * 0.2 && n < N * 0.36, `${n}/${N} splices`);
  assert.ok(seen.size >= shared.SPLICES.length - 1, [...seen].join(' '));
  for (const sound of SOUND_IDS) for (let seed = 0; seed < 150; seed += 1) {
    const on = generate({ sound, seed, splice: true });
    assert.ok(on.qa.ok && on.splice, `${sound}/${seed}: ${on.qa.errors.join(' | ')}`);
    assert.equal(generate({ sound, seed, splice: false }).splice, null);
    // The found-sound pads never take the piano strand: keys and bells are what those pads are not.
    if (['odd', 'twitch', 'anomaly'].includes(sound)) assert.notEqual(on.picks.splice, 'cabaret-keys');
  }
  // "A drake paste sing rap song that also had an injection of" a pop punk band: the Radio pad can carry guitar stabs.
  let guitars = 0;
  for (let seed = 0; seed < 300; seed += 1) if (/guitar/.test(generate({ sound: 'radio', seed, splice: true }).style)) guitars += 1;
  assert.ok(guitars > 100, `${guitars}/300`);
});

test('one seed in another form or on another model is another take with its own id', () => {
  const loop = generate({ seed: 31, sound: 'boss', changes: 'loop' });
  const sections = generate({ seed: 31, sound: 'boss', changes: 'sections' });
  const wild = generate({ seed: 31, sound: 'boss', changes: 'loop', model: 'wild' });
  assert.equal(loop.style, sections.style);
  assert.equal(new Set([loop.id, sections.id, wild.id]).size, 3);
  // Asking for a sound's own model is not a different take.
  assert.equal(generate({ seed: 31, sound: 'boss', changes: 'loop', model: 'default' }).id, loop.id);
  assert.equal(generate({ seed: 31, sound: 'odd', changes: 'loop', model: 'wild' }).id, generate({ seed: 31, sound: 'odd', changes: 'loop' }).id);
  assert.equal(generate({ seed: 31, sound: 'odd', changes: 'loop', model: 'default' }).settings.model, 'v6.1');
});

test('an anthem never carries a guitar or punk splice, even when a splice is asked for', () => {
  let anthems = 0, spliced = 0;
  for (const sound of SOUND_IDS) for (let seed = 0; seed < 150; seed += 1) {
    const b = generate({ sound, seed, anthem: true, splice: true });
    if (!b.anthem) continue;
    anthems += 1;
    assert.equal(b.density, 'full');
    if (b.splice) { spliced += 1; assert.doesNotMatch(b.splice.text, /guitar|punk|rock/, b.style); }
    assert.doesNotMatch(b.style, /guitar|punk/, b.style);
  }
  assert.ok(anthems > 300 && spliced > 50, `${anthems} anthems, ${spliced} with strings, keys or a choir`);
});

test('Slab: sub hits near the head of the field, a lean or a count of three on nearly every roll, and none of the words it was asked for in', () => {
  const N = 600;
  const rhythms = { straight: 0, twitchy: 0, waltz: 0 };
  let subBass = 0;
  for (let seed = 0; seed < N; seed += 1) {
    const b = generate({ sound: 'slab', seed });
    rhythms[b.picks.rhythm] += 1;
    if (['sub-hits', 'sub-one-three'].includes(b.picks.bass)) subBass += 1;
    // The tempo line names the low end, in the first 160 characters.
    assert.ok(/sub-heavy/.test(b.style.slice(0, 160)), `${seed}: ${b.style}`);
    // The owner's words for it are jazz, country and a rapper's name: none is written.
    assert.doesNotMatch(b.style + b.lyrics, /sw[iu]ng|country|screwed|drawl|cadence of a/i, b.style);
    assert.ok(!['kick-early', 'twitch-kick'].includes(b.picks.timing) && b.picks.feel !== 'stutter-step', b.style);
    if (!b.halfTime) assert.ok(b.bpm >= 85 && b.bpm <= 95, `${b.bpm}`);
    assert.match(b.exclude, /funk, crunk$/);
    assert.deepEqual(b.sliders, { weirdness: 45, styleInfluence: 75 });
  }
  assert.ok(rhythms.waltz > N * 0.4 && rhythms.waltz < N * 0.62, `waltz ${rhythms.waltz}/${N}`);
  assert.ok(rhythms.straight < N * 0.1, `straight ${rhythms.straight}/${N}`);
  assert.ok(subBass > N * 0.4, `sub hits on ${subBass}/${N}`);
  // The pad's bass entries stay on the pad.
  for (const sound of SOUND_IDS.filter((id) => id !== 'slab')) for (let seed = 0; seed < 150; seed += 1) assert.ok(!['sub-hits', 'sub-one-three'].includes(generate({ sound, seed }).picks.bass), sound);
});

test('Rebel: a strand from outside hip hop on nearly every roll, drums that are never straight, and a different lead from roll to roll', () => {
  const N = 600;
  const own = ['fuzz-line', 'fuzz-chops', 'pop-punk-line', 'soul-horns'];
  const hooks = new Set();
  const splices = new Set();
  let spliced = 0;
  let repeats = 0;
  let last = null;
  for (let seed = 0; seed < N; seed += 1) {
    const b = generate({ sound: 'rebel', seed });
    hooks.add(b.picks.hook);
    if (b.picks.hook === last) repeats += 1;
    last = b.picks.hook;
    assert.notEqual(b.picks.rhythm, 'straight', b.style);
    // The first takes (2026-12-25): one-loop takes were 50-second sample packs, the guitars came back as funk,
    // and every take had a chipmunk voice. Sections unless a loop is asked for; no strand a funk guitar plays;
    // no hook that is a sample of a record and nothing chopped and rearranged.
    assert.equal(b.picks.form, 'sections', b.style);
    assert.ok(!['punk-kit', 'cabaret-keys', 'luxury-strings', 'muted-stabs', 'southern-slide', 'psych-lead', 'choir-shout'].includes(b.picks.splice), b.style);
    assert.doesNotMatch(b.style, /acoustic|wailing|weeping|slide|muted guitar|sample\b|record|chopped and rearranged|pitched-up vocal/i, b.style);
    assert.deepEqual(b.sliders, { weirdness: 50, styleInfluence: 75 });
    assert.match(b.exclude, /funk, metal$/);
    if (!b.splice) { assert.equal(b.picks.density, 'bare', b.style); continue; }
    spliced += 1;
    splices.add(b.picks.splice);
    // The guitar and the band words are in the splice and nowhere else.
    assert.doesNotMatch(b.style.replace(b.splice.text, '') + b.lyrics, /guitar|punk|rock|fuzz/i, b.style);
    // The owner's word for the mask brings a whole band with it and is never written.
    assert.doesNotMatch(b.style + b.lyrics, /grunge|seattle/i, b.style);
  }
  assert.ok(spliced > N * 0.88, `a splice on ${spliced}/${N}`);
  assert.ok(hooks.size >= 13, `${hooks.size} different leads`);
  assert.ok(splices.size >= 7, `${splices.size} different strands`);
  // A hum, a whistle and a grunt are three of the leads; the whistle is said nowhere else in the generator.
  for (const id of ['low-hum', 'whistle-tune', 'grunt-hit']) assert.ok(hooks.has(id), id);
  assert.equal(generate({ sound: 'rebel', seed: 5, changes: 'loop' }).picks.form, 'loop');
  for (let seed = 0; seed < 200; seed += 1) assert.ok(!['low-hum', 'grunt-hit'].includes(generate({ sound: 'rebel', seed, vocalChops: false }).picks.hook));
  for (const sound of SOUND_IDS.filter((id) => id !== 'rebel')) for (let seed = 0; seed < 150; seed += 1) assert.doesNotMatch(generate({ sound, seed }).style, /whistl/i, sound);
  assert.ok(repeats < N * 0.12, `the same lead twice running on ${repeats}/${N}`);
  // The pad's strands stay on the pad.
  for (const sound of SOUND_IDS.filter((id) => id !== 'rebel')) {
    for (let seed = 0; seed < 150; seed += 1) {
      assert.ok(!own.includes(generate({ sound, seed, splice: true }).picks.splice), sound);
    }
  }
});

test('a stitched hook: the phrase under every Hook tag one word to a line, sections whatever was asked, and the roll is not called instrumental', () => {
  const shared = require('../src/data/shared');
  const phrase = 'Who gon stop [me] now';
  const under = 'Who\n(gon)\nstop\n(me)\nnow';
  for (const sound of SOUND_IDS) for (let seed = 0; seed < 60; seed += 1) {
    const plain = generate({ sound, seed });
    const b = generate({ sound, seed, hookWords: phrase, changes: seed % 3 ? undefined : 'loop' });
    assert.ok(b.qa.ok, `${sound}/${seed}: ${b.qa.errors.join(' | ')}`);
    assert.deepEqual(b.stitched, ['Who', 'gon', 'stop', 'me', 'now']);
    assert.notEqual(b.form, 'loop');
    assert.equal(b.settings.instrumental, false);
    assert.match(b.id, /-stitched/);
    // The wording that worked by hand, minus the phrase that staged a build-up, plus where the words land.
    for (const line of shared.STITCH.style) assert.ok(b.style.includes(line), b.style);
    assert.doesNotMatch(b.style, /\binstrumental\b|punched in|stutter(s|ed|ing)? (words|sentence)| as the hook/, b.style);
    assert.match(b.style, / as the lead/);
    assert.match(b.exclude, /^rapping, ad-libs, DJ scratches, drum fills/);
    assert.doesNotMatch(b.exclude, /vocals|humming/);
    const sections = b.lyrics.split('\n\n');
    assert.equal(sections[sections.length - 1], '[End]');
    assert.doesNotMatch(b.lyrics, /\[Instrumental\]/);
    const hooks = sections.filter((x) => x.startsWith('[Hook'));
    assert.ok(hooks.length >= 2, b.lyrics);
    for (const hook of hooks) assert.equal(hook, `${shared.STITCH.hookTag}\n${under}`);
    // Words sit under a Hook tag and nowhere else; every verse is said twice, eight bars each.
    for (const section of sections.filter((x) => !x.startsWith('[Hook'))) assert.match(section, /^\[[^\]\n]+\]$/, section);
    const verses = sections.filter((x) => x.startsWith('[Verse'));
    assert.ok(verses.length >= 2 && verses.length % 2 === 0 && verses.every((v) => /instrumental, .+, 8 bars\]$/.test(v)), b.lyrics);
    // Everything else about the beat is the same roll.
    if (plain.form !== 'loop' && !(seed % 3 === 0)) assert.equal(b.title, plain.title);
    assert.equal(b.picks.hook, plain.picks.hook);
    assert.equal(plain.stitched, null);
    assert.doesNotMatch(plain.style + plain.lyrics, /stitched|MPC/);
  }
  // One word is no sentence; more than twelve are cut; a word in the owner's phrase is never guarded.
  assert.equal(generate({ seed: 3, hookWords: 'Yo' }).stitched, null);
  assert.equal(generate({ seed: 3, hookWords: 'a b c d e f g h i j k l m n o' }).stitched.length, 12);
  assert.ok(generate({ seed: 3, hookWords: 'pop that jazz guitar' }).qa.ok);
});


// The owner (2026-12-28), of the ninth hand-written prompt for one track: "The last one was good I liked it ... we should
// make like a big Bank so we can create a bunch of these. I wonder if we could inject this DNA into like some boom bap
// Chicago shit, or with the radio hits".
const PRAISED = 'syncopated hip hop, 92 BPM, the snare drags late then jumps back on the beat, restless D minor key, cocky and grinning, instrumental, a typewriter clatter sample as the hook, flipping between two warped versions of itself mid-hit, a phone dial tone answering it in the gaps, two odd noises trade hits across the bar, every sound short and dry with air between, short punchy 808 locked to the kick, short dry kick with its tail cut, snappy military snare with a ghost tap beside each hit, syncopated kick pattern, lots of empty space, drums on top';

test('Anomaly: the praised take with its two noises changed, and nothing that take did not say', () => {
  const N = 1500;
  const said = new Set(), hooks = new Set(), answers = new Set(), pairs = new Set();
  const top = {};
  for (let seed = 0; seed < N; seed += 1) {
    const b = generate({ sound: 'anomaly', seed });
    assert.ok(b.qa.ok && !b.qa.warnings.length, `${b.qa.errors.join(' | ')} ${b.qa.warnings.join(' | ')}\n${b.style}`);
    assert.ok(b.dna && b.answer && b.density === 'sparse' && b.rhythm !== 'straight' && !b.anthem && !b.splice, b.style);
    // Its form: a full song written out line by line (the owner, 2026-12-30), the regular model, its sliders and its Exclude.
    // Asked for one loop it is the praised take's own form: the Instrumental switch on and nothing in Lyrics.
    assert.deepEqual([b.form, b.settings.instrumental, b.picks.structure, b.settings.model], ['sections', false, 'full-song', SUNO.models.default]);
    const lyricLines = b.lyrics.split('\n').filter(Boolean);
    assert.equal(lyricLines.length, 21, b.lyrics);
    assert.deepEqual(lyricLines.filter((l) => /^\[(Instrumental|Intro|Hook|Verse \d|Outro|End)\]$/.test(l)),
      ['[Instrumental]', '[Intro]', '[Hook]', '[Verse 1]', '[Hook]', '[Verse 2]', '[Hook]', '[Outro]', '[End]']);
    const asLoop = generate({ sound: 'anomaly', seed, changes: 'loop' });
    assert.deepEqual([asLoop.form, asLoop.settings.instrumental, asLoop.lyrics, asLoop.style], ['loop', true, '', b.style]);
    assert.deepEqual(b.sliders, { weirdness: 60, styleInfluence: 75 });
    assert.equal(b.exclude, 'vocals, DJ scratches, drum fills, piano, bells, cowbell');
    const d = b.style.split(', ');
    // The head of the field is the take's: the scene, the tempo, how the drums leave the grid, a minor key, the mood.
    assert.equal(d[0], 'syncopated hip hop');
    assert.ok(b.bpm >= 85 && b.bpm <= 95 && !b.halfTime && d[1] === `${b.bpm} BPM`, b.style);
    assert.equal(b.picks.timing && d[2].length > 10, true, b.style);
    assert.match(d[3], /^[a-z]+ [A-G][#b]? minor key$/, b.style);
    assert.equal(d[5], 'instrumental');
    // The lead and its answer, then the two lines that followed them.
    const at = d.findIndex((x) => / as the hook$/.test(x));
    assert.ok(/ answering it in the gaps$/.test(d[at + 2]) && d[at + 3] === 'two odd noises trade hits across the bar' && d[at + 4] === 'every sound short and dry with air between', b.style);
    assert.notEqual(d[at + 2].replace(' answering it in the gaps', ''), d[at].replace(/ sample| as the hook/g, ''), 'a noise does not answer itself');
    // The drums of that take: a dry kick, a short bass, a snare with its second tap.
    assert.equal(b.picks.kick, 'dry-short');
    assert.ok(['punch-808', 'two-note-808'].includes(b.picks.bass) && ['military-twitch', 'twitch'].includes(b.picks.snare), b.style);
    // Nothing the take did not say, and none of the wording with a record of bringing fills, funk or a voice.
    for (const slot of ['nod', 'steady', 'snarePitch', 'register', 'perc', 'signature', 'hats', 'splice', 'tempoText']) assert.equal(b.picks[slot], undefined, `${slot}\n${b.style}`);
    assert.doesNotMatch(b.style, /skips a beat|doubles up|stutter|jumps in early|stumbles|vocod|head-nod|knock|glides|every sound is a drum|answers every hit|answering every hit/, b.style);
    assert.ok(b.style.length <= 620 && d.length <= 18, `${b.style.length} characters, ${d.length} decisions`);
    for (const x of d) said.add(x.replace(/^\d+ BPM$/, 'N BPM').replace(/ [A-G][#b]? minor key$/, ' minor key'));
    hooks.add(b.picks.hook); answers.add(b.picks.answer); pairs.add(`${b.picks.hook}+${b.picks.answer}`);
    for (const slot of ['timing', 'mood', 'colour', 'treatment', 'feel', 'snare', 'bass', 'space', 'mix']) { top[slot] = top[slot] || {}; top[slot][b.picks[slot]] = (top[slot][b.picks[slot]] || 0) + 1; }
  }
  // Every phrase of the praised take can come up, and each of its own choices is the most common one in its slot.
  for (const x of PRAISED.split(', ')) assert.ok(said.has(x.replace(/^\d+ BPM$/, 'N BPM').replace(/ [A-G][#b]? minor key$/, ' minor key')), x);
  const most = (slot) => Object.entries(top[slot]).sort((a, b) => b[1] - a[1])[0];
  for (const [slot, id] of [['timing', 'drag-snap'], ['mood', 'cocky-grinning'], ['colour', 'minor-restless'], ['treatment', 'two-versions'], ['feel', 'syncopated-kick'], ['snare', 'military-twitch'], ['bass', 'punch-808'], ['space', 'empty'], ['mix', 'on-top']]) {
    assert.equal(most(slot)[0], id, `${slot}: ${JSON.stringify(top[slot])}`);
    assert.ok(most(slot)[1] > N * 0.35, `${slot}: ${JSON.stringify(top[slot])}`);
  }
  // A big bank: every lead, every answer, hundreds of pairs.
  const anomaly = SOUNDS.find((s) => s.id === 'anomaly');
  assert.ok(anomaly.hooks.length >= 28 && anomaly.hooks.every((h) => h.kind === 'noise' && !h.vocal));
  assert.equal(hooks.size, anomaly.hooks.length);
  assert.equal(answers.size, require('../src/data/shared').ANSWERS.length);
  assert.ok(pairs.size > 350, `${pairs.size} pairs of noises`);
  // Asked for, it takes sections, a bare space (one sound: no answer) or a waltz, and stays clean.
  for (let seed = 0; seed < 100; seed += 1) {
    const sections = generate({ sound: 'anomaly', seed, changes: 'sections' });
    assert.ok(sections.qa.ok && sections.form === 'sections' && sections.answer, sections.qa.errors.join(' | '));
    const bare = generate({ sound: 'anomaly', seed, density: 'bare' });
    assert.ok(bare.qa.ok && !bare.answer && bare.picks.kick === 'dry-short' && !/trade hits/.test(bare.style), bare.style);
    assert.equal(generate({ sound: 'anomaly', seed, rhythm: 'waltz' }).rhythm, 'waltz');
    assert.ok(generate({ sound: 'anomaly', seed, hookWords: 'who gon stop me now' }).qa.ok);
  }
});

test('the Anomaly DNA can be laid over any pad when asked: an odd noise answers the hook over that take\'s drums, and no pad carries it unasked', () => {
  for (const sound of SOUND_IDS.filter((id) => id !== 'anomaly')) {
    for (let seed = 0; seed < 250; seed += 1) {
      const plain = generate({ sound, seed });
      assert.ok(!plain.dna && !plain.answer && !plain.picks.answer && !/answering it in the gaps/.test(plain.style), plain.style);
      const b = generate({ sound, seed, dna: true });
      assert.ok(b.qa.ok, `${sound}/${seed}: ${b.qa.errors.join(' | ')}\n${b.style}`);
      assert.ok(b.dna && !b.anthem && b.rhythm !== 'straight' && b.density === 'sparse', b.style);
      // The pad keeps its own lead, scene and mood: the same seed with and without the DNA is the same hook.
      // (An anthem draws from the big hooks only, and a DNA roll is never an anthem.)
      if (!plain.anthem) assert.deepEqual([b.picks.hook, b.picks.mood, b.picks.scene], [plain.picks.hook, plain.picks.mood, plain.picks.scene]);
      assert.notEqual(b.id, plain.id);
      assert.match(b.id, /-dna(-|$)/);
      const d = b.style.split(', ');
      const at = d.findIndex((x) => / answering it in the gaps$/.test(x));
      assert.ok(at > 0 && d.indexOf(d.find((x) => / as the hook$/.test(x))) < at, b.style);
      const hook = SOUNDS.find((s) => s.id === sound).hooks.find((h) => h.id === b.picks.hook);
      assert.equal(d[at + 1], hook.kind === 'noise' ? 'two odd noises trade hits across the bar' : 'the two sounds trade hits across the bar', b.style);
      assert.equal(d[at + 2], 'every sound short and dry with air between');
      assert.equal(b.picks.kick, 'dry-short');
      assert.ok(['punch-808', 'two-note-808'].includes(b.picks.bass) && ['military-twitch', 'twitch'].includes(b.picks.snare), b.style);
      for (const slot of ['nod', 'steady', 'snarePitch', 'perc', 'signature', 'splice']) assert.equal(b.picks[slot], undefined, `${slot}\n${b.style}`);
      // The pad's own Exclude and sliders stay.
      for (const term of SOUNDS.find((x) => x.id === sound).exclude) assert.ok(b.exclude.split(', ').includes(term), `${b.exclude} lacks ${term}`);
      assert.match(b.exclude, /^(vocals, humming|lead vocals, rapping), DJ scratches, drum fills, /);
      assert.deepEqual(b.sliders, plain.sliders);
    }
    // Radio is sweet: the DNA's military snare stays off it.
    if (sound === 'radio') for (let seed = 0; seed < 100; seed += 1) assert.equal(generate({ sound, seed, dna: true }).picks.snare, 'twitch');
  }
  // An anthem is full and huge; the DNA is sparse and dry. Asked for both, the roll is the DNA.
  const both = generate({ sound: 'boss', seed: 3, dna: true, anthem: true });
  assert.ok(both.dna && !both.anthem && both.qa.ok);
});
