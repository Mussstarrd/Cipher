'use strict';
/**
 * What this project believes about Suno, in one place. Sources: research/01-suno-platform.md and
 * research/07-suno-practice-2026-11.md (community-grade evidence; see the grades there).
 * Change a value only with a source, and note the date.
 *
 * Deliberately unused: uploads, Audio Influence, Cover, and MIDI in Create (launched 2026-11-04;
 * Simple mode and v6-wild only, with no Styles, Lyrics, Exclude or sliders: research/11 section on
 * MIDI). The owner's rule is that all steering is text and sliders.
 *
 * v6.1 and v6.1-wild came out on 2026-12-14 for subscribers (research/13-suno-v6-1.md, from Suno's
 * own announcement). Suno says v6.1 follows longer, more detailed prompts and bracketed "production
 * cues" more closely and holds its quality to the end of a long song, and that v6.1-wild varies
 * more and "will keep the space in between instruments" on a minimal experimental track. A sound
 * with `model: 'wild'` (Odd) is set to the wild model; every other sound uses the default.
 */
const SUNO = {
  verifiedOn: '2026-12-25',
  models: { default: 'v6.1', wild: 'v6.1-wild' },
  limits: { style: 1000, lyrics: 5000, exclude: 1000, title: 80 },
  /** A Style field is a list of decisions. Nobody recommends filling the 1000 characters. */
  styleTarget: { minChars: 240, maxChars: 620, minDecisions: 10, maxDecisions: 18 },
  /**
   * Seen in the owner's own takes, 2026-12-08 (research/12-owner-takes.md): with the Instrumental
   * switch on, Suno hides the Lyrics box and sends an empty one. So the switch follows the roll's
   * form (version 4, research/14): on for a loop roll, which has no Lyrics, and off for a roll
   * with sections, which is kept instrumental by the [Instrumental] first line, tags with no
   * bare text, and "vocals" in Exclude. `settings.instrumental` below is overwritten per block.
   */
  instrumentalHidesLyrics: true,
  /**
   * The settings a block names are the ones on the owner's own form, read from their screenshots of
   * the Suno phone app on 2026-12-25 (research/12-owner-takes.md, "Suno's own form"). The mode menu
   * reads "Advanced Song". There is no Duration control and no Max Mode on that form: both were
   * listed here until that day, from community notes about another screen, and every block told the
   * owner to set two things they could not find.
   */
  settings: {
    mode: 'Advanced Song',
    instrumental: false,
    variety: 'Off',
  },
  /**
   * The form's own order on the phone, top to bottom. The page lays a beat out in this order and
   * `formatBlock` prints it in this order. The Instrumental pill sits inside the Lyrics card; the
   * Exclude box and the three sliders are inside More Options, which is shut until tapped; the
   * title is the last box.
   */
  formOrder: ['model', 'instrumental', 'lyrics', 'style', 'exclude', 'sliders', 'title'],
};

module.exports = { SUNO };
