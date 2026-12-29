'use strict';
/**
 * The catalogue: every ingredient a roll can pick, addressable by the same "slot:id" key that
 * ratings are credited to (src/domain/learn.js). Lets the page and reports say "Hook: baritone
 * choir hits" instead of "hook:choir-hit".
 */
const { SOUNDS } = require('../data/sounds');
const shared = require('../data/shared');

const SLOT_LABELS = {
  sound: 'Sound', density: 'Space', drums: 'Drums', rhythm: 'Rhythm', form: 'Form', splice: 'Splice', scene: 'Scene', tempo: 'Tempo', colour: 'Key colour', mood: 'Mood',
  nod: 'Head nod', anthem: 'Anthem', hook: 'Hook', register: 'Hook register', snarePitch: 'Snare tuning', voice: 'Sampled voice', emotion: 'Sample feeling', treatment: 'Treatment', edit: 'Edit', answer: 'Answer', trade: 'Trade line', air: 'Air line', timing: 'Timing', signature: 'Signature', structure: 'Structure', bass: 'Bass',
  kick: 'Kick', snare: 'Snare', feel: 'Rhythm', steady: 'Drum loop', perc: 'Percussion', hats: 'Hi-hats', space: 'Space', mix: 'Mix',
};

/** Slots a sound owns, mapped to the pool name on the sound. */
const SOUND_POOLS = { scene: 'scenes', tempo: 'tempos', colour: 'colours', mood: 'moods', hook: 'hooks', edit: 'edits', signature: 'signatures' };
/** Slots every sound shares. */
const SHARED_POOLS = {
  answer: shared.ANSWERS, trade: Object.values(shared.DNA.trade), air: [shared.DNA.air], drums: shared.DRUMS, rhythm: shared.RHYTHMS, form: shared.FORMS, splice: shared.SPLICES, density: shared.DENSITIES, nod: shared.NODS, anthem: shared.ANTHEMS, treatment: shared.TREATMENTS, register: shared.REGISTERS, snarePitch: shared.SNARE_PITCHES, voice: shared.VOICES, emotion: shared.EMOTIONS, timing: shared.TIMINGS, bass: shared.BASS, kick: shared.KICKS, snare: shared.SNARES, feel: shared.FEELS,
  hats: shared.HATS, mix: shared.MIXES, steady: shared.STEADY, perc: shared.PERCS, space: [...new Map([...shared.SPACES.sparse, ...shared.SPACES.bare, ...shared.SPACES.full].map((x) => [x.id, x])).values()],
  structure: shared.STRUCTURES.map((s) => ({ id: s.id, text: s.name })),
};

/** @returns {Array<{slot: string, id: string, text: string, sound?: string}>} every ingredient, one row per place it appears */
function entries() {
  const rows = SOUNDS.map((s) => ({ slot: 'sound', id: s.id, text: s.name }));
  for (const sound of SOUNDS) {
    for (const [slot, pool] of Object.entries(SOUND_POOLS)) {
      for (const item of sound[pool] || []) rows.push({ slot, id: item.id, text: item.text || item.id, sound: sound.id });
    }
  }
  for (const [slot, pool] of Object.entries(SHARED_POOLS)) for (const item of pool) rows.push({ slot, id: item.id, text: item.text });
  return rows;
}

const BY_KEY = new Map(entries().map((row) => [`${row.slot}:${row.id}`, row]));

/**
 * @param {string} key "slot:id"
 * @returns {{slot: string, id: string, slotLabel: string, text: string}} a readable name; unknown keys
 *   (vocabulary that has since been removed) fall back to the raw id
 */
function describe(key) {
  const at = String(key).indexOf(':');
  const slot = at < 0 ? String(key) : key.slice(0, at);
  const id = at < 0 ? '' : key.slice(at + 1);
  const row = BY_KEY.get(key);
  return { slot, id, slotLabel: SLOT_LABELS[slot] || slot, text: row ? row.text : id };
}

module.exports = { SLOT_LABELS, entries, describe };
