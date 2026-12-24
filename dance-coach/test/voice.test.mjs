// The live coach's event handling, against a fake data channel. This checks our
// logic only. It is not evidence that the real API behaves this way.
import test from 'node:test';
import assert from 'node:assert/strict';
import { LiveCoach } from '../voice.js';

function rig(opts = {}) {
  const log = [], sent = [];
  const c = new LiveCoach({
    model: 'gpt-realtime-2.1-mini', budget: 5, describe: () => 'Lesson state: x', onStatus() {}, onCost() {}, onEnd: (w) => log.push(`end ${w}`),
    hold: () => { log.push('hold'); c.hush(); }, release: () => log.push('release'), onAction: (a) => { log.push(a); return { ok: a !== 'bad' }; }, ...opts,
  });
  c.dc = { readyState: 'open', send: (s) => sent.push(JSON.parse(s)), close() {} };
  const call = (action) => ({ type: 'response.done', response: { status: 'completed', usage: {}, output: [{ type: 'function_call', call_id: 'c1', arguments: JSON.stringify({ action }) }] } });
  return { c, log, sent, call, ev: (type, o = {}) => c.handle({ type, ...o }) };
}

test('a question pauses the clip, sends state, and resumes only after the coach stops talking', () => {
  const { c, log, sent, ev } = rig();
  ev('input_audio_buffer.speech_started');
  ev('input_audio_buffer.committed');
  assert.deepEqual(sent.map((s) => s.type), ['conversation.item.create', 'response.create']);
  ev('output_audio_buffer.started');
  c.handle({ type: 'response.done', response: { status: 'completed', usage: {}, output: [{ type: 'message' }] } });
  assert.deepEqual(log, ['hold']);
  ev('output_audio_buffer.stopped');
  assert.deepEqual(log, ['hold', 'release']);
});
test('a command runs once; background noise just resumes; a refused command is explained', () => {
  const { c, log, sent, call } = rig();
  c.handle(call('next')); assert.deepEqual(log, ['next']);
  c.handle(call('none')); assert.deepEqual(log, ['next', 'release']);
  sent.length = 0; c.handle(call('bad'));
  assert.deepEqual(sent.map((s) => s.type), ['conversation.item.create', 'response.create']);
});
test('a scripted line finishes when its audio does', async () => {
  const { c, sent, ev } = rig();
  let done = false; const p = c.say('hello').then(() => { done = true; });
  const tag = sent[0].response.metadata.tag;
  ev('response.created', { response: { id: 'r1', metadata: { tag } } }); ev('output_audio_buffer.started');
  c.handle({ type: 'response.done', response: { status: 'completed', metadata: { tag }, usage: {} } });
  await null; assert.equal(done, false);
  ev('output_audio_buffer.stopped'); await p; assert.equal(done, true);
});
test('talking over a scripted line cancels that exact line', async () => {
  const { c, sent, ev } = rig();
  const p = c.say('hello'); const tag = sent[0].response.metadata.tag;
  ev('response.created', { response: { id: 'r1', metadata: { tag } } });
  ev('input_audio_buffer.speech_started'); await p;
  assert.ok(sent.some((s) => s.type === 'response.cancel' && s.response_id === 'r1'));
});
test('the session ends at its budget', () => {
  const { c, log } = rig({ budget: 0.01 });
  c.handle({ type: 'response.done', response: { status: 'completed', output: [], usage: { output_token_details: { audio_tokens: 1000 } } } });
  assert.match(log.join(), /end The \$0.01 budget/);
});
