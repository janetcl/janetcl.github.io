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
const SPOTS = [1, 2, 3, 4, 5, 6, 7, 8].flatMap((n) => [`${n},`, `${n} and,`]);
export const ON = SPOTS.map((s) => `On ${s}`);
/** Joins two moves: one that runs on from the last, and one that starts fresh. */
export const INTO = SPOTS.flatMap((s) => [`straight into ${s}`, `into ${s}`]), THEN = SPOTS.map((s) => `Then on ${s}`);
export const TOGETHER = 'at the same time,';
export const AGAIN = 'do that again.', OTHER = 'same thing, other side.';

/**
 * A cue the app wrote, as [{ c: 0-7.5, flow, feet: [], arms: [] }]. Null if a person wrote it.
 * "On 1, a; on 2, b. On 4, c." means 1 runs on into 2, then there is a stop before 4.
 */
export function beatsOf(cue) {
  const out = [];
  let flow = false;
  for (const [, text, end] of cue.matchAll(/([^.;]+)([.;]|$)/g)) {
    if (!text.trim()) continue;
    const [on, ...rest] = text.trim().replace(/^on /, 'On ').split(', ');
    if (!ON.includes(`${on},`) || !rest.length) return null;
    const b = { c: Number(on[3]) - 1 + (on.endsWith('and') ? 0.5 : 0), flow: flow && out.length > 0, feet: [], arms: [] };
    for (const p of rest) { if (ARMS.has(p)) b.arms.push(p); else if (FEET.has(p) || p === GROOVE) b.feet.push(p); else return null; }
    out.push(b); flow = end === ';';
  }
  return out.length ? out : null;
}
export const isAutoName = (name) => { const n = name.toLowerCase(); return ARMS.has(n) || FEET.has(n) || n === GROOVE; };
/** Same words for the mirrored video. */
export const flip = (text) => text.replace(/\b(left|right)\b/gi, (w) => ({ left: 'right', right: 'left', Left: 'Right', Right: 'Left' })[w] || w);
const spotAt = (c) => `${Math.floor(c) + 1}${c % 1 ? ' and' : ''},`;
export const spot = (c) => `On ${spotAt(c)}`;

const words = (b) => b.feet.length + b.arms.length;
const LEAD = 0.75, TAIL = 0.6; // counts shown before the first move and after the last

/**
 * One 8-count as the pieces it is taught in, in order. Moves that run into each
 * other stay in one piece, because learning them apart teaches a stop that is not
 * there. Short separate moves share a piece while they are still easy to hold in mind.
 * Each: { from, to, steps: [{ c, feet, arms, show: [from, to], lines }], flow, repeat, whole }, in counts.
 */
export function pieces(beats, part = 'full') {
  const all = [];
  let joined = true; // a flow survives a filtered-out beat only if every link did
  for (const b of beats) {
    joined &&= b.flow || !all.length;
    const k = { ...b, feet: part === 'arms' ? [] : b.feet, arms: part === 'feet' ? [] : b.arms };
    if (words(k)) { all.push({ ...k, flow: joined && all.length > 0 }); joined = true; }
  }
  if (!all.length) return [];
  const half = (from, change = (x) => x) => all.filter((b) => b.c >= from && b.c < from + 4).map((b) => `${b.c - from}:${[...b.feet, ...b.arms].map(change).sort().join()}`).join('|');
  const first = all.filter((b) => b.c < 4), again = first.length < 2 ? null : half(0) === half(4) ? AGAIN : half(0, flip) === half(4) ? OTHER : null;

  const runs = [];
  for (const b of again ? first : all) { if (b.flow) runs.at(-1).push(b); else runs.push([b]); }
  // Too long to take in at once: split at the widest gap, else on a strong count near the middle.
  const split = (run) => {
    if (run.length <= 3 && run.reduce((n, b) => n + words(b), 0) <= 6) return [run];
    if (run.length < 2) return [run];
    const cost = (i) => -4 * (run[i].c - run[i - 1].c) + (run[i].c % 4 ? 1 : 0) + (run[i].c % 1 ? 2 : 0) + Math.abs(i - run.length / 2);
    const at = run.map((_, i) => i).slice(1).reduce((a, i) => (cost(i) < cost(a) ? i : a), 1);
    return [...split(run.slice(0, at)), ...split(run.slice(at))];
  };
  const units = [];
  for (const run of runs.flatMap(split)) {
    const last = units.at(-1), both = last && [...last, ...run];
    if (both && !run[0].flow && both.length <= 3 && both.reduce((n, b) => n + words(b), 0) <= 5 && last[0].c < 4 === run[0].c < 4) last.push(...run); else units.push([...run]);
  }
  const out = units.map((u) => ({
    // A piece cut out of a longer flow starts early, so the join gets practised too.
    from: u[0].c - (u[0].flow ? 1 : LEAD), to: u[0].feet[0] === GROOVE ? 8 : Math.min(8, u.at(-1).c + TAIL), flow: u.length > 1 && u.slice(1).every((b) => b.flow),
    steps: u.map((b, i) => ({
      c: b.c, feet: b.feet, arms: b.arms, show: [Math.max(b.c - LEAD, i ? u[i - 1].c : -LEAD), b.c + 0.15],
      lines: [!b.flow ? (i ? `Then on ${spotAt(b.c)}` : spot(b.c)) : `${i > 1 && u[i - 1].flow ? 'into' : 'straight into'} ${spotAt(b.c)}`, ...b.feet, ...(b.feet.length && b.arms.length ? [TOGETHER] : []), ...b.arms],
    })),
  }));
  if (again) out.push({ from: 4 - LEAD, to: 8, flow: false, repeat: true, steps: [{ c: 4, feet: [], arms: [], show: [4 - LEAD, 8], lines: [spot(4), again] }] });
  if (out.length > 1) out.push({ from: -LEAD, to: 8, flow: false, whole: true, steps: [] });
  return out;
}

