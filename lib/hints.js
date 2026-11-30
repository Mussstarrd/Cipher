'use strict';
/**
 * Hints: one extra, strange ingredient per roll that keeps a sample from sounding like the
 * preset. Four families, each a physical description with a handle, never a label:
 *
 *   fuzzlament   a mournful fuzz-and-wah guitar lament with tape echo trailing behind it
 *   machineglitch an industrial, bit-reduced, skipping-disc machine texture
 *   staxtwitch   nervous horn jabs, guitar chucks and tambourine bursts recorded hot to tape
 *   hits         a uniquely described piano or string HIT STRUCTURE (a rhythmic cell, how it
 *                is struck and damped)
 *
 * A hint takes the counter's seat about half the time (lane.hintShare). It gets a short tag in
 * the head ("the crying fuzz guitar, faint"), a `hint:` line in the Style field after the drums
 * line, and its handle reaches the Lyrics tags through {HINT}. The samples these were learned
 * from are named only in research/06-addictive-sound-theory.md.
 *
 * HOOK devices (from earworm research: short contour, one unusual interval, repetition with one
 * change, an ending left unresolved, a gap right before the hook) go into the lead line.
 */

const HINT_FAMILIES = {
  machineglitch: {
    frame: 'an industrial machine texture cut into the beat',
    sources: [
      
      'a machine-shop clank sampled and tuned to the key, hard-clipped on every hit|the tuned clank',
      'a bit-reduced industrial hit that repeats like a damaged disc, three skips then silence|the skipping-disc hit',
      
      'a short noise burst gated into a mechanical rhythm, cold and dry|the gated noise',
      'a pitch-dropped sample stab mangled through a ring modulator, metallic and wrong|the ring-mod stab',
      'a drum loop resampled through a broken converter, the bits splintering on the snare|the splintered loop',
      'a hydraulic hiss and a steel door slam sampled and placed as percussion, tuned down|the steel door',
      'metal-on-metal hits and machine noise used as percussion, each one tuned to the key|the tuned metal hits',
      'a two-bar loop cut into pieces and reassembled out of order so it skips on beat 3 every bar, the skip identical every time|the skipping loop',
      'gated noise bursts that open with the snare and shut with it, the length of a sixteenth|the snare-gated noise',
      'one piano chord cut into a digital stutter, repeating in sixteenths for half a bar then stopping dead|the stuttered chord',
      'tape-warped keys, the pitch sagging a quarter tone at the end of each chord|the warped keys',
    ],
    character: [
      'bit-reduced until the edges splinter',
      'retriggered off the grid like a skipping disc',
      'ring-modulated to a cold metallic edge',
      'hard-clipped on every hit, the tail cut dead',
      'the pitch falling on each repeat like a dying motor',
      'gated in uneven bursts, never twice the same',
      'resampled at a low rate so the top end turns to grit',
      'detuned a quarter tone against the key',
    ],
    roles: [
      'a glitch in the gaps between the lead\'s phrases',
      'twitching in and out under the hook, never on the one',
      'one appearance before the switch, then gone',
      'quietly through the verse, arriving on the last hook unannounced',
      'answering the snare with one skip per bar',
    ],
    tagWord: 'glitching',
  },
  hits: {
    frame: 'struck and damped by hand over the beat',
    sources: [
      'a grand piano struck in a 3+2 pattern, five hits per bar, the last damped by hand|the piano hits',
      'an upright piano hit on beat 1 and the and of 3, the sustain pedal stamped down after each hit|the stamped piano',
      'a string section stab slammed on beat 1, then three quieter stabs falling by half steps|the falling string stabs',
      'a piano octave hit on the e of 1, cut dead, answered by one low note on 4|the octave hit',
      'a prepared piano cluster struck twice then muted with the palm, the strings buzzing|the palm-muted cluster',
      'a string section hit chopped to a 16th and struck in a 3+3+2 pattern, dry|the chopped string hits',
      'a piano chord slammed with both hands then one bass note a 16th late, four times then nothing|the hand-slammed chord',
      'a low piano note struck hard on 2 and 4 with the snare, the hammer thud louder than the pitch|the piano thud',
      'a string stab pitched down an octave and struck in a 2+3 pattern, the tail cut on the snare|the low string stab',
      
      'a grand piano struck in short damped hits, the sustain pedal off, every note cut by the hand|the damped piano hits',
      'piano hits on a 3+3+2 cell across one bar of sixteenths, the same cell every bar, the last hit a sixteenth late|the 3+3+2 piano',
      'piano hits damped by the palm on the strings inside the lid, more thud than tone|the lid-damped piano',
      'one piano chord with the sustain pedal stamped down on beat 4 and released on beat 1, blooming and cut|the stamped chord',
      'chord stabs played from drum pads like a drum part, each stab the length of a sixteenth, three per bar|the pad stabs',
      'a prepared piano with felt on the hammers, two notes stabbed in 3+2 across the first half of the bar|the felt piano stabs',
      'a sampled whole-band chord hit, one slam, pitched to the key and placed on beat 1 only|the sampled slam',
    ],
    character: [
      'every hit a different force, by hand',
      'damped by hand before the next hit',
      'recorded close, the hammer thud louder than the note',
      'the sustain pedal creaking under the hits',
      'pitched down a whole step so it sounds heavy',
      'the last hit of each bar left to ring',
      'hard-clipped so each hit cracks',
      'sampled off a sample, the hiss left in',
    ],
    roles: [
      'the hook\'s backbone, every bar, identical',
      'in the hook only, out for the verse',
      'answering the lead with one hit per phrase',
      'twice per bar through the verse, four times in the hook',
      'alone with the drums for the last eight bars',
    ],
    tagWord: 'hand-struck',
  },
  foundsound: {
    frame: 'a real object recorded close and placed as an instrument',
    sources: [
      'a wooden chair creaking in rhythm, recorded close, tuned down|the creaking chair',
      'coins tipped onto a wooden table, each one a different pitch, cut to the grid|the tipped coins',
      'a dripping tap recorded in a tiled room, the drips tuned to the key|the tuned drip',
      'a bicycle wheel ticking as it spins down, slowing across the bar|the bicycle wheel',
      'a zippo lighter clicking open and shut as percussion, dry|the lighter click',
      'a glass bottle blown across the top, one breathy low note|the bottle note',
      'a typewriter key clack sampled and tuned, four notes|the typewriter',
      'keys jangling in a pocket, filtered dark, in rhythm|the pocket keys',
      
      'a car door shutting, sampled, tuned to the key, placed on beat 3|the car door',
    ],
    character: ['recorded close, the room left in', 'tuned by ear, a few cents off', 'gated so each hit stops dead', 'pitched down until it sounds heavy', 'hard-clipped on every hit', 'dry, up the middle, quiet'],
    roles: ['once in the whole song, in the second verse', 'barely there, under the hats, the whole way', 'twice only', 'only in the last four bars', 'one hit per phrase, answering the lead'],
    tagWord: 'hidden',
    sprinkle: true,
  },
  lowbrass: {
    frame: 'one low horn note',
    sources: [
            'a sousaphone pumping the root under the 808 for one bar in four|the sousaphone',
            'a baritone horn holding one note under the hook, a little flat|the baritone note',
      'a tuba and an 808 playing the same note, the tuba a hair late|the tuba double',
    ],
    character: ['blown so hard it rasps', 'a little out of tune, so it sounds real', 'recorded close, the valve clicks left in', 'pitched down off an old sample', 'doubled by the 808 on the root'],
    roles: ['once per phrase, answering the lead', 'under the hook only', 'once in the whole song, in the last verse', 'twice only', 'one note on beat 3, every other pass silent'],
    tagWord: 'low',
    sprinkle: true,
  },
};

