// Turns body tracking into teaching cues. Pure: a track and a tempo in, words out.
// Sides are given as in a mirror: "right" is the right side of the screen, so a
// dancer facing you is copied the way people copy a teacher.
import { beatTime, period } from './beats.js';

// id: [spoken for one side (# is the side), spoken for both, weight]
const ARM = {
  up: ['# arm up', 'both arms up', 5], head: ['# hand to your head', 'both hands to your head', 4],
  post: ['# hand up by your shoulder', 'both hands up by your shoulders', 4],
  wide: ['# arm out', 'both arms out', 5], front: ['reach your # arm forward', 'reach both arms forward', 4],
  bent: ['# elbow out', 'both elbows out', 3], across: ['# arm across', 'arms crossed', 3],
  hip: ['# hand on your hip', 'both hands on your hips', 3], chest: ['# hand to your chest', 'both hands to your chest', 2],
  down: ['# arm down', 'both arms down', 1],
};
const SWING = ['swing both arms #', 5];
const LEG = {
  turn: ['turn around', 8], fold: ['bend all the way down', 8], jump: ['jump', 7], face: ['turn to face #', 6], front: ['face front', 5],
  knee: ['lift your # knee', 7], kick: ['kick your # leg out', 7], pick: ['pick up your # foot', 4],
  cross: ['cross your # foot over', 6], step: ['step #', 5], out: ['# foot out', 5], close: ['# foot in', 5], fwd: ['# foot forward', 4], back: ['# foot back', 4],
  sink: ['sink into your # leg', 5], low: ['bend your knees', 4], tall: ['stand tall', 2], hips: ['hips #', 3],
};
const sides = (t) => (t.includes('#') ? [t.replace('#', 'right'), t.replace('#', 'left')] : [t]);
const ARMS = new Set([...Object.values(ARM).flatMap(([one, both]) => [...sides(one), both]), ...sides(SWING[0])]);
const FEET = new Set(Object.values(LEG).flatMap(([t]) => sides(t)));
export const GROOVE = 'groove in place';
export const PHRASES = [...ARMS, ...FEET, GROOVE];
export const ON = [1, 2, 3, 4, 5, 6, 7, 8].flatMap((n) => [`On ${n},`, `On ${n} and,`]);
export const AGAIN = 'do that again.', OTHER = 'same thing, other side.';

/** A cue the app wrote, as [{ c: 0-7.5, feet: [], arms: [] }]. Null if a person wrote it. */
export function beatsOf(cue) {
  const out = [];
  for (const s of cue.split('.').map((x) => x.trim()).filter(Boolean)) {
    const [on, ...rest] = s.split(', ');
    if (!ON.includes(`${on},`) || !rest.length) return null;
    const b = { c: Number(on[3]) - 1 + (on.endsWith('and') ? 0.5 : 0), feet: [], arms: [] };
    for (const p of rest) { if (ARMS.has(p)) b.arms.push(p); else if (FEET.has(p) || p === GROOVE) b.feet.push(p); else return null; }
    out.push(b);
  }
  return out.length ? out : null;
}
export const isAutoName = (name) => { const n = name.toLowerCase(); return ARMS.has(n) || FEET.has(n) || n === GROOVE; };
/** Same words for the mirrored video. */
export const flip = (text) => text.replace(/\b(left|right)\b/gi, (w) => ({ left: 'right', right: 'left', Left: 'Right', Right: 'Left' })[w] || w);
// What the coach calls out on the beat. Short, because it has about one beat to land.
const SHORT = {
  up: ['# arm up', 'Arms up'], head: ['# hand to head', 'Hands to head'], post: ['# hand up', 'Hands up'], wide: ['# arm out', 'Arms out'], front: ['Reach #', 'Reach'],
  bent: ['# elbow', 'Elbows'], across: ['# across', 'Cross arms'], hip: ['# hand on hip', 'Hands on hips'], chest: ['# hand in', 'Hands in'], down: ['# arm down', 'Arms down'],
  turn: ['Turn'], fold: ['Fold down'], jump: ['Jump'], face: ['Face #'], front2: ['Face front'], knee: ['# knee'], kick: ['Kick #'], pick: ['# foot up'], cross: ['Cross #'], step: ['Step #'],
  out: ['# foot out'], close: ['# foot in'], fwd: ['# forward'], back: ['# back'], sink: ['Sink #'], low: ['Get low'], tall: ['Stand tall'], hips: ['Hips #'],
};
const CALL = new Map();
const pair = (long, short) => ['right', 'left'].forEach((s) => { const w = short.replace('#', s); CALL.set(long.replace('#', s), `${w[0].toUpperCase()}${w.slice(1)}!`); });
for (const [k, [one, both]] of Object.entries(ARM)) { pair(one, SHORT[k][0]); pair(both, SHORT[k][1]); }
pair(SWING[0], 'Swing #');
for (const [k, [t]] of Object.entries(LEG)) pair(t, SHORT[k === 'front' ? 'front2' : k][0]);
export const callFor = (phrase) => CALL.get(phrase);
export const CALLS = [...new Set(CALL.values())];

