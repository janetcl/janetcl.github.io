import test from 'node:test';
import assert from 'node:assert/strict';
import { Runner } from '../runner.js';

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
