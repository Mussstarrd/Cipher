'use strict';
/**
 * Seeded randomness. Every roll is a pure function of its seed and its inputs, so a prompt can be
 * reproduced, compared against a variant, and tested.
 */

/** mulberry32: small, fast, good enough for sampling vocabulary. */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Turn a number or a string into a 32-bit seed (FNV-1a for strings). */
function toSeed(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value >>> 0;
  let h = 2166136261;
  for (const ch of String(value)) {
    h ^= ch.codePointAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function randomSeed() {
  return Math.floor(Math.random() * 4294967296) >>> 0;
}

/**
 * @param {number|string} seed
 * @returns {{next: () => number, int: (lo: number, hi: number) => number, chance: (p: number) => boolean,
 *   pick: <T>(items: T[]) => T, weighted: <T>(entries: Array<[T, number]>) => T}}
 */
function createRng(seed) {
  const next = mulberry32(toSeed(seed));
  return {
    next,
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
    chance: (p) => next() < p,
    pick(items) {
      if (!items.length) throw new Error('pick: empty list');
      return items[Math.floor(next() * items.length)];
    },
    /** Pick by weight. Entries with a weight of zero or less are never picked unless every weight is. */
    weighted(entries) {
      if (!entries.length) throw new Error('weighted: empty list');
      const live = entries.filter(([, w]) => w > 0);
      const pool = live.length ? live : entries.map(([v]) => [v, 1]);
      const total = pool.reduce((sum, [, w]) => sum + w, 0);
      let x = next() * total;
      for (const [value, w] of pool) {
        x -= w;
        if (x < 0) return value;
      }
      return pool[pool.length - 1][0];
    },
  };
}

module.exports = { createRng, toSeed, randomSeed };