export const spot = (c) => `On ${Math.floor(c) + 1}${c % 1 ? ' and' : ''},`;

/** The lines to speak for one part ('feet', 'arms' or 'full'). A repeated half is said as a repeat. */
export function tell(beats, part) {
  const said = beats.map((b) => ({ c: b.c, w: part === 'full' ? [...b.feet, ...b.arms] : b[part] })).filter((b) => b.w.length);
  const half = (from) => said.filter((b) => b.c >= from && b.c < from + 4).map((b) => `${b.c - from}:${[...b.w].sort().join()}`).join('|');
  const a = half(0), b = half(4);
  const other = said.filter((x) => x.c < 4).map((x) => `${x.c}:${x.w.map(flip).sort().join()}`).join('|');
  const tail = said.filter((x) => x.c < 4).length < 2 ? null : a === b ? AGAIN : other === b ? OTHER : null;
  return [...(tail ? said.filter((x) => x.c < 4) : said).flatMap((x) => [spot(x.c), ...x.w]), ...(tail ? [spot(4), tail] : [])];
}

const median = (a) => { const s = a.filter(Number.isFinite).sort((x, y) => x - y); return s.length ? s[s.length >> 1] : NaN; };
const mid = (a, b) => a.map((v, i) => (v + b[i]) / 2);
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const bend = (a, b, c) => { // angle at b in degrees; 180 is straight
  const u = a.map((v, i) => v - b[i]), v = c.map((x, i) => x - b[i]);
  return (Math.acos(Math.max(-1, Math.min(1, u.reduce((s, x, i) => s + x * v[i], 0) / (Math.hypot(...u) * Math.hypot(...v) || 1)))) * 180) / Math.PI;
};

/**
 * frame: { t, p, w }. p: 33 [x, y] in the picture, x scaled by the aspect ratio.
 * w: 33 [x, y, z] around the hips, in metres; tells a raised foot from one that is nearer.
 */
function measure({ t, p, w = p.map(([x, y]) => [x, y, 0]) }) {
  const S = mid(p[11], p[12]), H = mid(p[23], p[24]);
  return { t, p, w, S, H, torso: dist(S, H), T3: Math.hypot(...mid(w[11], w[12]).map((v, i) => v - (w[23][i] + w[24][i]) / 2)), across: p[11][0] - p[12][0] };
}

