import test from 'node:test';
import assert from 'node:assert/strict';
import { answer, suggestions } from '../answers.js';
import { Session } from '../engine.js';
import { LINES, fixedLines } from '../lines.js';

const make = (cue = 'On 1, step right, both arms up; on 2, cross your left foot over. On 5, right arm out; on 6 and, jump.') => {
  const s = new Session({ source: {}, bpm: 100, firstBeat: 0, sections: [{ name: 'Verse', count: 1 }], eights: [{ name: 'x', cue }] });
  s.dispatch('goto_eight', { number: 1 }); return s;
};
const said = (q, s = make(), here) => answer(q, s, here).lines.join(' ');

test('what is on a count', () => {
  assert.equal(said("What's on one?"), 'On 1, step right at the same time, both arms up');
  assert.equal(said('what do I do on 5 again'), 'On 5, right arm out');
  assert.equal(said('what happens on six'), 'On 6 and, jump'); // nothing on 6 itself, so the half after it
  assert.equal(said('what is on count 3'), LINES.nothing);
});
test('which arm or foot, for the part being taught', () => {
  assert.equal(said('Which arm?'), 'On 1, both arms up');
  assert.equal(said('which foot goes first'), 'On 1, step right On 2, cross your left foot over');
  const s = make(); s.dispatch('next');
  assert.equal(said('which hand is it', s), 'On 5, right arm out');
  while (s.step.phase === 'learn') s.dispatch('next');
  assert.equal(said('what was that', s, { eight: 0, c: 1 }), 'On 2, cross your left foot over'); // while counting: the last move shown
});
test('how to do it gives the tip and shows it again', () => {
  const a = answer('How do I do that?', make());
  assert.deepEqual(a, { lines: ['Keep your weight on your right foot as you cross.', LINES.slowly], action: 'again' });
  assert.equal(said('how do i do the move on 5'), 'On 5, right arm out');
});
test('commands still work, and it owns up to what it cannot answer', () => {
  assert.equal(answer('Slower', make()).action, 'slower');
  assert.equal(answer('the weather is nice', make()).unknown, true);
  const warm = make(); warm.move(0); assert.equal(said('what is on 3', warm), LINES.notYet);
});
test('every suggestion gets a real answer in words that are recorded', () => {
  const rec = new Set(fixedLines());
  for (let i = 0; i < 12; i++) {
    const s = make(); s.move(i);
    for (const q of suggestions(s, { eight: 0, c: 4 })) { const a = answer(q, s, { eight: 0, c: 4 }); assert.ok(!a.unknown && a.lines.every((l) => rec.has(l)), `${q}: ${JSON.stringify(a)}`); }
  }
});
