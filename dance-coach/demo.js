// Demo routine. Poses are given per count and seen as in a mirror: the coach's
// "right" is the right side of the screen. Units: 1 = torso length.
import { parseOutline } from './routine.js';

const outline = `# Verse
Step touch: Step right, touch. Step left, touch. Arms swing low, away from the step.
Reach and pull: Right hand reaches up on one, pull it down on two. Left hand on three, down on four. Then repeat.
Side lunge: Lunge right with both arms out wide on one, back to centre on three. Then lunge left on five, centre on seven.
Hands up, hands down: Both hands up on one, hold two. Down on three, hold four. Up, down, up, down to finish.

# Chorus
Punch it out: Right arm punches across on one, left on two. Double time feeling: right, left, all the way to eight.
Big wave: Arms float from the left side, over the top, to the right for four. Then bring them back for four.
Bounce and point: Bounce low for two, then point high right on three and four. Bounce again, point high left on seven.
Finish: Step wide right, step wide left, arms cross on five, open on six, and hit the final pose on seven.`;

export const DEMO = { source: { type: 'demo' }, title: 'Demo routine', bpm: 104, firstBeat: 60 / 104 * 8, ...parseOutline(outline) };

// Arm = [upper angle, forearm angle] in degrees: 0 down, 90 out to that side, 180 up.
// Pose: r arm, l arm, hip x, right foot x, left foot x, crouch
const IDLE = [[18, 40], [18, 40], 0, 0.32, -0.32, 0.06];
const pose = (r, l, hip = 0, rf = 0.32, lf = -0.32, low = 0.06) => [r, l, hip, rf, lf, low];
const UP = [165, 178], DOWN = [15, 10], OUT = [90, 90], IN = [40, 130];
const MOVES = [
  [pose([25, 20], [60, 40], 0.3, 0.7, -0.2), pose([25, 20], [40, 30], 0.42, 0.62, 0.3, 0.14), pose([60, 40], [25, 20], -0.3, 0.2, -0.7), pose([40, 30], [25, 20], -0.42, -0.3, -0.62, 0.14)],
  [pose(UP, DOWN, 0.12), pose(IN, DOWN, 0, 0.32, -0.32, 0.16), pose(DOWN, UP, -0.12), pose(DOWN, IN, 0, 0.32, -0.32, 0.16)],
  [pose(OUT, OUT, 0.35, 0.95, -0.4, 0.26), pose(OUT, OUT, 0.4, 0.95, -0.4, 0.32), IDLE, IDLE, pose(OUT, OUT, -0.35, 0.4, -0.95, 0.26), pose(OUT, OUT, -0.4, 0.4, -0.95, 0.32), IDLE, IDLE],
  [pose(UP, UP, 0), pose(UP, UP, 0), pose(DOWN, DOWN, 0, 0.32, -0.32, 0.22), pose(DOWN, DOWN, 0, 0.32, -0.32, 0.22), pose(UP, UP), pose(DOWN, DOWN, 0, 0.32, -0.32, 0.22), pose(UP, UP), pose(DOWN, DOWN, 0, 0.32, -0.32, 0.22)],
  [pose([80, -90], IN, -0.1, 0.42, -0.42, 0.16), pose(IN, [80, -90], 0.1, 0.42, -0.42, 0.16)],
  [pose([-60, -70], [95, 95], -0.25, 0.42, -0.42, 0.1), pose([-150, -160], [140, 140], -0.1, 0.42, -0.42), pose([140, 140], [-150, -160], 0.1, 0.42, -0.42), pose([95, 95], [-60, -70], 0.25, 0.42, -0.42, 0.1), pose([95, 95], [-60, -70], 0.25, 0.42, -0.42, 0.1), pose([140, 140], [-150, -160], 0.1, 0.42, -0.42), pose([-150, -160], [140, 140], -0.1, 0.42, -0.42), pose([-60, -70], [95, 95], -0.25, 0.42, -0.42, 0.1)],
  [pose(IN, IN, 0, 0.42, -0.42, 0.3), pose(IN, IN, 0, 0.42, -0.42, 0.18), pose([140, 142], [30, 100], 0.22, 0.6, -0.35), pose([140, 142], [30, 100], 0.22, 0.6, -0.35), pose(IN, IN, 0, 0.42, -0.42, 0.3), pose(IN, IN, 0, 0.42, -0.42, 0.18), pose([30, 100], [140, 142], -0.22, 0.35, -0.6), pose([30, 100], [140, 142], -0.22, 0.35, -0.6)],
  [pose(DOWN, DOWN, 0.2, 0.85, -0.3, 0.1), pose(DOWN, DOWN, 0.2, 0.85, -0.3, 0.1), pose(DOWN, DOWN, 0, 0.75, -0.75, 0.2), pose(DOWN, DOWN, 0, 0.75, -0.75, 0.2), pose([25, -95], [25, -95], 0, 0.75, -0.75, 0.22), pose(OUT, OUT, 0, 0.75, -0.75, 0.2), pose([140, 142], [40, 130], 0.3, 0.95, -0.4, 0.24), pose([140, 142], [40, 130], 0.3, 0.95, -0.4, 0.24)],
];

const at = (b) => { if (b < 0 || b >= MOVES.length * 8) return IDLE; const m = MOVES[Math.floor(b / 8)]; return m[(b % 8) % m.length]; };
const mix = (a, b, k) => (Array.isArray(a) ? a.map((x, i) => mix(x, b[i], k)) : a + (b - a) * k);

export function poseAt(t) {
  const beat = ((t - DEMO.firstBeat) * DEMO.bpm) / 60, b = Math.floor(beat), f = beat - b;
  // Hold the shape on the count, travel late, land exactly on the next one.
  const k = f < 0.45 ? 0 : (f - 0.45) / 0.55, e = k * k * (3 - 2 * k);
  const p = mix(at(b), at(b + 1), e);
  p[5] += 0.05 * Math.sin(Math.PI * f); // small groove between counts
  return p;
}
