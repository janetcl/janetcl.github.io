import test from 'node:test';
import assert from 'node:assert/strict';
import { fitTaps, MediaClock, rangeOf } from '../beats.js';
import { youtubeId, parseOutline, toOutline, blankOutline } from '../routine.js';
import { buildPlan, Session, estimateMinutes } from '../engine.js';
import { parseCommand } from '../commands.js';
import { existsSync } from 'node:fs';
import { DEMO } from '../demo.js';
import { fixedLines, routineLines, VOICES } from '../lines.js';
import { CLIPS, LEADS } from '../clips/index.js';
import { usageCost, estimateSession } from '../cost.js';

const routine = (n, bpm = 120) => ({ bpm, firstBeat: 4, ...parseOutline(blankOutline(n)) });
let seed = 7;
const noise = (s) => { let x = 0; for (let i = 0; i < 6; i++) { seed = (seed * 16807) % 2147483647; x += seed / 2147483647 - 0.5; } return x * s * 1.41; };

test('taps with human jitter and a missed beat recover the tempo', () => {
  const taps = [...Array(24).keys()].filter((i) => i !== 9).map((i) => 3 + i * 0.5 + noise(0.02));
  const f = fitTaps(taps);
  assert.equal(f.bpm, 120);
  assert.ok(Math.abs(f.firstBeat - 3) < 0.03);
});
test('a second burst of taps fixes a fractional tempo, or is refused as too far', () => {
  const p = 60 / 97.4;
  let used = 0;
  for (let k = 0; k < 300; k++) {
    const at = (i) => 2 + i * p + noise(0.02);
    const burst = (from) => [...Array(16).keys()].map((i) => at(i + from));
    const near = fitTaps([...burst(0), ...burst(56)]);
    if (!near.tooFar) { used++; assert.ok(Math.abs(near.bpm - 97.4) < 0.15, `near ${near.bpm}`); }
    const far = fitTaps([...burst(0), ...burst(400)]);
    assert.ok(far.tooFar || Math.abs(far.bpm - 97.4) < 0.05, `far ${far.bpm}`);
  }
  assert.ok(used > 285, `only ${used} of 300 usable`);
});
test('too few taps give no answer', () => assert.equal(fitTaps([1, 2, 3]), null));

test('the clock stays smooth over coarse player time and holds on a stall', () => {
  const c = new MediaClock(); let worst = 0, est;
  for (let i = 0; i < 400; i++) { const w = i * 0.025; est = c.sample(Math.floor((w * 0.75) / 0.1875) * 0.1875 , w, 0.75); if (i > 80) worst = Math.max(worst, Math.abs(est - w * 0.75)); }
  assert.ok(worst < 0.06, `worst ${worst}`);
  const frozen = c.raw; let end;
  for (let i = 400; i < 600; i++) end = c.sample(frozen, i * 0.025, 0.75);
  assert.ok(end - est < 0.5);
});

test('YouTube links', () => {
  for (const u of ['https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=3', 'youtu.be/dQw4w9WgXcQ?si=x', 'https://youtube.com/shorts/dQw4w9WgXcQ', 'dQw4w9WgXcQ']) assert.equal(youtubeId(u), 'dQw4w9WgXcQ');
  for (const u of ['https://evil.com/watch?v=dQw4w9WgXcQ', 'hello', '']) assert.equal(youtubeId(u), null);
});
test('outline round-trips', () => {
  const t = '# Verse\nStep touch: right, left\nBody roll\n\n# Chorus\nPunch: up: down';
  assert.equal(toOutline(parseOutline(t)), t);
});

