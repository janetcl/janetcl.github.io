// Optional: only the live voice coach needs this. Static files plus one endpoint that trades the OpenAI key for a short-lived
// browser key. No dependencies.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { timingSafeEqual, createHash } from 'node:crypto';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('.', import.meta.url));
const MODELS = ['gpt-realtime-2.1-mini', 'gpt-realtime-2.1'];
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };

export const INSTRUCTIONS = `You are a dance teacher coaching one person live, by voice, while they dance.
Speak like a person in the room: warm, brief, at most two short sentences.
The app plays the clip, keeps time and counts out loud. Never count beats or count anyone in yourself.
Each turn ends with a "Lesson state" line from the app. Trust the newest one. Describe a move only from its text there. If it says NO DESCRIPTION, say you have no notes for that move and offer to replay it slower. Never guess.
Call control when they want the lesson to change: again, slower, just the arms, go to the chorus. Say at most a few words with it.
Only call next when they clearly say they are ready.
If the audio is music, counting, breathing or talk not meant for you, call control with action "none" and say nothing.
If they mention pain or dizziness, call pause and tell them to stop and rest.`;

export const CONTROL_TOOL = {
  type: 'function', name: 'control', description: 'Change what the lesson is doing.',
  parameters: {
    type: 'object', required: ['action'], additionalProperties: false,
    properties: {
      action: { type: 'string', enum: ['next', 'back', 'again', 'slower', 'faster', 'set_speed', 'set_mode', 'focus', 'goto_eight', 'goto_section', 'full_run', 'finish', 'pause', 'resume', 'none'] },
      rate: { type: 'number', enum: [0.25, 0.5, 0.75, 1], description: 'For set_speed' },
      mode: { type: 'string', enum: ['counts', 'music'], description: 'For set_mode' },
      part: { type: 'string', enum: ['full', 'arms', 'feet'], description: 'For focus' },
      number: { type: 'integer', description: 'For goto_eight, starting at 1' },
      name: { type: 'string', description: 'For goto_section' },
    },
  },
};

export function sessionConfig(model) {
  return {
    expires_after: { anchor: 'created_at', seconds: 60 },
    session: {
      type: 'realtime', model, instructions: INSTRUCTIONS, tools: [CONTROL_TOOL], tool_choice: 'auto',
      max_output_tokens: 600,
      // Old turns are dropped early: lesson state is resent every turn, so history is mostly cost.
      truncation: { type: 'retention_ratio', retention_ratio: 0.5, token_limits: { post_instructions: 3000 } },
      audio: {
        input: { noise_reduction: { type: 'far_field' }, turn_detection: { type: 'server_vad', threshold: 0.6, silence_duration_ms: 600, create_response: false, interrupt_response: true } },
        output: { voice: 'marin' },
      },
    },
  };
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
        let asked; try { asked = JSON.parse(raw || '{}').model; } catch { return json(res, 400, { error: 'Bad request.' }); }
        const model = MODELS.includes(asked) ? asked : MODELS[0];
        const r = await fetchImpl('https://api.openai.com/v1/realtime/client_secrets', { method: 'POST', headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' }, body: JSON.stringify(sessionConfig(model)) });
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
