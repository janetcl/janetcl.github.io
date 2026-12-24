// Plays the current step: coach line, count-in, clip, then loop or move on.
import { period, beatTime, beatAt, rangeOf, MediaClock } from './beats.js';

const PREROLL = 4; // counts 5, 6, 7, 8
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export class Runner {
  /** ui: { step(), count(n, playing), message(text) }, speak(text) resolves when the coach stops talking. */
  constructor({ session, player, counter, speak, hush, ui, recording }) { // no recording(): numbers only
    Object.assign(this, { session, player, counter, speak, hush, ui, recording });
    this.clock = new MediaClock();
    this.token = 0;
  }
  stop() {
    this.token++;
    clearInterval(this.timer);
    this.endPass?.();
    this.player.pause(); this.counter.silence(); this.hush();
  }
  /** Start (or restart) the current step. */
  async start({ talk = true } = {}) {
    this.stop();
    const me = this.token, live = () => me === this.token, s = this.session;
    s.paused = false;
    this.ui.step();
    const st = s.step;
    this.player.focus?.(s.focus);
    if (st.from !== undefined) this.cue(st);
    if (talk) await this.speak(s.script());
    if (!live() || st.phase === 'recap') return;
    if (st.phase === 'warmup') return; // waits for "next"
    do {
      const done = await this.pass(st, live);
      if (!live()) return;
      if (!done) { this.ui.message('The video did not start. Tap play on it, then Again.'); return; }
      await sleep(st.loop ? 250 : 500);
      if (!live()) return;
    } while (st.loop);
    if (s.dispatch('next').moved) this.start();
  }
  cue(st) {
    const r = this.session.routine;
    this.player.rate(st.rate); this.player.mute(st.mode === 'counts');
    this.player.seek(beatTime(r, st.from * 8 - PREROLL));
  }
  /** The words to call on each beat, cut to what can be said before the next ones. */
  async calls(st) {
    const beat = period(this.session.routine) / st.rate, at = [];
    for (let c = st.from * 8; c < (st.to + 1) * 8; c += 0.5) { const w = this.session.callAt(Math.floor(c / 8), c % 8).calls; if (w.length) at.push([c, w]); }
    const out = new Map();
    await Promise.all(at.map(async ([c, words], i) => {
      const room = ((at[i + 1]?.[0] ?? c + 2) - c) * beat + 0.08, say = [];
      let used = 0;
      for (const buffer of await Promise.all(words.map((w) => this.recording(w)))) if (buffer && (!say.length || used + buffer.duration <= room)) { say.push(buffer); used += buffer.duration; }
      if (say.length) out.set(c, say);
    }));
    return out;
  }
  /** Call the words `wait` seconds from now. Returns when the voice is free again. */
  call(buffers, wait, now, busy) {
    let at = Math.max(now + wait - 0.04, busy);
    if (at > now + wait + 0.2) return busy; // too late to mean this beat
    for (const b of buffers) { this.counter.play(b, this.counter.ctx.currentTime + at - now - (this.counter.ctx.outputLatency || 0) + this.counter.nudge, 1); at += b.duration; }
    return at;
  }
  /** One pass over the range. Resolves false if the video never starts. */
  async pass(st, live) {
    const r = this.session.routine, p = period(r);
    const [start, end] = rangeOf(r, st.from, st.to);
    const lead = beatTime(r, st.from * 8 - PREROLL);
    this.cue(st);
    const calls = st.mode === 'counts' && this.recording ? await this.calls(st) : new Map();
    if (!live()) return true;
    // Not enough video before count 1: count in over the paused first frame.
    if (lead < 0) {
      this.player.seek(start);
      for (let i = 0; i < PREROLL; i++) this.counter.count(5 + i, 0.15 + (i * p) / st.rate);
      for (let i = 0; i < PREROLL; i++) { await sleep((p / st.rate) * 1000); if (!live()) return true; this.ui.count(5 + i, false); }
    }
    this.clock.reset();
    const from = lead < 0 ? start : lead;
    let busy = 0, half = Math.round(beatAt(r, from)) - 1, scheduled = half, shown = null, moved = false;
    const began = performance.now();
    this.player.play();
    return new Promise((done) => {
      const finish = (v) => { clearInterval(this.timer); this.endPass = null; done(v); };
      this.endPass = () => finish(true);
      this.timer = setInterval(() => {
        const now = performance.now() / 1000, raw = this.player.time();
        // Seeks are asynchronous: ignore time from before the jump lands.
        if (!moved) {
          if (raw < from - 1 || raw > end || raw <= from + 0.01) { if (performance.now() - began > 9000) { this.player.pause(); finish(false); } return; }
          moved = true;
        }
        const t = this.clock.sample(raw, now, st.rate), b = beatAt(r, t);
        const next = Math.max(scheduled + 1, Math.ceil(b - 0.15));
        const wait = (beatTime(r, next) - t) / st.rate;
        if (wait < 0.25 && next < (st.to + 1) * 8) {
          scheduled = next;
          const inCount = next < st.from * 8;
          if (st.mode === 'counts' || inCount) {
            const call = calls.get(next);
            this.counter.count((((next % 8) + 8) % 8) + 1, wait, { voice: !call && now + wait > busy - 0.05 });
            if (call) busy = this.call(call, wait, now, busy);
          }
        }
        // Moves on the "and".
        const h = Math.max(half + 1, Math.ceil(b - 0.65)), hw = (beatTime(r, h + 0.5) - t) / st.rate;
        if (hw < 0.25 && h < (st.to + 1) * 8) { half = h; const call = calls.get(h + 0.5); if (call) busy = this.call(call, hw, now, busy); }
        const cur = Math.floor(b + 0.02);
        if (cur !== shown && t < end) { shown = cur; this.ui.count((((cur % 8) + 8) % 8) + 1, cur >= st.from * 8, Math.floor(cur / 8)); }
        if (t >= end - 0.02) { this.player.pause(); finish(true); }
      }, 20);
    });
  }
}
