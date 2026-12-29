import test from 'node:test';
import assert from 'node:assert/strict';
import { describe, beatsOf, pieces, flip, isAutoName, PHRASES, AGAIN, OTHER } from '../moves.js';
import { Session } from '../engine.js';
import { nameLine, fixedLines, routineLines } from '../lines.js';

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
  for (const want of ['on 1, right arm up', 'on 3, both arms out', 'on 7, lift your left knee', 'on 8, bend your knees']) assert.ok(m.cue.toLowerCase().includes(want), `${want} not in: ${m.cue}`);
  assert.match(m.cue, /on 5, [^.;]*step right/i);
});
test('a dancer facing away is described by the same screen sides', () => {
  assert.equal(describe(...film(eight.map((q) => ({ ...q, away: true }))), 1)[0].cue, describe(...film(eight), 1)[0].cue);
});
test('walking away from the camera is not a jump, but a hop is', () => {
  const walk = film(Array(9).fill(N)), hop = film(Array(9).fill(N));
  for (const f of walk[0]) f.p = f.p.map(([x, y]) => [x, y - 0.03 * f.t]);
  for (const f of hop[0]) if (Math.abs(f.t - (2 + (4.15 * 60) / 106)) < 0.13) f.p = f.p.map(([x, y]) => [x, y - 0.08]);
  assert.doesNotMatch(describe(...walk, 1)[0].cue, /jump/);
  assert.match(describe(...hop, 1)[0].cue, /on 5, jump/i);
});
test('a turn is noticed', () => {
  const poses = [N, N, N, N, { away: true }, { away: true }, { away: true }, { away: true }, ...Array(16).fill(N)];
  assert.match(describe(...film(poses), 1)[0].cue, /on 5, turn/i);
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
  const said = pieces(beatsOf(m.cue)).flatMap((p) => p.steps.flatMap((x) => x.lines));
  assert.ok(said.length > 5 && said.every((l) => fixed.has(l)), said.join('|'));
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
  assert.match(describe(track, { ...r, bpm: 106 }, 1)[0].cue, /on 3 and, both arms up/i);
});
const taught = (cue, part) => pieces(beatsOf(cue), part).map((p) => (p.whole ? 'all' : p.steps.map((x) => x.c + 1).join('-')));
test('a repeated half is taught as a repeat', () => {
  const b = (cue) => pieces(beatsOf(cue)).filter((p) => !p.whole).at(-1).steps.at(-1).lines.at(-1);
  assert.equal(b('On 1, step right. On 3, lift your left knee. On 5, step right. On 7, lift your left knee.'), AGAIN);
  assert.equal(b('On 1, step right. On 3, lift your left knee. On 5, step left. On 7, lift your right knee.'), OTHER);
  assert.equal(b('On 1, step right. On 3, lift your left knee. On 5, step left.'), 'step left');
});
test('moves that flow are taught together, and a stop starts a new piece', () => {
  assert.deepEqual(taught('On 1, step right; on 2, both arms up; on 3, turn around. On 5, jump; on 6, bend your knees.'), ['1-2-3', '5-6', 'all']);
  const [p] = pieces(beatsOf('On 1, step right; on 2, bend your knees, both arms up. On 3, jump.'));
  assert.deepEqual(p.steps[1].lines, ['straight into 2,', 'bend your knees', 'at the same time,', 'both arms up']);
  // A long run is cut up, but the next piece still starts from the move before it.
  const long = pieces(beatsOf('On 1, step right; on 2, step left; on 3, step right; on 4, jump; on 5, turn around; on 6, jump.'));
  assert.ok(long.filter((x) => !x.whole).every((x) => x.steps.length <= 3)); assert.equal(long[1].from, long[1].steps[0].c - 1); assert.equal(long[1].steps[0].lines[0], `straight into ${long[1].steps[0].c + 1},`);
});
test('dropping the arms does not invent a flow across a stop', () => {
  const p = pieces(beatsOf('On 1, step right. On 2, both arms up; on 3, jump.'), 'feet');
  assert.equal(p[0].steps[1].lines[0], 'Then on 3,');
});
test('a held pose is a stop, and constant motion is a flow', () => {
  const held = describe(...film([N, N, { r: 'up', l: 'up' }, { r: 'up', l: 'up' }, { r: 'wide', l: 'wide' }, { r: 'wide', l: 'wide' }, N, N]), 1)[0].cue;
  assert.match(held, /On 3, both arms up\. On 5, both arms out\./);
  const [track, r] = film(Array(9).fill(N));
  // The arms sweep up and out without ever slowing.
  for (const f of track) { const k = (f.t - r.firstBeat) / (60 / r.bpm) / 2 * Math.PI; for (const [i, sd] of [[11, -1], [12, 1]]) { const s = f.p[i]; for (const [j, d] of [[2, 0.5], [4, 1]]) f.p[i + j] = [s[0] + sd * Math.sin(k) * 0.2 * d, s[1] - Math.cos(k) * 0.2 * d]; } }
  assert.match(describe(track, r, 1)[0].cue, /; on /);
});
const lesson = (cue) => new Session({ source: { type: 'file' }, bpm: 100, firstBeat: 0, sections: [{ name: 'A', count: 2 }], eights: [{ name: 'Step right', cue }, { name: '8-count 2', cue: '' }] });
test('learning walks through the pieces before any counting, and blank 8-counts skip it', () => {
  const s = lesson('On 1, step right, both arms up; on 2, jump. On 5, arms crossed.');
  s.dispatch('goto_eight', { number: 1 });
  assert.equal(s.step.phase, 'learn'); assert.equal(s.pieces().length, 3);
  s.dispatch('next'); s.dispatch('next'); assert.equal(s.at, 2); assert.equal(s.step.phase, 'learn');
  s.dispatch('back'); assert.equal(s.at, 1); s.dispatch('next');
  s.dispatch('next'); assert.deepEqual([s.step.phase, s.step.mode], ['teach', 'counts']);
  s.dispatch('goto_eight', { number: 1 }); s.dispatch('focus', { part: 'feet' });
  assert.deepEqual(s.rows(0).map((b) => [...b.feet, ...b.arms]), [['step right'], ['jump']]);
  s.dispatch('goto_eight', { number: 2 }); assert.equal(s.step.phase, 'teach');
  while (s.step.phase !== 'learn') assert.ok(s.dispatch('back').ok);
  assert.equal(s.step.from, 0);
});
test('teaching time goes where the difficulty is', () => {
  const how = (cue) => { const s = lesson(cue); s.dispatch('goto_eight', { number: 1 }); return [s, s.approach()]; };
  assert.equal(how('On 1, both arms up.')[1].tries.length, 1);
  const [s, hard] = how('On 1, turn around, right arm up; on 1 and, kick your left leg out, both arms out.');
  assert.deepEqual(hard.tries.map((t) => t[1]), [0.25, 0.5, 0.5]);
  assert.equal(hard.tips.filter(Boolean).length, 1);
  // The tip is not repeated, unless they ask for the move again.
  assert.equal(s.approach().tips.filter((t) => t === hard.tips.find(Boolean)).length, 0);
  s.dispatch('again'); assert.ok(s.approach().tips.includes(hard.tips.find(Boolean)));
});
test('a piece already learned is only danced, and asking again brings the explanation back', () => {
  const s = lesson('On 1, step right; on 2, both arms up.');
  s.routine.eights[1].cue = 'On 5, step left; on 6, both arms up.';
  s.dispatch('goto_eight', { number: 1 }); assert.ok(s.approach().explain);
  s.dispatch('goto_eight', { number: 2 }); const p = s.approach(); assert.equal(p.explain, false); assert.match(p.intro[0], /other side/);
  s.dispatch('again'); assert.ok(s.approach().explain); assert.equal(s.approach().tries[0][1], 0.25);
  s.dispatch('goto_eight', { number: 1 }); assert.ok(s.approach().explain); // its own first telling is not "already known"
});
test('asking for a move again makes later moves like it count as harder', () => {
  const s = lesson('On 1, step right, right arm up; on 2, cross your left foot over.');
  s.dispatch('goto_eight', { number: 1 }); assert.equal(s.approach().tries[0][1], 0.5);
  s.dispatch('again'); s.dispatch('again'); s.stuck = null;
  assert.equal(s.approach().tries[0][1], 0.25);
});
