import test from 'node:test';
import assert from 'node:assert/strict';
import { describe, beatsOf, tell, callFor, flip, isAutoName, PHRASES, AGAIN, OTHER } from '../moves.js';
import { Session } from '../engine.js';
import { cueLines, nameLine, fixedLines, routineLines } from '../lines.js';

// A stick dancer with known moves. Sides here are the SCREEN's sides.
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5) * 0.02;
const ARMS = { up: [0.3, -0.9], wide: [0.95, 0.05], down: [0.1, 1], chest: [-0.1, 0.35], across: [-0.75, 0.3], head: [-0.2, -0.45] };
function body({ r = 'down', l = 'down', x = 0.5, lift = '', crouch = 0, spread = 0.25, away = false }) {
  const T = 0.2, p = Array.from({ length: 33 }, () => [x, 0.3]);
  const hip = 0.55 + crouch * T, sh = hip - T, floor = 0.55 + 1.9 * T;
  const [RS, LS] = away ? [1, 0] : [0, 1]; // landmark offset for the screen's right / left
  for (const [side, o, arm] of [[1, RS, r], [-1, LS, l]]) {
    const s = [x + side * 0.35 * T, sh], [dx, dy] = ARMS[arm];
    p[11 + o] = s; p[13 + o] = [s[0] + (side * dx * T) / 2, sh + (dy * T) / 2]; p[15 + o] = [s[0] + side * dx * T, sh + dy * T]; p[23 + o] = [x + side * 0.15 * T, hip];
    const up = lift === (side > 0 ? 'right' : 'left');
    p[25 + o] = [x + side * (spread + (up ? 0.4 : 0)) * T, up ? hip + 0.2 * T : (hip + floor) / 2]; p[27 + o] = [x + side * spread * T, floor - (up ? 0.8 * T : 0)];
  }
  p[0] = [x, sh - 0.45 * T];
  return p.map(([a, b]) => [a + rnd(), b + rnd()]);
}
/** poses: one per count. */
function film(poses, bpm = 106, first = 2) {
  const p = 60 / bpm, track = Object.assign([], { coveredTo: Infinity });
  for (let t = 0; t < first + poses.length * p; t += 1 / 12) track.push({ t, p: body(poses[Math.max(0, Math.min(poses.length - 1, Math.floor((t - first) / p + 0.08)))]) });
  return [track, { bpm, firstBeat: first }];
}
const N = {};
const eight = [{ r: 'up' }, { r: 'up' }, { r: 'wide', l: 'wide' }, { r: 'wide', l: 'wide' }, { x: 0.6 }, { x: 0.6 }, { x: 0.6, lift: 'left' }, { x: 0.6, crouch: 0.7 }];