/** Where a hand is, or '' when it is in between: better silent than wrong. */
function hand(m, T, side, out) {
  const { p, w } = m, s = p[side.s], e = p[side.s + 2], h = p[side.w], nose = p[0];
  const reach = ((h[0] - s[0]) * out) / T, drop = (h[1] - s[1]) / T, elbow = ((e[0] - s[0]) * out) / T;
  const near = dist(h, nose) < 0.5 * T;
  if (h[1] < nose[1] - (near ? 0.35 : 0.2) * T) return elbow > 0.3 && (e[1] - s[1]) / T > -0.1 ? 'post' : 'up';
  if (near && drop < -0.15) return 'head';
  if (drop < -0.1 && elbow > 0.25 && Math.abs(reach) < 0.9 && (e[1] - s[1]) / T > -0.2) return 'post';
  if (reach > 0.6 && drop < 0.6) return 'wide';
  if (dist(h, p[side.h]) < 0.4 * T && elbow > 0.3 && bend(s, e, h) < 140) return 'hip';
  const ws = w[side.s], wh = w[side.w], other = w[side.o];
  if (drop < 0.8 && ((h[0] - m.S[0]) * out) / T < -0.15) return 'across';
  // Forward is square to the shoulders, on the chest side.
  const ax = [ws[0] - other[0], ws[2] - other[2]], n = Math.hypot(...ax) || 1;
  const d = [wh[0] - ws[0], wh[2] - ws[2]], fwd = Math.abs((d[0] * ax[1] - d[1] * ax[0]) / n) / m.T3;
  if (drop < 0.55 && fwd > 0.7 && bend(w[side.s], w[side.s + 2], wh) > 135) return 'front';
  if (elbow > 0.3 && (e[1] - s[1]) / T < 0.35 && drop < 0.6) return 'bent';
  return drop < 0.6 ? (drop > 0 && reach < 0.2 ? 'chest' : '') : drop > 0.7 ? 'down' : '';
}

