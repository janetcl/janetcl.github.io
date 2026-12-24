// Sample-accurate counts and clicks. Speech synthesis starts too unevenly to
// count a dancer in, so counts are short clips scheduled on the audio clock.
import { COUNT_CLIPS } from './count-clips.js';

export class Counter {
  constructor() { this.nudge = 0; this.live = new Set(); }
  /** Must be called from a tap: phones keep audio locked until then. */
  async unlock() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.out = this.ctx.createGain();
      this.out.connect(this.ctx.destination);
      this.ready = Promise.all(COUNT_CLIPS.map((b64) => {
        const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
        return new Promise((ok, no) => this.ctx.decodeAudioData(bytes.buffer, ok, no));
      })).then((c) => { this.clips = c; });
    }
    if (this.ctx.state !== 'running') await this.ctx.resume().catch(() => {});
    await this.ready.catch(() => {});
  }
  /** Schedule count 1-8 `delay` seconds from now. */
  count(n, delay, { voice = true, click = true } = {}) {
    if (!this.ctx) return;
    const at = this.ctx.currentTime + Math.max(0, delay - (this.ctx.outputLatency || 0) + this.nudge);
    if (voice && this.clips) this.play(this.clips[n - 1], at, 1);
    if (click) this.tone(n === 1 ? 1320 : 880, at, 0.04, 0.12);
  }
  play(buffer, at, gain) {
    const s = this.ctx.createBufferSource(), g = this.ctx.createGain();
    s.buffer = buffer; g.gain.value = gain; s.connect(g).connect(this.out); s.start(at); this.track(s);
  }
  tone(freq, at, len, gain, type = 'square', to = freq) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, at); o.frequency.exponentialRampToValueAtTime(to, at + len);
    g.gain.setValueAtTime(gain, at); g.gain.exponentialRampToValueAtTime(0.0008, at + len);
    o.connect(g).connect(this.out); o.start(at); o.stop(at + len + 0.02); this.track(o);
  }
  track(n) { this.live.add(n); n.onended = () => this.live.delete(n); }
  silence() { for (const n of this.live) { try { n.stop(); } catch {} } this.live.clear(); }
}
