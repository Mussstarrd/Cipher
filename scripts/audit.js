#!/usr/bin/env node
'use strict';
/**
 * Audit: how varied are the rolls? Sameness is the complaint this project exists to fix, so it is
 * measured. Prints Style length, how often each ingredient is rolled, and the most repeated ones.
 *
 *   node scripts/audit.js              2000 rolls of "any"
 *   node scripts/audit.js boss 500     500 rolls of one sound
 */
const { generate, catalogue } = require('../src');

function audit(sound = 'any', count = 2000) {
  const lengths = [];
  const styles = new Set();
  const shares = new Map();
  for (let seed = 0; seed < count; seed += 1) {
    const block = generate({ sound, seed: `audit-${seed}` });
    lengths.push(block.style.length);
    styles.add(block.style.replace(/\d+ BPM/, 'BPM'));
    for (const [slot, id] of Object.entries(block.picks)) shares.set(`${slot}:${id}`, (shares.get(`${slot}:${id}`) || 0) + 1);
  }
  lengths.sort((a, b) => a - b);
  const top = [...shares.entries()]
    .filter(([key]) => !key.startsWith('sound:') && !key.startsWith('density:'))
    .map(([key, n]) => ({ key, share: n / count }))
    .sort((a, b) => b.share - a.share);
  return {
    count,
    distinctStyles: styles.size,
    length: { min: lengths[0], median: lengths[Math.floor(count / 2)], max: lengths[count - 1] },
    sparse: (shares.get('density:sparse') || 0) / count,
    bare: (shares.get('density:bare') || 0) / count,
    top,
  };
}

if (require.main === module) {
  const [sound = 'any', count = '2000'] = process.argv.slice(2);
  const report = audit(sound, Number(count));
  console.log(`${report.count} rolls of "${sound}": ${report.distinctStyles} distinct Style fields`);
  console.log(`Style length: min ${report.length.min}, median ${report.length.median}, max ${report.length.max}`);
  console.log(`Sparse rolls: ${(report.sparse * 100).toFixed(0)}%, bare rolls: ${(report.bare * 100).toFixed(0)}%`);
  console.log('Most repeated ingredients:');
  for (const { key, share } of report.top.slice(0, 12)) {
    const d = catalogue.describe(key);
    console.log(`  ${(share * 100).toFixed(1).padStart(5)}%  ${d.slotLabel}: ${d.text}`);
  }
}

module.exports = { audit };