test('known moves come back on the right counts and sides', () => {
  const [m] = describe(...film(eight), 1);
  for (const want of ['On 1, right arm up', 'On 3, both arms out', 'On 7, lift your left knee', 'On 8, bend your knees']) assert.ok(m.cue.includes(want), `${want} not in: ${m.cue}`);
  assert.match(m.cue, /On 5, [^.]*step right/);
});
test('a dancer facing away is described by the same screen sides', () => {
  assert.equal(describe(...film(eight.map((q) => ({ ...q, away: true }))), 1)[0].cue, describe(...film(eight), 1)[0].cue);
});
test('walking away from the camera is not a jump, but a hop is', () => {
  const walk = film(Array(9).fill(N)), hop = film(Array(9).fill(N));
  for (const f of walk[0]) f.p = f.p.map(([x, y]) => [x, y - 0.03 * f.t]);
  for (const f of hop[0]) if (Math.abs(f.t - (2 + (4.15 * 60) / 106)) < 0.13) f.p = f.p.map(([x, y]) => [x, y - 0.08]);
  assert.doesNotMatch(describe(...walk, 1)[0].cue, /jump/);
  assert.match(describe(...hop, 1)[0].cue, /On 5, jump/);
});
test('a turn is noticed', () => {
  const poses = [N, N, N, N, { away: true }, { away: true }, { away: true }, { away: true }, ...Array(16).fill(N)];
  assert.match(describe(...film(poses), 1)[0].cue, /On 5, turn/);
});
test('unwatched 8-counts stay blank and standing still is not dressed up', () => {
  const [track, r] = film([...eight.slice(0, 7), N, ...Array(8).fill(N)]);
  assert.equal(describe(track, r, 2)[1].cue, 'On 1, groove in place.');
  track.coveredTo = 7;
  const out = describe(track, r, 2);
  assert.ok(out[0]); assert.equal(out[1], null);
});
test('everything the coach works out is already recorded, so nothing needs downloading', () => {
  const m = describe(...film(eight), 1)[0], fixed = new Set(fixedLines());
  assert.ok(cueLines(m).every((l) => fixed.has(l)), cueLines(m).join('|'));
  assert.equal(nameLine(m), null); assert.ok(isAutoName(m.name));
  assert.deepEqual(routineLines({ eights: [m] }), []);
  assert.equal(beatsOf('Roll your hips. Then clap.'), null);
});
test('mirroring swaps sides and stays recorded', () => {
  assert.equal(flip('On 1, right arm up. On 2, step left.'), 'On 1, left arm up. On 2, step right.');
  assert.ok(PHRASES.every((p) => PHRASES.includes(flip(p))));
});

test('arms and legs on the same count are both kept', () => {
  const m = describe(...film([N, N, { r: 'up', l: 'up', lift: 'right' }, N, N, N, N, N]), 1)[0];
  const b = beatsOf(m.cue).find((x) => x.c === 2);
  assert.deepEqual([b.feet, b.arms], [['lift your right knee'], ['both arms up']], m.cue);
});
test('moves between the counts are heard', () => {
  const half = [N, N, N, N, N, { r: 'up', l: 'up' }, N, N, N, N, N, N, N, N, N, N];
  const [track, r] = film(half, 212); // one pose per half count at 106
  assert.match(describe(track, { ...r, bpm: 106 }, 1)[0].cue, /On 3 and, both arms up/);
});
test('a repeated half is taught as a repeat', () => {
  const b = (cue) => tell(beatsOf(cue), 'feet').slice(-1)[0];
  assert.equal(b('On 1, step right. On 3, lift your left knee. On 5, step right. On 7, lift your left knee.'), AGAIN);
  assert.equal(b('On 1, step right. On 3, lift your left knee. On 5, step left. On 7, lift your right knee.'), OTHER);
  assert.equal(b('On 1, step right. On 3, lift your left knee. On 5, step left.'), 'step left');
});
const lesson = (cue) => new Session({ source: { type: 'file' }, bpm: 100, firstBeat: 0, sections: [{ name: 'A', count: 2 }], eights: [{ name: 'Step right', cue }, { name: 'x', cue: 'Roll your hips.' }] });
test('feet, then arms, then both, and never a layer with nothing in it', () => {
  const s = lesson('On 1, step right, both arms up. On 3, arms crossed.');
  s.dispatch('goto_eight', { number: 1 });
  assert.equal(s.step.part, 'feet'); assert.deepEqual(s.callAt(0, 0).calls, ['Step right!']); assert.ok(!s.script().includes('both arms up'));
  s.dispatch('next'); assert.equal(s.step.part, 'arms'); assert.deepEqual(s.callAt(0, 0).calls, ['Arms up!']);
  s.dispatch('next'); assert.equal(s.step.part, undefined); assert.deepEqual(s.callAt(0, 0).calls, ['Step right!', 'Arms up!']);
  s.dispatch('next'); assert.equal(s.step.from, 1); assert.equal(s.step.part, undefined);
  s.dispatch('back'); assert.equal(s.step.from, 0);
  const only = lesson('On 1, step right.'); only.dispatch('goto_eight', { number: 1 }); assert.equal(only.step.part, undefined);
});
test('every move has a short call', () => { for (const p of PHRASES) if (p !== 'groove in place') assert.ok(callFor(p), p); });