const HINT_WEIGHTS = [['hits', 3], ['machineglitch', 2], ['foundsound', 3], ['lowbrass', 3]];
/** The sprinkled families: a mystery ingredient that appears once or twice and sends the track over the edge. */
const SPRINKLE_WEIGHTS = [['foundsound', 3], ['lowbrass', 2], ['hits', 1]];

/** Hook devices from earworm research; one goes into the lead line. */
const HOOK_DEVICES = [
  'the hook is three notes and a rest, and the rest is the hook',
  'the hook repeats four times, the fourth time with one note changed',
  'the phrase stops one note short of the root, every time',
  
  'one unusual leap in the middle of a plain contour, the leap never resolved',
  'the hook answers itself an octave down on the repeat',
  'the last note of the hook lands a 16th early every time',
    'the same two bars, the second time one note sour',
  'the hook is two notes, the second held until the snare cuts it',
  'the melody circles the fifth and never lands on the root until the last bar',
  'the hook is the lead\'s phrase with the middle note missing',
  'a four-note motif that climbs then falls, the third note a tritone leap the ear does not expect, the same four notes every pass',
  'one note struck on every eighth for two bars, the same pitch, then one note a half step down on the last eighth',
  'the lead moves in sixteenths while the drums sit half-time, so the motif feels quick and the pocket feels heavy',
  'a five-note motif on a simple rise-and-fall shape, the second note always a sixteenth late, every pass',
  'the motif plays four times, on the fourth pass one note a half step lower and the rest identical',
];

module.exports = { HINT_FAMILIES, HINT_WEIGHTS, SPRINKLE_WEIGHTS, HOOK_DEVICES };
