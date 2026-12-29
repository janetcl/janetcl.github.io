// Plays the current step: coach line, count-in, clip, then loop or move on.
// Learning a move has its own path, with no beat, no count-in and no music.
import { period, beatTime, beatAt, rangeOf, MediaClock } from './beats.js';
import { LINES } from './lines.js';

const PREROLL = 4; // counts 5, 6, 7, 8
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export class Runner {
  /** ui: { step(), count(n, playing), piece(p), move(count or null), message(text) }, speak(lines) resolves when the coach stops talking. */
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
    const intro = talk ? s.script() : [];
    if (intro.length) await this.speak(intro);
    if (!live() || st.phase === 'recap') return;
    if (st.phase === 'warmup') return; // waits for "next"
    do {
      const done = await (st.phase === 'learn' ? this.learn(st, live) : this.pass(st, live));
      if (!live()) return;
      if (!done) { this.ui.message('The video did not start. Tap play on it, then Again.'); return; }
      await sleep(st.loop ? 250 : 500);
      if (!live()) return;
    } while (st.loop);
    if (s.dispatch('next').moved) this.start();
  }
  cue(st) {
    const r = this.session.routine;
    this.player.rate(st.rate); this.player.mute(st.mode !== 'music');
    this.player.seek(beatTime(r, st.from * 8 - PREROLL));
  }
  /** One piece of an 8-count: watch it, take it apart move by move, then do it. How much of each is up to the session. */
  async learn(st, live) {
    const s = this.session, how = s.approach(), at = st.from * 8;
    if (!how) return true;
    const { piece } = how;
    this.player.mute(true);
    this.ui.piece(piece);
    const run = async (rate) => {
      this.player.rate(rate);
      const ok = await this.glide(at + piece.from, at + piece.to, live, (b) => this.ui.move(b - at));
      if (ok && live()) await sleep(500);
      return ok;
    };
    // The starting position is on screen while a line is said, so there is time to get into it.
    const ready = () => this.player.seek(Math.max(0, beatTime(s.routine, at + piece.from)));
    if (how.watch) { ready(); await this.speak([...how.intro, LINES.watchBit]); if (!live()) return true; if (!(await run(how.watch))) return false; }
    else if (how.intro.length) { ready(); await this.speak(how.intro); }
    if (!live()) return true;
    if (how.explain) {
      this.player.rate(st.rate);
      for (const [i, x] of piece.steps.entries()) {
        this.ui.move(x.c);
        const [, shown] = await Promise.all([this.speak(x.lines), this.glide(at + x.show[0], at + x.show[1], live)]);
        if (!live()) return true;
        if (!shown) return false;
        if (how.tips[i]) { this.ui.message(how.tips[i]); await this.speak([how.tips[i]]); if (!live()) return true; }
        await sleep(250);
        if (!live()) return true;
      }
    }
    for (const [line, rate] of how.tries) {
      if (line) { ready(); await this.speak([line]); if (!live()) return true; }
      if (!(await run(rate))) return false;
      if (!live()) return true;
    }
    return true;
  }
  /** Play the picture alone between two counts and stop there. Resolves false if the video never starts. */
  glide(a, b, live, onBeat) {
    const r = this.session.routine, from = Math.max(0, beatTime(r, a)), end = beatTime(r, b), began = performance.now();
    this.player.seek(from); this.player.play();
    return new Promise((done) => {
      let landed = false;
      const finish = (v) => { clearInterval(this.timer); this.endPass = null; this.player.pause(); done(v); };
      clearInterval(this.timer);
      this.endPass = () => finish(true);
      this.timer = setInterval(() => {
        if (!live()) return finish(true);
        const t = this.player.time();
        // Seeks are asynchronous: ignore time from before the jump lands.
        if (!landed) { landed = t > from + 0.01 && t < end + 0.5 && t < from + 1.5; if (!landed) { if (performance.now() - began > 9000) finish(false); return; } }
        onBeat?.(beatAt(r, t));
        if (t >= end - 0.02) finish(true);
      }, 20);
    });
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
        if (wait < 0.25 && next < (st.to + 1) * 8) {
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
