'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { findDrift, isClean } = require('../src/domain/guard');

test('the guard catches every genre the owner banned, and the things they heard go wrong', () => {
  const bad = {
    jazz: ['a jazzy piano', 'swung hats', 'smooth Rhodes chords', 'a muted trumpet', 'neo-soul keys'],
    funk: ['funky bass', 'a strutting bounce', 'brass band horns', 'a festive parade'],
    edm: ['EDM drop', 'techno kick', 'house piano', 'a big riser', 'festival trap'],
    pop: ['Disney pop', 'a playful pluck', 'bright and happy', 'bubblegum melody'],
    reggae: ['a reggae skank', 'dancehall drums'],
    rock: ['a slide guitar', 'banjo riff'],
    transitions: ['drum fills', 'a tom roll', 'DJ scratches', 'a reverse cymbal'],
    singing: ['a rapper on the verse', 'singing the hook'],
  };
  for (const [family, phrases] of Object.entries(bad)) {
    for (const phrase of phrases) {
      assert.ok(findDrift(phrase).some((h) => h.family === family), `"${phrase}" should be caught as ${family}; got ${JSON.stringify(findDrift(phrase))}`);
    }
  }
});

test('the guard catches artist names and comparisons', () => {
  for (const phrase of ['Lil Wayne type beat', 'in the style of Drake', 'a JID beat', 'sounds like Kanye', 'Timbaland drums']) {
    assert.ok(findDrift(phrase).some((h) => h.family === 'names'), phrase);
  }
});

test('the guard lets the house vocabulary through', () => {
  for (const phrase of ['slow heavy southern trap', 'deep low male choir hits as the hook', 'snappy military snare tuned high', 'booming long 808', 'chopped and rearranged', 'lots of empty space', 'gritty and triumphant']) {
    assert.deepEqual(findDrift(phrase), [], phrase);
  }
  assert.ok(isClean('trap')); // "rap" inside "trap" is not a hit
  assert.ok(isClean('Houston-style')); // nor "house"
});

test('allow lets a caller keep one named word', () => {
  assert.ok(!isClean('a rolling hat'));
  assert.ok(isClean('a rolling hat', { allow: /rolling/ }));
});
