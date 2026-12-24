// Beat-grid maths. A routine's timing is two numbers: bpm and firstBeat
// (the video time, in seconds, of count 1 of the first 8-count).

export const period = (r) => 60 / r.bpm;
export const beatTime = (r, beat) => r.firstBeat + beat * period(r);
export const beatAt = (r, t) => (t - r.firstBeat) / period(r);
export const rangeOf = (r, from, to) => [beatTime(r, from * 8), beatTime(r, (to + 1) * 8)];

/**
 * Fit bpm + firstBeat from taps (video times, first tap on a count 1).
 * Missed beats are fine, and so are several bursts of taps: each burst is
 * indexed with the fit so far, so a second burst late in the song removes the
 * drift a short burst leaves behind. A burst too far from the last one could be
 * a whole beat out without looking wrong, so it is left out and `tooFar` is set.
 */
export function fitTaps(taps) {
  const t = [...taps].sort((a, b) => a - b);
  if (t.length < 4) return null;
  const gaps = t.slice(1).map((x, i) => x - t[i]).sort((a, b) => a - b);
  let p = gaps[Math.floor(gaps.length / 2)];
  if (!(p > 0.2 && p < 2)) return null;
  let origin = t[0];
  const pts = [[0, t[0]]];
  let tooFar = false;
  for (let i = 1; i < t.length; i++) {
    const prev = pts[pts.length - 1];
    const sinceLast = Math.round((t[i] - prev[1]) / p);
    // Inside a burst count from the last tap; after a break trust the fitted grid.
    if (sinceLast > 4 && 3 * slopeError(pts, origin, p) * (t[i] - prev[1]) / p > 0.4 * p) { tooFar = true; break; }
    const n = sinceLast <= 4 ? prev[0] + sinceLast : Math.round((t[i] - origin) / p);
    if (n <= prev[0]) continue; // double tap
    pts.push([n, t[i]]);
    if (pts.length >= 4) [origin, p] = line(pts);
  }
  if (pts.length < 4) return null;
  [origin, p] = line(pts);
  const se = slopeError(pts, origin, p);
  let bpm = 60 / p;
  // Most recorded pop sits on a whole-number tempo. Snap only when the taps
  // cannot tell the difference, then re-centre the origin.
  const whole = Math.round(bpm);
  const snapped = Math.abs(60 / whole - p) <= Math.max(2 * se, 1e-4);
  if (snapped) {
    bpm = whole;
    origin = pts.reduce((s, q) => s + q[1] - (q[0] * 60) / whole, 0) / pts.length;
  }
  return { bpm: Math.round(bpm * 100) / 100, firstBeat: Math.round(origin * 1000) / 1000, snapped, tooFar, taps: pts.length };
}

function slopeError(pts, origin, p) {
  if (pts.length < 4) return Infinity;
  const mean = pts.reduce((s, q) => s + q[0], 0) / pts.length;
  const sxx = pts.reduce((s, q) => s + (q[0] - mean) ** 2, 0);
  const sse = pts.reduce((s, q) => s + (q[1] - origin - q[0] * p) ** 2, 0);
  return Math.sqrt(sse / (pts.length - 2) / sxx);
}

function line(pts) {
  const n = pts.length;
  const mx = pts.reduce((s, q) => s + q[0], 0) / n;
  const my = pts.reduce((s, q) => s + q[1], 0) / n;
  const b = pts.reduce((s, q) => s + (q[0] - mx) * (q[1] - my), 0) / pts.reduce((s, q) => s + (q[0] - mx) ** 2, 0);
  return [my - b * mx, b];
}

/**
 * Smooth estimate of media time. Players report time in coarse, irregular
 * steps; counting on the raw value is audibly uneven.
 */
export class MediaClock {
  reset() { this.wall = null; this.raw = null; }
  constructor() { this.reset(); }
  sample(media, wall, rate) {
    if (this.wall === null) {
      this.media = media; this.wall = wall; this.raw = media; this.changed = wall;
      return media;
    }
    const stalled = wall - this.changed > 0.5; // buffering or an ad: hold still
    let est = this.media + (stalled ? 0 : (wall - this.wall) * rate);
    if (media !== this.raw) {
      const err = media - est;
      est = Math.abs(err) > 0.15 ? media : est + err * 0.15;
      this.raw = media; this.changed = wall;
    }
    this.media = est; this.wall = wall;
    return est;
  }
}
