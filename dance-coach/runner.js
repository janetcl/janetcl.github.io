// Plays the current step: coach line, count-in, clip, then loop or move on.
import { period, beatTime, beatAt, rangeOf, MediaClock } from './beats.js';

const PREROLL = 4; // counts 5, 6, 7, 8
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export class Runner {
  /** ui: { step(), count(n, playing), message(text) }, speak(text) resolves when the coach stops talking. */
  constructor({ session, player, counter, speak, hush, ui }) {
    Object.assign(this, { session, player, counter, speak, hush, ui });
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
  /** One pass over the range. Resolves false if the video never starts. */
  async pass(st, live) {
    const r = this.session.routine, p = period(r);
    const [start, end] = rangeOf(r, st.from, st.to);
    const lead = beatTime(r, st.from * 8 - PREROLL);
    this.cue(st);
    // Not enough video before count 1: count in over the paused first frame.
    if (lead < 0) {
      this.player.seek(start);
      for (let i = 0; i < PREROLL; i++) this.counter.count(5 + i, 0.15 + (i * p) / st.rate);
      for (let i = 0; i < PREROLL; i++) { await sleep((p / st.rate) * 1000); if (!live()) return true; this.ui.count(5 + i, false); }
    }
    this.clock.reset();
    const from = lead < 0 ? start : lead;
    let scheduled = Math.round(beatAt(r, from)) - 1, shown = null, moved = false;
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
        if (wait < 0.11 && next < (st.to + 1) * 8) {
          scheduled = next;
          const inCount = next < st.from * 8;
          if (st.mode === 'counts' || inCount) this.counter.count((((next % 8) + 8) % 8) + 1, wait);
        }
        const cur = Math.floor(b + 0.02);
        if (cur !== shown && t < end) { shown = cur; this.ui.count((((cur % 8) + 8) % 8) + 1, cur >= st.from * 8, Math.floor(cur / 8)); }
        if (t >= end - 0.02) { this.player.pause(); finish(true); }
      }, 20);
    });
  }
}
