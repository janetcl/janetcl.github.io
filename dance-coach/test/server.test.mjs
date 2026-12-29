import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp, sessionConfig, CONTROL_TOOL } from '../server.mjs';
import { Session } from '../engine.js';
import { DEMO } from '../demo.js';

async function up(t, opts) {
  const s = createApp(opts); await new Promise((r) => s.listen(0, '127.0.0.1', r));
  t.after(() => { s.closeAllConnections(); s.close(); });
  return { url: `http://127.0.0.1:${s.address().port}` };
}
const post = (u, h = {}, body = {}) => fetch(`${u}/api/session`, { method: 'POST', headers: h, body: JSON.stringify(body) });

test('no key: app serves, live coach says why it is off', async (t) => {
  const a = await up(t, {});
  assert.equal((await fetch(a.url)).status, 200);
  assert.equal((await (await fetch(`${a.url}/api/config`)).json()).live, false);
  assert.equal((await post(a.url)).status, 503);
});
test('PIN, origin, model list and rate limit guard the key, which never reaches the browser', async (t) => {
  let sent;
  const a = await up(t, { key: 'sk-secret', pin: '4821', perHour: 5, fetchImpl: async (u, o) => { sent = JSON.parse(o.body); return new Response(JSON.stringify({ value: 'ek_1' })); } });
  assert.equal((await post(a.url)).status, 401);
  assert.equal((await post(a.url, { 'x-coach-pin': '4821', 'sec-fetch-site': 'cross-site' })).status, 403);
  const ok = await post(a.url, { 'x-coach-pin': '4821' }, { model: 'most-expensive-model', voice: 'cedar' });
  const text = await ok.text();
  assert.deepEqual(JSON.parse(text), { key: 'ek_1', model: 'gpt-realtime-2.1-mini' });
  assert.equal(sent.session.model, 'gpt-realtime-2.1-mini'); assert.equal(sent.session.audio.output.voice, 'cedar');
  assert.equal(typeof sessionConfig('m').session.instructions, 'string');
  let last; for (let i = 0; i < 5; i++) last = await post(a.url, { 'x-coach-pin': '4821' });
  assert.equal(last.status, 429);
});
test('only top-level page files are served', async (t) => {
  const a = await up(t, {});
  for (const p of ['/..%2fserver.mjs', '/%2e%2e/server.mjs', '/nope.js', '/server.mjs', '/package.json', '/live-session.json', '/test/server.test.mjs', '/%']) assert.equal((await fetch(a.url + p)).status, 404, p);
});
test('every action offered to the voice model is one the lesson understands', () => {
  for (const action of CONTROL_TOOL.parameters.properties.action.enum) {
    const s = new Session(DEMO); s.move(4);
    const r = s.dispatch(action, { rate: 0.5, mode: 'music', part: 'arms', number: 2, name: 'chorus' });
    assert.ok(r.ok, `${action}: ${r.message}`);
  }
});
