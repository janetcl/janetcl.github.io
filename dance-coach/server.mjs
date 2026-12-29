// Optional: only the live voice coach needs this. Static files plus one endpoint that trades the OpenAI key for a short-lived
// browser key. No dependencies.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { timingSafeEqual, createHash } from 'node:crypto';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('.', import.meta.url));
const SPEC = JSON.parse(readFileSync(new URL('./live-session.json', import.meta.url))); // shared with cloud/live_modal.py
const MODELS = SPEC.models;
export const CONTROL_TOOL = SPEC.session.tools[0];
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };

export function sessionConfig(model, voice = SPEC.voices[0]) {
  const session = structuredClone(SPEC.session);
  Object.assign(session, { model, instructions: session.instructions.join('\n') });
  session.audio.output.voice = voice;
  return { expires_after: { anchor: 'created_at', seconds: 60 }, session };
}

const same = (a, b) => timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());

export function createApp({ key = '', pin = '', fetchImpl = fetch, perHour = 10 } = {}) {
  let minted = [];
  const json = (res, code, body) => { res.writeHead(code, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(JSON.stringify(body)); };
  return createServer(async (req, res) => {
    try {
      const path = new URL(req.url, 'http://x').pathname;
      if (path === '/api/config') return json(res, 200, { live: Boolean(key), pin: Boolean(pin), models: MODELS });
      if (path === '/api/session') {
        if (req.method !== 'POST') return json(res, 405, { error: 'Use POST.' });
        // Another site must not be able to spend this key through a visitor's browser.
        if (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site'] !== 'same-origin') return json(res, 403, { error: 'Wrong origin.' });
        if (!key) return json(res, 503, { error: 'The live coach is off: the server has no OPENAI_API_KEY.' });
        // Every attempt counts, so the PIN cannot be guessed quickly either.
        minted = minted.filter((t) => Date.now() - t < 3600e3);
        if (minted.length >= perHour) return json(res, 429, { error: 'Too many live sessions this hour.' });
        minted.push(Date.now());
        if (pin && !same(pin, String(req.headers['x-coach-pin'] || ''))) return json(res, 401, { error: 'That PIN is not right.' });
        let raw = '';
        for await (const c of req) { raw += c; if (raw.length > 2000) return json(res, 413, { error: 'Too large.' }); }
        let asked; try { asked = JSON.parse(raw || '{}'); } catch { return json(res, 400, { error: 'Bad request.' }); }
        const model = MODELS.includes(asked?.model) ? asked.model : MODELS[0], voice = SPEC.voices.includes(asked?.voice) ? asked.voice : SPEC.voices[0];
        const r = await fetchImpl('https://api.openai.com/v1/realtime/client_secrets', { method: 'POST', headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' }, body: JSON.stringify(sessionConfig(model, voice)) });
        if (!r.ok) { console.error('OpenAI', r.status, (await r.text()).slice(0, 500)); return json(res, 502, { error: `OpenAI refused the session (${r.status}). See the server log.` }); }
        return json(res, 200, { key: (await r.json()).value, model });
      }
      const name = path === '/' ? 'index.html' : decodeURIComponent(path.slice(1));
      const file = join(ROOT, name);
      if (!/^(clips\/(\w+\/)?)?[\w-]+\.\w+$/.test(name) || !TYPES[extname(name)]) return json(res, 404, { error: 'Not found.' });
      const data = await readFile(file);
      // YouTube needs the Referer header (its error 153).
      res.writeHead(200, { 'content-type': TYPES[extname(file)], 'cache-control': 'no-cache', 'referrer-policy': 'strict-origin-when-cross-origin', 'x-content-type-options': 'nosniff' });
      res.end(data);
    } catch (e) {
      if (e.code === 'ENOENT' || e instanceof URIError) return json(res, 404, { error: 'Not found.' });
      console.error(e.message);
      if (!res.headersSent) json(res, 500, { error: 'Something went wrong.' });
    }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { OPENAI_API_KEY: key = '', COACH_PIN: pin = '', HOST = '127.0.0.1', PORT = 5178 } = process.env;
  if (key && !pin && !['127.0.0.1', 'localhost'].includes(HOST)) {
    console.error('Set COACH_PIN before serving beyond this computer, or anyone who finds the address can spend your OpenAI credit.');
    process.exit(1);
  }
  createApp({ key, pin }).listen(PORT, HOST, () => console.log(`Dance coach on http://${HOST}:${PORT}  live coach: ${key ? 'on' : 'off (no OPENAI_API_KEY)'}`));
}
