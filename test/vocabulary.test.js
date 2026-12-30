'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { findDrift } = require('../src/domain/guard');
const { SOUNDS } = require('../src/data/sounds');
const shared = require('../src/data/shared');

/** Every `{ id, text }` entry in the vocabulary, with where it lives. */
function* entries() {
  for (const sound of SOUNDS) {
    for (const slot of ['scenes', 'tempos', 'colours', 'moods', 'hooks', 'edits', 'signatures']) for (const item of sound[slot] || []) {
      // (A tempo may say nothing but its number: Anomaly's, like the take it is cut from.)
      if (slot === 'tempos' && item.text === undefined) continue;
      yield { where: `${sound.id}.${slot}`, item };
    }
  }
  for (const slot of ['TREATMENTS', 'VOICES', 'EMOTIONS', 'REGISTERS', 'SNARE_PITCHES', 'KICKS', 'SNARES', 'FEELS', 'NODS', 'ANTHEMS', 'TIMINGS', 'PERCS', 'STEADY', 'HATS', 'BASS', 'MIXES', 'ANSWERS']) for (const item of shared[slot]) yield { where: slot, item };
  for (const item of [...Object.values(shared.DNA.trade), shared.DNA.air]) yield { where: 'DNA', item };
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
    // (A sound made of the Anomaly DNA is one praised take with its lead sounds changed: one scene, one tempo zone.)
    const cut = sound.dnaShare >= 1;
    check(`${sound.id}.scenes`, sound.scenes, cut ? 1 : 4);
    check(`${sound.id}.tempos`, sound.tempos, cut ? 1 : 2);
    check(`${sound.id}.colours`, sound.colours, ['odd', 'twitch'].includes(sound.id) ? 0 : 2); // the found-sound pads write no key: a key brought keys and bells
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

test('a structure is a full song form of six to eight sections, each with a cue of a few words, never a build', () => {
  const longestName = Math.max(...SOUNDS.flatMap((x) => x.hooks.map((h) => h.name.split(' ').length)));
  for (const s of shared.STRUCTURES) {
    // A written-out song (`song: true`) puts its cues on lines of their own under the section tag, one
    // or two to a section and about twenty lines in all: the shape of the published wordless takes
    // that ran long (research/16). Every other structure is one line to a section.
    const sectionLines = s.song ? s.lines.flatMap((entry) => {
      const [head, ...under] = entry.split('\n');
      assert.match(head, /^\[(Intro|Verse [123]|Hook|Outro)\]$/, `${s.id}: ${entry}`);
      assert.ok(under.length >= 1 && under.length <= 3 && under.every((l) => /^\[[^\]|]+\]$/.test(l)), `${s.id}: ${entry}`);
      return under.map((l) => `${head.slice(0, -1)} | ${l.slice(1)}`);
    }) : s.lines;
    if (s.song) {
      const typed = s.lines.join('\n').split('\n').length + 2;
      assert.ok(typed >= 15 && typed <= 24, `${s.id}: ${typed} lines`);
      assert.ok(s.needs, `${s.id}: a written-out song is rolled only where it is asked for by a tag`);
    } else assert.ok(s.lines.every((l) => !l.includes('\n')), `${s.id}: one line to a section`);
    for (const line of sectionLines) {
      const tag = line.match(/^\[(Intro|Verse [123]|Hook|Bridge|Beat Switch|Outro) \| ([^\],]+)\]$/);
      assert.ok(tag, `${s.id}: ${line}`);
      // The section name is a label; what the section is said to contain is guarded like any prompt text.
      assert.deepEqual(findDrift(tag[2]), [], `${s.id}: ${line}`);
      assert.doesNotMatch(tag[2], /build|rise|swell|enters|comes in|drop|fade|\bcut\b|back\b|muted/i, `${s.id}: a section is a state, not an event: ${line}`);
      // Suno's own production cues are one to four words; long bracket text is what gets sung (research/14).
      const words = tag[2].replace('{HOOK}', 'x '.repeat(longestName).trim()).replace('{BEAT}', 'minimal off-kilter drums').split(' ').length;
      assert.ok(words <= 6, `${s.id}: a cue of ${words} words: ${line}`);
    }
    // The long form (for a sound whose takes come back short) states ten sections of eight bars.
    if (s.needs === 'long') assert.ok(s.lines.length === 10 && s.lines.every((l) => / \| 8 bars/.test(l)), `${s.id}: ${s.lines.length} sections`);
    else assert.ok(s.lines.length >= 6 && s.lines.length <= 8, `${s.id}: ${s.lines.length} sections`);
    assert.ok(s.lines.filter((l) => /^\[Hook\b/.test(l)).length >= 2, `${s.id}: the hook must come round at least twice`);
    assert.ok(s.lines.filter((l) => /^\[(Intro|Outro)\b/.test(l)).length <= 2 && s.lines.filter((l) => /^\[Outro\b/.test(l)).length <= 1, `${s.id}: one outro at most`);
    assert.ok(s.lines.some((l) => /\{HOOK\}|\{BEAT\}/.test(l)), `${s.id}: names neither the hook nor the beat`);
    assert.equal(!!s.switch, !!s.styleNote, `${s.id}: a beat switch says so in Styles, and nothing else does`);
    if (s.styleNote) assert.deepEqual(findDrift(s.styleNote), []);
  }
  assert.ok(shared.STRUCTURES.filter((s) => s.switch).length >= 2 && shared.STRUCTURES.filter((s) => !s.switch && !s.needs).length >= 4);
  // What a tag calls the drums: one cue per rhythm, clean, and never the word "waltz" (carnival and folk company).
  assert.deepEqual(shared.RHYTHMS.map((r) => r.id), ['straight', 'twitchy', 'waltz']);
  for (const r of shared.RHYTHMS) { assert.deepEqual(findDrift(r.cue), [], r.cue); assert.ok(r.cue.split(' ').length <= 3 && !/waltz/.test(r.cue), r.cue); }
  assert.deepEqual(shared.FORMS.map((f) => f.id), ['loop', 'sections', 'switch']);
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

// The owner (2026-12-19): Twitch came back with "tons of vocal samples" and "shouldn't really have samples at all".
test('the Twitch pad is water and hollow sounds: no sample, no chop, no record, no voice, no melody instrument', () => {
  const twitch = SOUNDS.find((s) => s.id === 'twitch');
  assert.ok(twitch.hooks.length >= 8, `${twitch.hooks.length} sounds`);
  for (const h of twitch.hooks) {
    assert.equal(h.kind, 'noise', h.id);
    assert.ok(!h.vocal && !h.voice, h.id);
    assert.doesNotMatch(h.text, /melod|tuned|notes?\b|chord|synth|bells?\b|\bkeys?\b|piano/i, h.text);
    assert.ok(h.text.length <= 40, `${h.id}: a noise is named, not described: "${h.text}"`);
  }
  assert.ok(twitch.hooks.some((h) => /rusty pipe/.test(h.text)) && twitch.hooks.some((h) => /water dripping/.test(h.text)));
  const words = ['scenes', 'tempos', 'moods', 'hooks', 'edits', 'signatures'].flatMap((pool) => twitch[pool]).flatMap((e) => [e.text, e.name || '']).join(' | ');
  assert.doesNotMatch(words, /sampl|chop|record|vocal|voice|choir|chant|vocod/i, 'published prompts write these words next to voices');
  assert.doesNotMatch(words, /stop|trap\b/, '"trap" brings the stock bells and piano');
  // An edit is done to the hook, never to the drums, and names no bar count.
  for (const e of twitch.edits) assert.doesNotMatch(e.text, /drum|kick|snare|hat\b|\bbars?\b|beat/, e.text);
  assert.ok(twitch.edits.filter((e) => /hypnotic/.test(e.text)).length >= 2);
  // The owner (2026-12-19): "plucking the highest pitch piano chord wire". Nothing clangs, squeals or is replayed as a tune.
  assert.doesNotMatch(words, /clang|squeal|rattl|hiss|chain|grate|valve|pitches|pitch\b|metal/i);
  assert.doesNotMatch(words, /phonk|sewer|industrial|nasty|gritty|heavy/i, 'the owner heard the pad as too dark');
  assert.doesNotMatch(words, /moan|groan|breath|gulp|\bhum|sigh|whisper|howl|scream|cry/i, 'a word a mouth makes invites a voice');
  assert.deepEqual(twitch.exclude, ['piano', 'bells']);
  assert.equal(twitch.colours.length, 0);
});

test('a sound adds one or two bare nouns to the Exclude list', () => {
  for (const sound of SOUNDS) {
    // (A sound with one voice term of its own has room for a third.)
    assert.ok(Array.isArray(sound.exclude) && sound.exclude.length >= 1 && sound.exclude.length <= (sound.excludeVoices ? 3 : 2), sound.id);
    for (const term of sound.exclude) assert.match(term, /^[A-Za-z-]+( [A-Za-z-]+)?$/, `${sound.id}: "${term}"`);
  }
});

// The owner (2026-12-15): "Anything that isn't soulful is just dark and angry."
test('a dark word is rolled only beside a grim mood, and every pad has plenty to say without one', () => {
  const GRIM_WORDS = /\b(dark|darkened|cold|menacing|menace|sinister|ominous|tense|eerie|brooding|coiled|furious|warning)\b/;
  const isGrim = (mood) => (mood.tags || []).includes('grim');
  for (const sound of SOUNDS) {
    for (const mood of sound.moods) {
      assert.equal(GRIM_WORDS.test(mood.text), isGrim(mood), `${sound.id} mood "${mood.text}" must be tagged grim exactly when it is dark-worded`);
      if (isGrim(mood)) assert.ok(mood.weight < 1, `${sound.id} mood "${mood.text}" is rolled less often`);
    }
    for (const pool of ['scenes', 'tempos', 'colours', 'hooks', 'signatures']) for (const item of sound[pool]) {
      if (pool === 'tempos' || pool === 'signatures') assert.ok(!GRIM_WORDS.test(item.text), `${sound.id} ${pool}: "${item.text}" is on every kind of roll`);
      else assert.equal(GRIM_WORDS.test(item.text), item.needs === 'grim', `${sound.id} ${pool}: "${item.text}" needs a grim mood exactly when it is dark-worded`);
    }
    const free = (pool) => sound[pool].filter((item) => !item.needs);
    assert.ok(free('scenes').length >= (sound.dnaShare >= 1 ? 1 : 3), `${sound.id}: scenes without a dark word`);
    assert.ok(!sound.colours.length || free('colours').length >= 3, `${sound.id}: keys without a dark word`);
    assert.ok(free('hooks').length >= 8, `${sound.id}: hooks without a dark word`);
    assert.ok(free('hooks').filter((h) => !h.vocal).length >= 5, `${sound.id}: non-vocal hooks without a dark word`);
    if (sound.anthemShare) assert.ok(free('hooks').filter((h) => h.big && !h.vocal).length >= 3, `${sound.id}: big hooks without a dark word`);
    if (sound.moods.some(isGrim)) {
      const total = sound.moods.reduce((sum, m) => sum + (m.weight || 1), 0);
      const grim = sound.moods.filter(isGrim).reduce((sum, m) => sum + m.weight, 0);
      assert.ok(grim / total < 0.4, `${sound.id}: grim moods are ${Math.round((100 * grim) / total)}% of the weight`);
    }
  }
  for (const emotion of shared.EMOTIONS) assert.equal(GRIM_WORDS.test(emotion.text), emotion.needs === 'grim', `feeling "${emotion.text}"`);
  for (const pool of [shared.NODS, shared.ANTHEMS, shared.KICKS, shared.SNARES, shared.FEELS, shared.TIMINGS, shared.PERCS, shared.HATS, shared.BASS, shared.MIXES, shared.STEADY, shared.TREATMENTS, shared.VOICES, ...Object.values(shared.SPACES)]) {
    for (const item of pool) assert.ok(!GRIM_WORDS.test(item.text), `"${item.text}" is rolled beside every mood`);
  }
});

test('every rhythm has something to say: plain drums leave a snare, hats and an idea; twitchy and waltz each have their timings', () => {
  const plain = (pool) => pool.filter((item) => !(item.avoidWith || []).includes('plain'));
  assert.ok(plain(shared.SNARES).length >= 4 && plain(shared.HATS).length >= 3 && plain(shared.FEELS).length >= 5);
  const free = (rhythm) => shared.TIMINGS.filter((t) => t.rhythm === rhythm && !(t.avoidWith || []).includes('backbeat'));
  assert.ok(free('twitchy').length >= 4 && free('waltz').length >= 3);
  assert.ok(shared.TIMINGS.every((t) => ['twitchy', 'waltz'].includes(t.rhythm)), 'every timing belongs to a rhythm');
  for (const t of shared.TIMINGS.filter((x) => x.rhythm === 'waltz')) assert.match(t.text, /three|third/, t.text);
  assert.deepEqual(shared.DRUMS.map((d) => d.id), ['plain', 'busy']);
});

// The owner (2026-12-16): takes "flooded with AI vocal gibberish" on v6.1.
test('a Lyrics tag never names a voice: a sampled-voice hook goes by a plain name there', () => {
  for (const sound of SOUNDS) for (const hook of sound.hooks) {
    assert.doesNotMatch(hook.name, /choir|chant|vocal|voice|shout|opera|sing|song|hum|baby/i, `${sound.id} ${hook.id}: "${hook.name}"`);
  }
  for (const s of shared.STRUCTURES) assert.doesNotMatch(s.lines.join(' '), /choir|chant|vocal|voice|sing|song/i, s.id);
  assert.deepEqual(shared.EXCLUDE_VOCALS.instrumental, ['vocals', 'humming']);
});

// The owner (2026-12-19): "mix DNA's even if just a little bit so that my tracks would be one of a kind".
test('a splice names a sound from outside hip hop: an instrument and what it does, never a band, a rock arrangement or a DJ', () => {
  assert.ok(shared.SPLICES.length >= 8);
  assert.equal(new Set(shared.SPLICES.map((x) => x.id)).size, shared.SPLICES.length);
  let foreign = 0;
  for (const x of shared.SPLICES) {
    assert.match(x.id, /^[a-z0-9-]+$/);
    assert.ok(x.text.length >= 6 && x.text.length <= 72 && !x.text.includes(',') && !/\b(no|without|never)\b/i.test(x.text), x.text);
    // The guard skips the families a splice exists to cross, and nothing else: no artist, no EDM, no transition word, no singer.
    assert.deepEqual(findDrift(x.text, { skip: shared.SPLICE_FAMILIES }), [], x.text);
    if (findDrift(x.text).length) foreign += 1;
    // Words that bring a rock band, live drums, screams or DJ scratches with them in published prompts (research/14 section 3).
    assert.doesNotMatch(x.text, /down-?tuned|drop-?tuned|chug|palm-?muted|power chords?|riffs?|\bsolo\b|nu metal|rap rock|rap metal|seven-string|7-string|grunge/i, x.text);
  }
  assert.ok(foreign >= 6, `${foreign} splices say a word the rest of the vocabulary may not`);
  assert.ok(shared.SPLICES.filter((x) => /guitar stabs/.test(x.text)).length >= 3, '"guitar stabs" is the wording that stays in hip hop company');
  // Nothing else in the vocabulary may say those words: the first test in this file guards every other pool.
  assert.deepEqual(shared.SPLICE_FAMILIES, ['rock', 'pop', 'funk', 'jazz', 'score']);
  for (const sound of SOUNDS) for (const id of Object.keys((sound.bias && sound.bias.splice) || {})) assert.ok(shared.SPLICES.some((x) => x.id === id), `${sound.id}: bias for an unknown splice "${id}"`);
});

test('Exclude is short: two devices, the voice terms, and room for a sound\'s own', () => {
  assert.deepEqual(shared.EXCLUDE_BASE, ['DJ scratches', 'drum fills']);
  assert.equal(shared.EXCLUDE_MAX, 6);
  for (const sound of SOUNDS) for (const vocals of sound.excludeVoices ? [sound.excludeVoices] : Object.values(shared.EXCLUDE_VOCALS)) assert.ok(vocals.length + shared.EXCLUDE_BASE.length + sound.exclude.length <= shared.EXCLUDE_MAX, sound.id);
});

test('a title is two neutral words: nothing dark, nothing from a church', () => {
  for (const word of [...shared.TITLE_A, ...shared.TITLE_B]) assert.doesNotMatch(word, /Cold|Iron|Black|Blood|Burnt|Steel|Dead|Altar|Pulpit|Curfew|Sentence|Verdict|Warning|Furnace|Hunger|Heavy|Hard/, word);
  assert.ok(shared.TITLE_A.length >= 20 && shared.TITLE_B.length >= 20);
});

test('sliders are one fixed pair per sound, in round numbers', () => {
  for (const sound of SOUNDS) {
    const { weirdness, styleInfluence } = sound.sliders;
    assert.ok(Number.isInteger(weirdness) && weirdness % 5 === 0 && weirdness >= 35 && weirdness <= 65, `${sound.id}: weirdness ${weirdness}`);
    assert.equal(styleInfluence, 75, sound.id);
  }
});

test('a guitar splice is written the way hip hop prompts write a guitar, and stays off anthems', () => {
  const { SPLICES } = require('../src/data/shared');
  for (const splice of SPLICES) {
    // The owner (2026-12-19): "the guitar builds are very Power Ranger". "Distorted guitar" keeps rock company
    // in 47 of 51 hip hop style texts (research/14 section 3, addendum); the never-list has church feel on it.
    assert.doesNotMatch(splice.text, /distort|loud|slamm|huge guitar|power chord|riff|chug|solo|gospel|church/i, splice.id);
    if (/guitar|punk|rock/.test(splice.text)) assert.ok((splice.avoidWith || []).includes('anthem'), `${splice.id} may land on an anthem`);
  }
});
