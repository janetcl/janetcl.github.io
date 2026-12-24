// Turns body tracking into teaching cues. Pure: a track and a tempo in, words out.
// Sides are given as in a mirror: "right" is the right side of the screen, so a
// dancer facing you is copied the way people copy a teacher.
import { beatTime, period } from './beats.js';

const ARM = {
  up: ['arm up', 'both arms up', 5], wide: ['arm out', 'both arms out', 5], head: ['hand to your head', 'both hands to your head', 4],
  bent: ['elbow out', 'both elbows out', 3], across: ['arm across', 'arms crossed', 3], chest: ['hand to your chest', 'both hands to your chest', 2], down: ['arm down', 'both arms down', 1],
};
const BODY = { fold: ['bend all the way down', 8], turn: ['turn', 8], jump: ['jump', 7], low: ['get low', 5], wide: ['feet wide', 4], tall: ['stand back up', 2], groove: ['groove in place', 0] };
const LEG = { knee: ['lift your # knee', 5], foot: ['pick up your # foot', 3], step: ['step #', 4] };
export const PHRASES = [
  ...Object.values(ARM).flatMap(([one, both]) => [`right ${one}`, `left ${one}`, both]),
  ...Object.values(BODY).map(([t]) => t),
  ...Object.values(LEG).flatMap(([t]) => [t.replace('#', 'right'), t.replace('#', 'left')]),
];
export const ON = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `On ${n},`);
const KNOWN = new Set(PHRASES);

/** Split a cue into recorded pieces, or null if a person wrote it. */
export function pieces(cue) {
  const out = [];
  for (const s of cue.split('.').map((x) => x.trim()).filter(Boolean)) {
    const [on, ...rest] = s.split(/, /);
    if (!ON.includes(`${on},`) || !rest.length || !rest.every((p) => KNOWN.has(p))) return null;
    out.push(`${on},`, ...rest);
  }
  return out.length ? out : null;
}
export const isAutoName = (name) => name.toLowerCase().split(', ').every((p) => KNOWN.has(p));
/** Same words for the mirrored video. */
export const flip = (text) => text.replace(/\b(left|right)\b/gi, (w) => ({ left: 'right', right: 'left', Left: 'Right', Right: 'Left' })[w] || w);

const median = (a) => { const s = a.filter(Number.isFinite).sort((x, y) => x - y); return s.length ? s[s.length >> 1] : NaN; };
const common = (a) => { const n = new Map(); let best = null; for (const x of a) { n.set(x, (n.get(x) || 0) + 1); if (best === null || n.get(x) > n.get(best)) best = x; } return best; };

/** frame: { t, p: [[x, y], ...33] } with x already multiplied by the video's aspect ratio. */
const folded = (m, T) => m.S[1] > m.H[1] - 0.45 * T;
function measure({ t, p }) {
  const mid = (a, b) => [(p[a][0] + p[b][0]) / 2, (p[a][1] + p[b][1]) / 2];
  const S = mid(11, 12), H = mid(23, 24);
  return { t, p, S, H, torso: Math.hypot(S[0] - H[0], S[1] - H[1]), across: p[11][0] - p[12][0] };
}

/** Where a hand is, or '' when it is in between: better silent than wrong. */
function zone(m, T, shoulder, wrist, out) {
  if (folded(m, T)) return '';
  const w = m.p[wrist], s = m.p[shoulder], nose = m.p[0];
  const side = ((w[0] - s[0]) * out) / T, drop = (w[1] - s[1]) / T;
  const near = Math.hypot(w[0] - nose[0], w[1] - nose[1]) < 0.45 * T;
  if (w[1] < nose[1] - (near ? 0.35 : 0.1) * T) return 'up';
  if (near && drop < -0.15) return 'head';
  if (side > 0.55 && drop < 0.5) return 'wide';
  if (drop < 0.8 && ((w[0] - m.S[0]) * out) / T < -0.15) return 'across';
  const e = m.p[wrist - 2];
  if (((e[0] - s[0]) * out) / T > 0.3 && (e[1] - s[1]) / T < 0.35 && drop < 0.6) return 'bent';
  return drop < 0.6 ? (drop > 0 && side < 0.2 ? 'chest' : '') : drop > 0.7 ? 'down' : '';
}