test('short routines follow the requested teach and chain order', () => {
  const p = buildPlan(routine(3)).map((s) => `${s.phase}${s.from === undefined ? '' : ` ${s.from + 1}-${s.to + 1} ${s.mode} ${s.rate}`}`);
  assert.deepEqual(p, ['warmup', 'preview 1-3 music 1', 'learn 1-1 moves 0.5', 'teach 1-1 counts 0.5', 'learn 2-2 moves 0.5', 'teach 2-2 counts 0.5', 'chain 1-2 counts 0.75', 'chain 1-2 music 0.75', 'chain 1-2 music 1',
    'learn 3-3 moves 0.5', 'teach 3-3 counts 0.5', 'chain 1-3 counts 0.75', 'chain 1-3 music 0.75', 'chain 1-3 music 1', 'fullrun 1-3 music 1', 'recap']);
});
test('long routines chain inside a section, and that is what makes them fit', () => {
  const r = routine(40);
  const chains = buildPlan(r).filter((s) => s.phase === 'chain');
  assert.ok(chains.every((s) => s.to - s.from < 4));
  assert.ok(estimateMinutes(r, buildPlan(r, 'all')) > 2.5 * estimateMinutes(r));
});
test('every step has a script, title and description', () => {
  const s = new Session(routine(12));
  for (let i = 0; i < s.plan.length; i++) { s.move(i); assert.ok(s.script().length && s.title() && s.describe()); }
});
test('dispatch: jumps, limits, repeats', () => {
  const s = new Session(routine(12));
  assert.equal(s.dispatch('back').ok, false);
  assert.ok(s.dispatch('goto_eight', { number: 2 }).moved); assert.equal(s.step.from, 1);
  assert.equal(s.dispatch('goto_eight', { number: 99 }).ok, false); assert.equal(s.step.from, 1);
  s.dispatch('slower'); assert.equal(s.step.rate, 0.25); assert.equal(s.dispatch('slower').ok, false);
  s.dispatch('again'); s.dispatch('next'); assert.notEqual(s.step.rate, 0.25);
  assert.ok(s.dispatch('goto_section', { name: 'part 3' }).moved); assert.equal(s.step.from, 8);
  assert.equal(s.recap().list[0].n, 2);
  assert.equal(s.dispatch('rm -rf').ok, false);
});

test('spoken commands', () => {
  const S = ['Verse', 'Chorus'];
  const c = (t) => { const r = parseCommand(t, S); return r && [r.action, ...Object.values(r.args)].join(' '); };
  assert.equal(c('Go back to the second 8-count'), 'goto_eight 2');
  assert.equal(c('go to eight count five'), 'goto_eight 5');
  assert.equal(c('skip to the chorus'), 'goto_section Chorus');
  assert.equal(c('Again, please'), 'again');
  assert.equal(c("I don't get it"), 'again');
  assert.equal(c("OK I've got it"), 'next');
  assert.equal(c('just the arms'), 'focus arms');
  assert.equal(c('slow it down'), 'slower');
  assert.equal(c('which hand goes up first?'), null);
  assert.equal(c('five six seven eight'), null);
});

test('cost: cached tokens bill at the cached rate', () => {
  const u = { input_token_details: { audio_tokens: 1000, text_tokens: 1000, cached_tokens_details: { audio_tokens: 1000, text_tokens: 0 } }, output_token_details: { audio_tokens: 1000, text_tokens: 0 } };
  assert.equal(usageCost(u, 'gpt-realtime-2.1').toFixed(4), ((1000 * 0.4 + 1000 * 4 + 1000 * 64) / 1e6).toFixed(4));
  assert.ok(estimateSession('gpt-realtime-2.1').total < 5);
});
test('range maths', () => assert.deepEqual(rangeOf(routine(4), 1, 2), [8, 16]));

test('every standard line, demo line and count is recorded in every voice', () => {
  const need = new Set([...fixedLines(), ...routineLines(DEMO)]);
  const s = new Session(DEMO);
  for (let i = 0; i < s.plan.length; i++) for (const f of ['full', 'arms', 'feet']) { s.move(i); s.focus = f; s.script().forEach((l) => need.add(l)); if (s.step.phase === 'learn') s.pieces().forEach((p) => p.steps.forEach((x) => x.lines.forEach((l) => need.add(l)))); }
  for (const v of VOICES) {
    for (const l of need) assert.ok(CLIPS[l] && existsSync(new URL(`../clips/${v.id}/${CLIPS[l]}.mp3`, import.meta.url)), `${v.id}: ${l}`);
    for (let n = 1; n <= 8; n++) assert.ok(existsSync(new URL(`../clips/${v.id}/n${n}.mp3`, import.meta.url)));
    assert.equal(LEADS[v.id].length, 8);
  }
});
