'use strict';
/**
 * Plain-text views of a block and of the rating summary, for the terminal and for anything that
 * is pasted or sent. Pure: data in, text out. The fields come in Suno's own order.
 */
const { describe } = require('./catalogue');
const { REASONS } = require('./learn');

const fence = (text) => ['```', text, '```'].join('\n');
const onOff = (value) => (value ? 'On' : 'Off');

/** One line of everything to set in Suno outside the three text fields. */
function settingsLine(block) {
  const s = block.settings;
  return [
    `Model ${s.model}`, `${s.mode} mode`, `Instrumental ${onOff(s.instrumental)}`, `Variety ${s.variety}`, `Max Mode ${onOff(s.maxMode)}`,
    `Weirdness ${block.sliders.weirdness}`, `Style Influence ${block.sliders.styleInfluence}`, `Duration ${s.duration}`,
  ].join(' | ');
}

/** A copy-ready block: title, settings, then Lyrics, Styles and Exclude Styles each in its own fence. */
function formatBlock(block) {
  const lines = [
    `# ${block.title}`,
    `${block.sound.name} | ${block.bpm} BPM${block.halfTime ? ' half-time' : ''} | ${block.density} | seed ${block.seed}`,
    '',
    `SETTINGS: ${settingsLine(block)}`,
    '',
    'LYRICS', fence(block.lyrics), '',
    `STYLES (${block.style.length} characters)`, fence(block.style), '',
    'EXCLUDE STYLES', fence(block.exclude),
  ];
  if (!block.qa.ok) lines.push('', 'QA ERRORS', ...block.qa.errors.map((e) => `- ${e}`));
  if (block.qa.warnings.length) lines.push('', 'QA WARNINGS', ...block.qa.warnings.map((w) => `- ${w}`));
  return lines.join('\n');
}

const ingredientLine = (x) => {
  const d = describe(x.key);
  return `- ${d.slotLabel}: ${d.text} (x${x.multiplier.toFixed(2)}; ${x.up} up, ${x.down} down)`;
};

/** @param {ReturnType<import('./learn').summarize>} summary */
function formatSummary(summary) {
  const lines = [`${summary.total} rated: ${summary.bangers} bangers, ${summary.ok} ok, ${summary.trash} trash`];
  const reasons = Object.entries(summary.reasons).sort((a, b) => b[1] - a[1]);
  if (reasons.length) lines.push('', 'Why takes were rejected', ...reasons.map(([id, n]) => `- ${REASONS[id].label}: ${n}`));
  if (summary.best.length) lines.push('', 'Rolling more of', ...summary.best.map(ingredientLine));
  if (summary.worst.length) lines.push('', 'Rolling less of', ...summary.worst.map(ingredientLine));
  return lines.join('\n');
}

module.exports = { formatBlock, formatSummary, settingsLine };