// How to do a move, not what it is. One short thing, and only for moves people get stuck on.
const other = { right: 'left', left: 'right' };
const HOW = [
  [/^(?:lift|kick|pick up) your (right|left)/, (side) => `Get your weight onto your ${other[side]} foot first.`],
  [/^cross your (right|left)/, (side) => `Keep your weight on your ${other[side]} foot as you cross.`],
  [/^turn around/, () => 'Look where you are going, and let your body follow.'],
  [/^jump/, () => 'Bend your knees before it, and land softly.'],
  [/^sink into/, () => 'Send your hips over that foot.'],
  [/^bend all the way down/, () => 'Keep your knees soft on the way down.'],
  [/^swing both arms/, () => 'Let your shoulders go with them.'],
];
export const tipFor = (phrase) => { for (const [re, say] of HOW) { const m = phrase.match(re); if (m) return say(m[1]); } return null; };
export const TIPS = [...new Set(PHRASES.map(tipFor).filter(Boolean))];

/** The kind of move, whichever side it is on: what someone who struggles with it struggles with. */
export const kindOf = (phrase) => phrase.replace(/\b(right|left)\b/g, '#');
const COST = [[/^turn around/, 2], [/^(cross|kick|jump|bend all)/, 1.5], [/^(lift|turn to face|sink)/, 1], [/^(stand|hips|groove|face)/, 0.25], [/arms? down$/, 0.25]];
/** How much a piece asks of a beginner. `trouble` is what this dancer has asked to repeat, by kind. */
export function difficulty(piece, trouble = {}) {
  let d = 0;
  piece.steps.forEach((x, i) => {
    const moves = [...x.feet, ...x.arms];
    for (const m of moves) d += (COST.find(([re]) => re.test(m))?.[1] ?? 0.5) + (trouble[kindOf(m)] || 0);
    if (x.feet.length && x.arms.length) d += 0.5; // two things at once
    const side = (list) => list.map((m) => m.match(/\b(right|left)\b/)?.[1]).find(Boolean), f = side(x.feet), a = side(x.arms);
    if (f && a && f !== a) d += 0.5; // opposite sides
    if (i && x.c - piece.steps[i - 1].c <= 0.5) d += 1; // no time between them
  });
  return d;
}
/** The same moves with the same spacing, wherever they fall in the 8-count. */
export const pieceKey = (piece, change = (x) => x) => piece.steps.map((x) => `${x.c - piece.steps[0].c}:${[...x.feet, ...x.arms].map(change).sort().join()}`).join('|');

const median = (a) => { const s = a.filter(Number.isFinite).sort((x, y) => x - y); return s.length ? s[s.length >> 1] : NaN; };
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
const SETTLED = 0.45; // below this share of the moves' own speed, the body has stopped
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

  // How fast the whole body travels, in torso lengths a second.
  const speed = all.map((m, i) => {
    const a = all[Math.max(0, i - 1)], b = all[Math.min(all.length - 1, i + 1)], dt = b.t - a.t;
    return { t: m.t, v: dt > 0 ? [15, 16, 27, 28, 0, 23].reduce((s, k) => s + dist(a.p[k], b.p[k]), 0) / dt / m.torso : 0 };
  });
  /**
   * Does the move on count a run into the one on count b, or does the body settle first?
   * Compares the stillest moment between them with how fast the two moves themselves are.
   */
  const settle = (i, a, b) => {
    const at = (c) => beatTime(r, i * 8 + c), of = (x, y) => speed.filter((s) => s.t >= x && s.t <= y).map((s) => s.v);
    const top = (c) => Math.max(0, ...of(at(c) - 0.6 * p, at(c) + 0.3 * p));
    const v = of(at(a), at(b) - 0.1 * p);
    const still = Math.min(...v.map((_, k) => mean(v.slice(k, k + 3))).slice(0, Math.max(1, v.length - 2)));
    return Number.isFinite(still) ? still / (Math.min(top(a), top(b)) || 1) : 1;
  };
  const RAISED = /^(lift your|kick your|pick up your|jump|turn around)/;
  const runsOn = (i, a, b) => {
    const gap = b.c - a.c;
    if (gap <= 0.5) return true; // half a count leaves no time to stop
    if (gap > 2) return false;
    if (gap <= 1 && a.w.some((w) => RAISED.test(w))) return true; // a foot in the air has to come down
    return settle(i, a.c, b.c) > (gap > 1 ? SETTLED + 0.1 : SETTLED);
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
    // Feet and arms each get their share, and no single count asks for more than three things.
    const best = (a, b) => b.score - a.score || a.c - b.c;
    const keep = new Set(['feet', 'arms'].flatMap((part) => found.filter((f) => f.part === part).sort(best).slice(0, 6)));
    const kept = [];
    for (let c = 0; c < 8; c += 0.5) {
      const here = [...keep].filter((f) => f.c === c).sort(best), lead = ['feet', 'arms'].map((part) => here.find((f) => f.part === part)).filter(Boolean);
      const three = new Set([...lead, ...here.filter((f) => !lead.includes(f))].slice(0, 3));
      const w = [...new Set(found.filter((f) => three.has(f)).map((f) => f.text))];
      if (w.length) kept.push({ c, w });
    }
    const cue = kept.map((b, k) => `${k && runsOn(i, kept[k - 1], b) ? '; on' : `${k ? '. ' : ''}On`} ${spotAt(b.c)} ${b.w.join(', ')}`);
    const top = [...keep].sort((a, b) => b.score - a.score)[0].text;
    return { name: top[0].toUpperCase() + top.slice(1), cue: `${cue.join('')}.` };
  });
}
