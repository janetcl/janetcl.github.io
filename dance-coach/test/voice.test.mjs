// The live coach's event handling, against a fake data channel. This checks our
// logic only. It is not evidence that the real API behaves this way.
import test from 'node:test';
import assert from 'node:assert/strict';
import { LiveCoach } from '../voice.js';

function rig(opts = {}) {
  const log = [], sent = [], mic = { enabled: false };
  const c = new LiveCoach({
    model: 'gpt-realtime-2.1-mini', budget: 5, describe: () => 'Lesson state: x', onCost() {}, onEnd: (w) => log.push(`end ${w}`),
    onState: (s) => log.push(s), onWords: (w) => log.push(`"${w}"`), onAction: (a) => { log.push(`do ${a}`); return { ok: a !== 'bad' }; }, ...opts,
  });
  c.dc = { readyState: 'open', send: (s) => sent.push(JSON.parse(s)), close() {} };
  c.mic = { getAudioTracks: () => [mic], getTracks: () => [{ stop() {} }] };
  const call = (action) => ({ type: 'response.done', response: { status: 'completed', usage: {}, output: [{ type: 'function_call', call_id: 'c1', arguments: JSON.stringify({ action }) }] } });
  return { c, log, sent, mic, call, ev: (type, o = {}) => c.handle({ type, ...o }) };
}
const spoke = { type: 'response.done', response: { status: 'completed', usage: {}, output: [{ type: 'message' }] } };

test('a question goes out with the lesson state, and the microphone is shut while the coach answers', () => {
  const { c, log, sent, mic, ev } = rig();
  c.listen(); assert.equal(mic.enabled, true);
  ev('input_audio_buffer.speech_started'); ev('input_audio_buffer.committed');
  assert.equal(mic.enabled, false);
  assert.deepEqual(sent.map((s) => s.type), ['conversation.item.create', 'response.create']);
  assert.match(sent[0].item.content[0].text, /Lesson state/);
  ev('output_audio_buffer.started'); ev('response.output_audio_transcript.delta', { delta: 'Your ' }); ev('response.output_audio_transcript.delta', { delta: 'left.' });
  c.handle(spoke); assert.equal(mic.enabled, false); // text is done before the sound is
  ev('output_audio_buffer.stopped'); assert.equal(mic.enabled, true); // room for a follow-up
  assert.deepEqual(log, ['listening', 'thinking', 'talking', '"Your "', '"Your left."', 'listening']);
  c.rest();
});
test('silence closes the microphone by itself', async () => {
  const { c, log, mic } = rig();
  c.listen(20); await new Promise((r) => setTimeout(r, 40));
  assert.equal(mic.enabled, false); assert.deepEqual(log, ['listening', 'quiet']);
});
test('a command runs once; noise ends quietly; a refused command is explained', () => {
  const { c, log, sent, call } = rig();
  c.listen(); c.handle(call('next')); assert.deepEqual(log, ['listening', 'do next', 'quiet']);
  log.length = 0; c.listen(); c.handle(call('none')); assert.deepEqual(log, ['listening', 'quiet']);
  c.listen(); sent.length = 0; c.handle(call('bad'));
  assert.deepEqual(sent.map((s) => s.type), ['conversation.item.create', 'response.create']); c.rest();
});
test('going back to dancing cuts the coach off, and a late answer does nothing', () => {
  const { c, log, sent, ev, call } = rig();
  c.askText('Which arm?'); ev('response.created'); ev('output_audio_buffer.started');
  c.rest();
  assert.ok(sent.some((s) => s.type === 'response.cancel') && sent.some((s) => s.type === 'output_audio_buffer.clear'));
  log.length = 0; c.handle(call('next')); ev('output_audio_buffer.stopped'); assert.deepEqual(log, []);
});
test('the session ends at its budget', () => {
  const { c, log } = rig({ budget: 0.01 });
  c.handle({ type: 'response.done', response: { status: 'completed', output: [], usage: { output_token_details: { audio_tokens: 1000 } } } });
  assert.match(log.join(), /end The \$0.01 budget/);
});
