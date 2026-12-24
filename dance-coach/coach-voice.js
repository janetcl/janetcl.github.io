// The coach's voice: Kokoro-82M (Apache-2.0). Standard lines are recordings.
// Lines written for one routine are made on this device, then kept.
import { CLIPS, LEADS } from './clips/index.js';

const db = new Promise((ok) => {
  try {
    const q = indexedDB.open('eightcount-voice', 1);
    q.onupgradeneeded = () => q.result.createObjectStore('lines');
    q.onsuccess = () => ok(q.result); q.onerror = () => ok(null);
  } catch { ok(null); }
});
const idb = async (mode, run) => {
  const d = await db; if (!d) return undefined;
  return new Promise((ok) => { const r = run(d.transaction('lines', mode).objectStore('lines')); r.onsuccess = () => ok(r.result); r.onerror = () => ok(undefined); });
};

export class CoachVoice {
  constructor(counter, id) { this.counter = counter; this.id = id; this.buffers = new Map(); this.talking = false; this.jobs = new Map(); }

  /** Load counts for a voice. Call after the audio is unlocked. */
  async use(id = this.id) {
    this.id = id;
    const counts = await Promise.all(LEADS[id].map(async (lead, i) => ({ lead, buffer: await this.file(`n${i + 1}`) })));
    if (this.id === id) this.counter.counts = counts.every((c) => c.buffer) ? counts : null;
  }
  file(name) {
    const url = `clips/${this.id}/${name}.mp3`;
    if (!this.buffers.has(url)) {
      const p = fetch(url).then((r) => { if (!r.ok) throw new Error(url); return r.arrayBuffer(); })
        .then((b) => new Promise((ok, no) => this.counter.ctx.decodeAudioData(b, ok, no)))
        .catch(() => { this.buffers.delete(url); return null; });
      this.buffers.set(url, p);
    }
    return this.buffers.get(url);
  }
  async line(text) {
    if (CLIPS[text]) return this.file(CLIPS[text]);
    const key = `${this.id}|${text}`;
    if (!this.buffers.has(key)) {
      const pcm = await idb('readonly', (s) => s.get(key));
      if (!pcm) return null;
      const b = this.counter.ctx.createBuffer(1, pcm.length, 24000);
      b.copyToChannel(Float32Array.from(pcm, (v) => v / 32767), 0);
      this.buffers.set(key, b);
    }
    return this.buffers.get(key);
  }
  async missing(lines) {
    const have = await Promise.all(lines.map(async (t) => CLIPS[t] || Boolean(await idb('readonly', (s) => s.count(`${this.id}|${t}`)))));
    return lines.filter((_, i) => !have[i]);
  }

  /** Speak lines in order. A line with no recording stays on screen, with time to read it. */
  async say(lines) {
    this.hush();
    const me = (this.turn = Symbol('turn'));
    this.talking = true;
    const loaded = lines.map((t) => this.line(t));
    for (let i = 0; i < lines.length && this.turn === me; i++) {
      const b = await loaded[i];
      if (this.turn !== me) return;
      await new Promise((done) => {
        let timer;
        this.skip = () => { clearTimeout(timer); done(); };
        const ms = b && this.counter.ctx.state === 'running' ? b.duration * 1000 + (/[.!?]$/.test(lines[i]) ? 140 : 60) : Math.min(4000, 400 + lines[i].split(' ').length * 220);
        if (b) this.source = this.counter.play(b, this.counter.ctx.currentTime + 0.02, 1);
        timer = setTimeout(done, ms);
      });
    }
    if (this.turn === me) this.talking = false;
  }
  hush() { this.turn = null; this.talking = false; try { this.source?.stop(); } catch {} this.source = null; this.skip?.(); }

  /** Make recordings for these lines on this device. onProgress({ loading } | { done, total }). */
  async make(lines, onProgress) {
    const id = this.id, todo = await this.missing(lines);
    if (!todo.length) return onProgress({ done: 0, total: 0 });
    this.cancel();
    const w = (this.worker = new Worker(new URL('./voice-worker.js', import.meta.url), { type: 'module' }));
    let done = 0;
    await new Promise((ok, no) => {
      this.abort = () => { w.terminate(); ok(); };
      w.onerror = () => no(new Error('The voice could not start on this device.'));
      w.onmessage = async ({ data: m }) => {
        if (m.error) return no(new Error(m.error));
        if (m.loading !== undefined) return onProgress({ loading: m.loading });
        await idb('readwrite', (s) => s.put(m.pcm, `${id}|${m.text}`));
        onProgress({ done: ++done, total: todo.length });
        if (done === todo.length) ok();
      };
      w.postMessage({ voice: id, lines: todo });
    }).finally(() => { w.terminate(); if (this.worker === w) this.worker = null; });
  }
  cancel() { if (this.worker) this.abort(); }
}