/** Moves for each 8-count the track fully covers; null for the ones it does not. */
export function describe(track, r, count) {
  const all = track.map(measure).filter((m) => m.torso > 0);
  if (!all.length) return Array(count).fill(null);
  const covered = track.coveredTo ?? all[all.length - 1].t;
  const facing = median(all.map((m) => Math.sign(m.across))) >= 0; // toward the camera for most of the clip
  // Landmark numbers are the dancer's own sides; pick the pair on the screen's right.
  const A = { s: 11, o: 12, w: 15, h: 23, k: 25, a: 27 }, B = { s: 12, o: 11, w: 16, h: 24, k: 26, a: 28 };
  const R = facing ? A : B, L = facing ? B : A;
  const p = period(r);

  const look = (beat) => {
    const t0 = beatTime(r, beat);
    const near = all.filter((m) => m.t >= t0 - 0.12 * p && m.t <= t0 + 0.3 * p);
    if (!near.length) return null;
    const around = all.filter((m) => Math.abs(m.t - t0) < 4 * p);
    const T = median(around.map((m) => m.torso));
    // The most typical frame in the window, so one bad frame cannot invent a move.
    const m = near.reduce((best, a) => { const d = near.reduce((s, b) => s + [15, 16, 27, 28].reduce((q, i) => q + dist(a.p[i], b.p[i]), 0), 0); return !best || d < best.d ? { d, a } : best; }, null).a;
    const { p: q, w } = m, out = Math.sign(m.across) === (facing ? 1 : -1) || !m.across ? 1 : -1; // -1 while turned away
    const fold = m.S[1] > m.H[1] - 0.45 * T;
    const arm = fold ? ['', ''] : [hand(m, T, R, out), hand(m, T, L, -out)];
    const hands = [q[R.w], q[L.w]], swing = hands.map((h) => (h[0] - m.S[0]) / T);
    const both = !fold && Math.min(...hands.map((h) => m.H[1] - h[1])) > 0.25 * T && Math.sign(swing[0]) === Math.sign(swing[1]) && Math.min(...swing.map(Math.abs)) > 0.55 && hands.every((h) => h[1] > q[0][1] - 0.2 * T);
    const higher = (w[L.a][1] - w[R.a][1]) / m.T3; // positive: right foot is off the floor
    const up = Math.abs(higher) > 0.3 ? (higher > 0 ? 'right' : 'left') : '';
    const U = up === 'right' ? R : L;
    const leg = !up ? '' : bend(w[U.h], w[U.k], w[U.a]) > 145 ? 'kick' : (w[U.k][1] - w[U.h][1]) / m.T3 < 0.42 ? 'knee' : 'pick';
    const gap = (q[R.a][0] - q[L.a][0]) / T, bends = [bend(w[R.h], w[R.k], w[R.a]), bend(w[L.h], w[L.k], w[L.a])];
    const wide = Math.abs(gap) > 0.9, shift = (m.H[0] - (q[R.a][0] + q[L.a][0]) / 2) / T;
    const feet = (n) => Math.max(n.p[27][1], n.p[28][1]);
    // Both feet and the hips rise and come back down within a moment. Walking away
    // from the camera also lifts the feet in the picture, but they stay up there.
    const air = near.some((n) => { const rise = (of) => Math.min(Math.max(...around.filter((x) => x.t >= n.t - 0.45 && x.t <= n.t).map(of)), Math.max(...around.filter((x) => x.t >= n.t && x.t <= n.t + 0.45).map(of))) - of(n); return rise(feet) > 0.28 * T && rise((x) => x.H[1]) > 0.16 * T; });
    const flat = Math.abs(m.across) < 0.3 * T, nose = (q[0][0] - m.S[0]) / T;
    return {
      T, m, out, arm, fold, air, up, leg, gap, hands,
      swing: both ? (swing[0] > 0 ? 'right' : 'left') : '',
      R: q[R.a], L: q[L.a], x: m.H[0],
      sink: !up && wide && Math.abs(bends[0] - bends[1]) > 18 && Math.min(...bends) < 150 && Math.sign(shift) === (bends[0] < bends[1] ? 1 : -1) * Math.sign(gap || 1) ? (bends[0] < bends[1] ? 'right' : 'left') : '',
      low: Math.max(...bends) < 142 || (feet(m) - m.H[1]) / median(around.map((n) => feet(n) - n.H[1])) < 0.84, straight: Math.min(...bends) > 155,
      hips: !up && !wide && Math.abs(m.H[0] - (m.S[0] + (q[R.a][0] + q[L.a][0]) / 2) / 2) > 0.17 * T ? (m.H[0] > (m.S[0] + (q[R.a][0] + q[L.a][0]) / 2) / 2 ? 'right' : 'left') : '',
      face: flat ? (Math.abs(nose) > 0.12 ? (nose > 0 ? 'right' : 'left') : '') : out < 0 ? 'back' : 'front',
    };
  };

  return Array.from({ length: count }, (_, i) => {
    if (beatTime(r, i * 8 + 8) > covered + 0.1) return null;
    const found = [];
    let prev = look(i * 8 - 0.5), face = prev?.face || 'front', hold = ['', ''], at = [null, null], last = '', strayed = false, stance = '';
    for (let h = 0; h < 16; h++) {
      const c = h / 2, now = look(i * 8 + c);
      if (!now) continue;
      const add = (part, text, weight, side) => found.push({ c, part, text: side ? text.replace('#', side) : text, score: weight - (c % 1 ? 1.5 : 0) + (c % 4 === 0 ? 0.5 : 0) });
      // Body and feet. The biggest thing first, then a weight change that comes with it.
      const say = (k, side) => add('feet', LEG[k][0], LEG[k][1], side);
      const had = found.length;
      if (now.fold !== Boolean(prev?.fold)) say(now.fold ? 'fold' : 'tall');
      else if (now.face && now.face !== face) {
        if (now.face === 'back' || (face === 'back' && now.face === 'front')) say('turn');
        else if (now.face === 'front') say('front'); else say('face', now.face);
      }
      if (now.face) face = now.face;
      if (now.air) { if (found.length === had) say('jump'); }
      else if (now.up) { if (now.up !== prev?.up || (now.leg !== prev.leg && now.leg !== 'pick')) say(now.leg, now.up); }
      else if (prev && !now.fold) {
        const move = { right: (now.R[0] - prev.R[0]) / now.T, left: (now.L[0] - prev.L[0]) / now.T }, deep = { right: (now.R[1] - prev.R[1]) / now.T, left: (now.L[1] - prev.L[1]) / now.T };
        const big = Math.abs(move.right) > Math.abs(move.left) ? 'right' : 'left', small = big === 'right' ? 'left' : 'right';
        const grew = Math.abs(now.gap) - Math.abs(prev.gap), near = Math.abs(now.gap) < 0.55;
        if (Math.sign(now.gap) !== Math.sign(prev.gap) && Math.abs(now.gap) > 0.25 && now.out === prev.out && Math.abs(move[big]) > 0.35) say('cross', big);
        else if (Math.min(Math.abs(move.right), Math.abs(move.left)) > 0.3 && Math.sign(move.right) === Math.sign(move.left)) say('step', move.right * now.out > 0 ? 'right' : 'left');
        else if (Math.abs(move[big]) > 0.35 && !prev.up) say(grew > 0.2 ? 'out' : near ? 'close' : 'step', grew > 0.2 || near ? big : move[big] * now.out > 0 ? 'right' : 'left');
        else if (!prev.up && Math.abs(deep[big]) < 9) { const d = Math.abs(deep.right) > Math.abs(deep.left) ? 'right' : 'left', o = d === 'right' ? 'left' : 'right'; if (Math.abs(deep[d]) > 0.28 && Math.abs(deep[o]) < 0.12) say(deep[d] > 0 ? 'fwd' : 'back', d); }
      }
      const pose = now.sink ? `sink ${now.sink}` : now.low ? 'low' : now.hips ? `hips ${now.hips}` : now.straight ? 'tall' : '';
      if (pose && pose !== stance && !now.up && !now.fold && !now.air) {
        const [k, side] = pose.split(' ');
        // Standing up is only worth saying after being down.
        if (k !== 'tall' || /sink|low/.test(stance)) { if (found.length === had || k === 'sink' || k === 'low') say(k, side); }
        stance = pose;
      }
      // Arms, at the same time as whatever the feet just did.
      // The same position again counts only if the hands went somewhere in between.
      const arms = (text, weight, side) => { const t = side ? text.replace('#', side) : text; if (t !== last || strayed) add('arms', t, weight); last = t; strayed = false; };
      if (at.some((a, k) => a && dist(a, now.hands[k]) > 0.9 * now.T)) strayed = true;
      if (now.swing) {
        arms(SWING[0], SWING[1], now.swing);
        hold = ['~', '~']; at = now.hands;
      } else {
        const fresh = now.arm.map((z, k) => z && z !== hold[k] && (!at[k] || h === 0 || dist(now.hands[k], at[k]) > 0.3 * now.T) && !(z === 'down' && !hold[k]));
        if (now.arm[0] === now.arm[1] && (fresh[0] || fresh[1])) { arms(ARM[now.arm[0]][1], ARM[now.arm[0]][2] + 1); hold = [...now.arm]; at = now.hands; }
        else ['right', 'left'].forEach((side, k) => { if (fresh[k]) arms(ARM[now.arm[k]][0], ARM[now.arm[k]][2], side); });
        now.arm.forEach((z, k) => { if (fresh[k] || (z && !hold[k])) { hold = hold.map((v, j) => (j === k ? z : v)); at = at.map((v, j) => (j === k ? now.hands[k] : v)); } });
      }
      prev = now;
    }
    if (!found.length) return { name: 'Groove in place', cue: `On 1, ${GROOVE}.` };
    // Feet and arms are taught apart, so each gets its own share of what fits in one breath.
    const keep = new Set(['feet', 'arms'].flatMap((part) => found.filter((f) => f.part === part).sort((a, b) => b.score - a.score || a.c - b.c).slice(0, 7)));
    const cue = [];
    for (let c = 0; c < 8; c += 0.5) { const w = [...new Set(found.filter((f) => f.c === c && keep.has(f)).map((f) => f.text))]; if (w.length) cue.push(`${spot(c)} ${w.join(', ')}.`); }
    const top = [...keep].sort((a, b) => b.score - a.score)[0].text;
    return { name: top[0].toUpperCase() + top.slice(1), cue: cue.join(' ') };
  });
}
