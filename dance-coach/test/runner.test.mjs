import test from 'node:test';
import assert from 'node:assert/strict';
import { Runner } from '../runner.js';
import { Session } from '../engine.js';

// The beat check runs the lesson's timing with no lesson behind it.
test('the beat check counts every beat out loud without a lesson', { timeout: 8000 }, async () => {
  let t = 0, last = 0, on = false; const said = [];
  const now = () => { if (on) t += performance.now() / 1000 - last; last = performance.now() / 1000; return t; };
  const player = { time: now, play() { now(); on = true; }, pause() { now(); on = false; }, seek(x) { t = Math.max(0, x); }, rate() {}, mute() {} };
  const counter = { count: (n, wait, o = {}) => said.push([n, o.voice]), silence() {} };
  const r = new Runner({ session: { routine: { bpm: 240, firstBeat: 1.5 }, step: {} }, player, counter, speak: async () => {}, hush() {}, ui: { count() {}, step() {}, message() {} } });
  assert.equal(await r.pass({ from: 0, to: 0, mode: 'counts', rate: 1 }, () => true), true);
  assert.deepEqual(said.map((x) => x[0]), [5, 6, 7, 8, 1, 2, 3, 4, 5, 6, 7, 8]);
  assert.ok(said.every((x) => x[1] !== false));
});

test('learning a move is silent apart from the words, and the picture stops on each move', { timeout: 15000 }, async () => {
  let t = 0, last = 0, on = false, speed = 1; const said = [], counted = [], stops = [];
  const now = () => { if (on) t += (performance.now() / 1000 - last) * speed; last = performance.now() / 1000; return t; };
  const player = { time: now, play() { now(); on = true; }, pause() { now(); if (on) stops.push(t); on = false; }, seek(x) { now(); t = Math.max(0, x); }, rate(x) { speed = x; }, mute(m) { this.muted = m; } };
  const session = new Session({ bpm: 240, firstBeat: 1, sections: [{ name: 'A', count: 1 }], eights: [{ name: 'x', cue: 'On 1, step right; on 2, jump.' }] });
  session.dispatch('goto_eight', { number: 1 });
  const r = new Runner({ session, player, counter: { count: (n) => counted.push(n), silence() {} }, speak: async (l) => { said.push(...l); }, hush() {}, ui: { count() {}, step() {}, message() {}, piece() {}, move() {} } });
  assert.equal(await r.learn(session.step, () => true), true);
  assert.deepEqual(said, ['Watch this bit.', 'On 1,', 'step right', 'straight into 2,', 'jump', 'Bend your knees before it, and land softly.', "Don't stop in between. Your turn."]);
  assert.deepEqual(counted, []); assert.equal(player.muted, true);
  assert.ok(Math.abs(stops[1] - 1.0375) < 0.05 && Math.abs(stops[2] - 1.2875) < 0.05, stops.join());
});
