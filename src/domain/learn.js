'use strict';
/**
 * Learning from the owner's ear. A rating is a verdict on one roll plus, for a rejected take, the
 * reasons. Every roll is a set of picks (slot -> vocabulary id), so a verdict can be credited to the
 * ingredients that plausibly caused it. The roller multiplies each ingredient's base weight by
 * `multiplier()`: bangers are rolled more, rejected ingredients less, and nothing is ever removed
 * outright (the floor keeps exploring).
 *
 * Pure functions: ratings in, numbers out. Storage belongs to the caller.
 */

/** Why a take was rejected, and which slots of the recipe that reason points at. */
const REASONS = {
  jazzy: { label: 'Jazzy or funky', blames: ['hook', 'scene', 'signature', 'colour', 'splice'] },
  edm: { label: 'EDM or techno', blames: ['hook', 'scene', 'hats', 'mix', 'edit'] },
  pop: { label: 'Pop or Disney', blames: ['hook', 'register', 'scene', 'colour', 'mood', 'emotion', 'anthem', 'splice'] },
  fills: { label: 'Fills, lead-ins, scratches', blames: ['form', 'rhythm', 'drums', 'structure', 'steady', 'hats', 'feel', 'snare', 'perc', 'timing', 'edit', 'splice'] },
  generic: { label: 'Generic, heard it before', blames: ['hook', 'register', 'voice', 'emotion', 'treatment', 'signature', 'feel', 'perc', 'snarePitch', 'edit'] },
  busy: { label: 'Too busy, no space', blames: ['density', 'rhythm', 'drums', 'space', 'hats', 'signature', 'perc', 'edit', 'splice'] },
  drums: { label: 'Weak drums', blames: ['drums', 'kick', 'snare', 'snarePitch', 'mix', 'feel', 'timing'] },
  nonod: { label: 'No head nod', blames: ['nod', 'rhythm', 'timing', 'feel', 'tempo', 'kick', 'snare'] },
  vocals: { label: 'Singing or rapping', blames: ['form', 'hook', 'voice', 'structure'] },
  high: { label: 'Too high-pitched', blames: ['register', 'snarePitch', 'hook', 'treatment', 'edit'] },
  short: { label: 'Too short', blames: ['form', 'structure'] },
  rock: { label: 'Turned into rock', blames: ['splice'] },
  angry: { label: 'Dark and angry', blames: ['mood', 'scene', 'colour', 'hook', 'emotion', 'mix'] },
  vibe: { label: 'Wrong vibe', blames: ['sound', 'mood', 'scene', 'tempo', 'emotion', 'anthem'] },
};

const VERDICTS = ['banger', 'ok', 'trash'];
const key = (slot, id) => `${slot}:${id}`;

/**
 * @param {Array<{verdict: string, reasons?: string[], picks: Record<string, string>}>} ratings
 * @returns {Map<string, {up: number, down: number}>} evidence per ingredient key ("slot:id")
 */
function tally(ratings) {
  const stats = new Map();
  const bump = (k, field, amount) => {
    const s = stats.get(k) || { up: 0, down: 0 };
    s[field] += amount;
    stats.set(k, s);
  };
  for (const rating of ratings || []) {
    if (!rating || !rating.picks || !VERDICTS.includes(rating.verdict)) continue;
    const slots = Object.entries(rating.picks);
    if (rating.verdict === 'banger') {
      for (const [slot, id] of slots) bump(key(slot, id), 'up', 1);
    } else if (rating.verdict === 'trash') {
      const blamed = new Set((rating.reasons || []).flatMap((r) => (REASONS[r] ? REASONS[r].blames : [])));
      // With no reason given the whole recipe shares the blame, lightly.
      for (const [slot, id] of slots) {
        if (blamed.size === 0) bump(key(slot, id), 'down', 0.5);
        else if (blamed.has(slot)) bump(key(slot, id), 'down', 1);
      }
    }
  }
  return stats;
}

const MIN_MULTIPLIER = 0.12;
const MAX_MULTIPLIER = 4;

/**
 * Weight multiplier from evidence: the posterior mean of a Beta(1,1) prior, scaled so that no
 * evidence gives 1, then sharpened. Three bangers and no rejections give about 2; three rejections
 * and no bangers about 0.25.
 */
function multiplier(stat) {
  if (!stat) return 1;
  const mean = (stat.up + 1) / (stat.up + stat.down + 2);
  return Math.min(MAX_MULTIPLIER, Math.max(MIN_MULTIPLIER, Math.pow(2 * mean, 1.5)));
}

/** @returns {(slot: string, id: string) => number} */
function weightsFrom(ratings) {
  const stats = tally(ratings);
  return (slot, id) => multiplier(stats.get(key(slot, id)));
}

/** A readable summary for the page and for a report the owner can send back. */
function summarize(ratings) {
  const valid = (ratings || []).filter((r) => r && VERDICTS.includes(r.verdict));
  const count = (verdict) => valid.filter((r) => r.verdict === verdict).length;
  const reasons = {};
  for (const r of valid) for (const reason of r.reasons || []) if (REASONS[reason]) reasons[reason] = (reasons[reason] || 0) + 1;
  const ranked = [...tally(valid).entries()]
    .map(([k, s]) => ({ key: k, up: s.up, down: s.down, multiplier: multiplier(s) }))
    .filter((x) => x.up + x.down >= 1);
  const best = ranked.filter((x) => x.multiplier > 1).sort((a, b) => b.multiplier - a.multiplier).slice(0, 8);
  const worst = ranked.filter((x) => x.multiplier < 1).sort((a, b) => a.multiplier - b.multiplier).slice(0, 8);
  return { total: valid.length, bangers: count('banger'), ok: count('ok'), trash: count('trash'), reasons, best, worst };
}

module.exports = { REASONS, VERDICTS, tally, multiplier, weightsFrom, summarize, MIN_MULTIPLIER, MAX_MULTIPLIER };
