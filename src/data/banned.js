'use strict';
/**
 * Words that may never appear in a generated prompt, grouped by where they pull the music.
 * Each family is something the owner has heard go wrong in a rendered take and named. The guard
 * (src/domain/guard.js) checks every vocabulary string and every finished prompt against these.
 *
 * Two sources: the owner's ear, and research/11-suno-lexicon.md, which counted the company each
 * word keeps in published Suno prompts. That is how some of the owner's own words got here:
 * "swagger" lives in g-funk and funk-brass prompts, "defiant" only in rock prompts, "tuba" and
 * "trombone" in brass-band and banda prompts, "marching" snares in drumline prompts, "riff" in rock,
 * and "baritone" is always a singer.
 * The feeling stays; the prompt says it in words Suno has seen next to trap (docs/DESIGN.md).
 *
 * Add a word here when the ear finds a new one. Never remove one without a listening test.
 *
 * Removed on the owner's word (2026-12-13, research/12): "head-nod", after a Banger whose prompt
 * carried it and the owner asking for "more head nod"; and "anthem", after the owner asked for
 * takes that "come on as an anthem". Each is used in one small pool (NODS, ANTHEMS in
 * src/data/shared.js) so the ratings can say whether it earns its place. And "whistle" (2026-12-25):
 * the owner asked for a lead that is a "hum or whistle or a grunt" in place of a chopped voice; it is
 * one hook on the Rebel pad and nowhere else.
 */
const DRIFT = {
  jazz: ['jazz\\w*', 'swing\\w*', 'swung', 'bebop', 'sax\\w*', 'rhodes', 'wurlitzer', 'vibraphone', 'upright bass', 'walking bass', 'brushed', 'brushes', 'lounge', 'smooth', 'neo-?soul', 'fusion', 'big band', 'dixieland', 'ragtime', 'scat', 'trumpets?', 'flutes?', 'clarinet', 'elevator', 'mellow', 'chill\\w*', 'lo-?fi', 'electric piano', 'soulful', 'warm\\w*', 'laid-back', 'behind the beat', 'live', 'gospel', 'dusty', 'boom bap', 'underground', 'east coast', 'trap soul', 'soul trap', 'conscious'],
  funk: ['funk\\w*', 'disco', 'boogie', 'wah', 'slap bass', 'clav\\w*', 'groov\\w*', 'strut\\w*', 'bounc\\w*', 'brass band', 'second-line', 'festive', 'parade', 'carnival', 'tambourines?', 'congas?', 'bongos?', 'cowbell', 'tubas?', 'sousaphone', 'trombones?', 'marching', 'drumline', 'fanfare', 'horn section', 'horn stabs?', 'celebratory', 'handclaps?', 'danceable', 'breakbeats?', 'old school', 'west coast', 'dirty south', 'crunk', 'hyphy', 'talkbox', 'swagger\\w*'],
  edm: ['edm', 'house', 'techno', 'trance', 'dubstep', 'rave', 'electro', 'hardstyle', 'drum and bass', 'dnb', 'future bass', 'synthwave', 'supersaw', 'sidechain\\w*', 'festival', 'club', 'dancefloor', 'four on the floor', 'risers?', 'build-?ups?', 'drops?', 'glitch\\w*', 'arpeggi\\w*', 'synth stabs?', 'euphoric', 'futuristic', 'electronic', 'pumping', 'wobble', 'rage', 'hyperpop'],
  pop: ['pop', 'bubblegum', 'disney', 'kids', 'cartoon', 'playful', 'cheerful', 'happy', 'sunny', 'bright', 'cute', 'sweet', 'sparkl\\w*', 'ukulele', 'glockenspiel', 'xylophone', 'marimba', 'music box', 'toy', 'party', 'feel-good', 'uplifting', 'tropical', 'k-pop', 'catchy', 'upbeat', 'glossy', 'polished', 'pluck\\w*', 'radio', 'lush', 'fun', 'snaps?'],
  reggae: ['reggae', 'dancehall', 'ska', 'dub', 'calypso', 'island', 'skank\\w*', 'afrobeats?', 'off-?beat', 'riddim', 'dembow', 'afro'],
  rock: ['guitars?', 'banjo', 'dobro', 'mandolin', 'harmonica', 'fiddle', 'rock', 'metal', 'punk', 'country', 'bluegrass', 'zydeco', 'riffs?', 'stadium', 'arena', 'stomp\\w*', 'defiant', 'band', 'drum kit', 'power chords'],
  transitions: ['fills?', 'roll(s|ing|ed)?', 'sweeps?', 'transitions?', 'toms?', 'tom-toms?', 'crash(es)?', 'scratch\\w*', 'turntabl\\w*', 'dj', 'vinyl', 'tape stop', 'reverse\\w*', 'breakdowns?', 'intro', 'outro', 'bridge', 'interlude', 'pickup', 'lead-in', 'turnaround'],
  score: ['cinematic', 'epic', 'film score', 'soundtrack', 'trailer', 'orchestra', 'symphon\\w*', 'ambient', 'ethereal', 'new age', 'low brass', 'timpani', 'swells?'],
  singing: ['rap', 'rapper', 'rapping', 'sing', 'sings', 'singing', 'singer', 'sung', 'lyrics?', 'verse about', 'ad-?libs?', 'spoken', 'talking', 'baritone', 'tenor', 'falsetto'],
};

/**
 * Artists, producers and labels. Suno rewrites a prompt that carries a name, and the point of this
 * project is to describe a sound, never to borrow one.
 */
const NAMES = [
  'lil wayne', 'weezy', 'j\\.? ?cole', 'bigxthaplug', 'big x tha plug', 'big x the plug', 'jid', 'j\\.i\\.d', 'connor price', 't\\.i\\.', 'tip harris',
  'ludacris', 'jadakiss', 'usher', 'drake', 'kanye', 'jay-?z', 'just blaze', 'timbaland', 'pharrell', 'neptunes', 'mannie fresh', 'swizz beatz',
  'dj toomp', 'lil jon', 'metro boomin', 'zaytoven', 'bangladesh', 'boi-?1da', 'alchemist', 'dj premier', 'dr\\.? dre', 'kendrick', 'travis scott',
  'future', 'young thug', 'gucci mane', 'jeezy', 'rick ross', 'three 6 mafia', 'dj screw', 'j dilla', 'madlib', 'tay keith', 'mike will', 'southside',
  'pi\'erre', 'wheezy', 'cash money', 'roc-?a-?fella', 'dreamville', 'ovo',
  'machine gun kelly', 'mgk', 'post malone', 'otis redding', 'green day', 'all-?american rejects', 'funkadelic', 'maggot brain', 'justin bieber', 'bieber',
  'mike jones', 'swishahouse', 'paul wall', 'slim thug', 'jdsnevermissin', 'josh jds', 'anderson \\.?paak', 'paak', 'e-?40',
];

module.exports = { DRIFT, NAMES };
