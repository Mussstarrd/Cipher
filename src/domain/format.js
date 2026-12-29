'use strict';
/**
 * Plain-text views of a block and of the rating summary, for the terminal and for anything that
 * is pasted or sent. Pure: data in, text out. The fields come in Suno's own order.
 */
const { describe } = require('./catalogue');
const { REASONS } = require('./learn');

const fence = (text) => ['```', text, '```'].join('\n');
const onOff = (value) => (value ? 'On' : 'Off');

/** What is set at the top of Suno's Create form, before the text fields. */
function settingsLine(block) {
  const s = block.settings;
  return [`${s.mode}`, `Model ${s.model}`, `Instrumental ${onOff(s.instrumental)}`].join(' | ');
}

/** The sliders, which Suno shows under Exclude Styles. */
function slidersLine(block) {
  return [`Weirdness ${block.sliders.weirdness}`, `Style Influence ${block.sliders.styleInfluence}`, `Variety ${block.settings.variety}`].join(' | ');
}

const DENSITY_WORD = { full: 'full', sparse: 'sparse', bare: 'bare' };
const FORM_WORD = { loop: 'one loop', sections: 'sections', switch: 'beat switch' };

/** What kind of roll it is, in the words of the page's dials. */
function describeRoll(block) {
  return [`${block.sound.name}${block.anthem ? ' anthem' : ''}`, `${block.bpm} BPM${block.halfTime ? ' half-time' : ''}`, DENSITY_WORD[block.density], block.rhythm, FORM_WORD[block.form], ...(block.splice ? ['splice'] : []), ...(block.dna && block.sound.id !== 'anomaly' ? ['Anomaly DNA'] : [])].join(' | ');
}

/**
 * A copy-ready block in the order Suno lays it out: settings, Lyrics, Styles, Exclude Styles, then
 * the sliders. A loop roll has the Instrumental switch on and no Lyrics box to fill.
 */
function formatBlock(block) {
  const lines = [
    `# ${block.title}`,
    `${describeRoll(block)} | seed ${block.seed}`,
    '',
    `SETTINGS: ${settingsLine(block)}`,
    '',
    ...(block.lyrics ? ['LYRICS', fence(block.lyrics), ''] : ['LYRICS: none. Instrumental is on, so Suno hides the box.', '']),
    `STYLES (${block.style.length} characters)`, fence(block.style), '',
    'EXCLUDE STYLES', fence(block.exclude), '',
    `SLIDERS: ${slidersLine(block)}`,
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

module.exports = { formatBlock, formatSummary, settingsLine, slidersLine, describeRoll };