/** Moves for each 8-count the track fully covers; null for the ones it does not. */
export function describe(track, r, count) {
  const all = track.map(measure).filter((m) => m.torso > 0);
  if (!all.length) return Array(count).fill(null);
  const covered = track.coveredTo ?? all[all.length - 1].t;
  const facing = median(all.map((m) => Math.sign(m.across))) >= 0; // toward the camera for most of the clip
  // Landmark numbers are the dancer's own sides; pick the pair on the screen's right.
  const R = facing ? { s: 11, w: 15, k: 25, a: 27 } : { s: 12, w: 16, k: 26, a: 28 };
  const L = facing ? { s: 12, w: 16, k: 26, a: 28 } : { s: 11, w: 15, k: 25, a: 27 };
  const p = period(r);

  const at = (beat) => {
    const t0 = beatTime(r, beat);
    const near = all.filter((m) => m.t >= t0 - 0.1 * p && m.t <= t0 + 0.4 * p);
    if (!near.length) return null;
    const around = all.filter((m) => Math.abs(m.t - t0) < 4 * p);
    const T = median(around.map((m) => m.torso));
    const ankles = (m) => [m.p[27][1], m.p[28][1]];
    const legs = median(around.map((m) => Math.max(...ankles(m)) - m.H[1]));
    return {
      T, x: median(near.map((m) => m.H[0])),
      r: common(near.map((m) => zone(m, T, R.s, R.w, 1))), l: common(near.map((m) => zone(m, T, L.s, L.w, -1))),
      front: median(near.map((m) => (Math.abs(m.across) < 0.25 * T ? NaN : Math.sign(m.across)))),
      low: median(near.map((m) => (Math.max(...ankles(m)) - m.H[1]) / legs)) < 0.8,
      wide: median(near.map((m) => Math.abs(m.p[27][0] - m.p[28][0]) / T)) > 1.15,
      // Both feet and the hips rise and come back down within a moment. Walking away
      // from the camera also lifts the feet in the picture, but they stay up there.
      fold: near.filter((m) => folded(m, T)).length > near.length / 2,
      air: near.some((m) => {
        const feet = (n) => Math.max(...ankles(n)), side = (a, b, of) => Math.max(...around.filter((n) => n.t >= m.t + a && n.t <= m.t + b).map(of), -Infinity);
        const rise = (of) => Math.min(side(-0.45, 0, of), side(0, 0.45, of)) - of(m);
        return rise(feet) > 0.2 * T && rise((n) => n.H[1]) > 0.12 * T;
      }),
      lift: common(near.map((m) => {
        const d = (m.p[L.a][1] - m.p[R.a][1]) / T; // positive: right foot is higher
        if (Math.abs(d) < 0.32) return '';
        const up = d > 0 ? R : L;
        return `${(m.p[up.k][1] - m.H[1]) / T < 0.5 ? 'knee' : 'foot'} ${d > 0 ? 'right' : 'left'}`;
      })),
    };
  };

  return Array.from({ length: count }, (_, i) => {
    if (beatTime(r, i * 8 + 8) > covered + 0.1) return null;
    let prev = at(i * 8 - 1);
    const found = [];
    for (let c = 0; c < 8; c++) {
      const now = at(i * 8 + c);
      if (!now) continue;
      const say = (text, score) => found.push({ c, text, score: score + (c % 4 === 0 ? 0.5 : 0) });
      // Count 1 always states the arms, since each 8-count is taught on its own.
      const nr = !prev || c === 0 || prev.r !== now.r, nl = !prev || c === 0 || prev.l !== now.l;
      // Arms hanging at the start of a phrase is not a move.
      const worth = (z, changed) => z && changed && !(z === 'down' && (!prev || c === 0));
      if (now.r === now.l && (worth(now.r, nr) || worth(now.l, nl))) say(ARM[now.r][1], ARM[now.r][2] + 1);
      else {
        if (worth(now.r, nr)) say(`right ${ARM[now.r][0]}`, ARM[now.r][2]);
        if (worth(now.l, nl)) say(`left ${ARM[now.l][0]}`, ARM[now.l][2]);
      }
      // Someone copying a turned dancer has turned too, so their right is the other way.
      const dx = prev ? ((now.x - prev.x) / now.T) * (now.front === (facing ? -1 : 1) ? -1 : 1) : 0;
      if (now.fold) { if (!prev?.fold) say(...BODY.fold); }
      else if (prev?.fold) say(...BODY.tall);
      else if (prev && Number.isFinite(now.front) && Number.isFinite(prev.front) && now.front !== prev.front) say(...BODY.turn);
      else if (now.air) say(...BODY.jump);
      else if (now.lift && now.lift !== prev?.lift) { const [k, side] = now.lift.split(' '); say(LEG[k][0].replace('#', side), LEG[k][1]); }
      else if (now.low && !prev?.low) say(...BODY.low);
      else if (Math.abs(dx) > 0.35) say(LEG.step[0].replace('#', dx > 0 ? 'right' : 'left'), LEG.step[1]);
      else if (now.wide && !prev?.wide) say(...BODY.wide);
      else if (prev?.low && !now.low) say(...BODY.tall);
      prev = { ...now, r: now.r || prev?.r, l: now.l || prev?.l, front: Number.isFinite(now.front) ? now.front : prev?.front };
    }
    if (!found.length) return { name: 'Groove in place', cue: 'On 1, groove in place.' };
    // More than about seven things in one breath cannot be followed. Keep the biggest.
    const keep = new Set([...found].sort((a, b) => b.score - a.score || a.c - b.c).slice(0, 7));
    const cue = [];
    for (let c = 0; c < 8; c++) { const w = found.filter((f) => f.c === c && keep.has(f)).map((f) => f.text); if (w.length) cue.push(`On ${c + 1}, ${w.join(', ')}.`); }
    const top = [...keep][0].text;
    return { name: top[0].toUpperCase() + top.slice(1), cue: cue.join(' ') };
  });
}
