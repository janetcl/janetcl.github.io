// Demo routine. Poses are given per count and seen as in a mirror: the coach's
// "right" is the right side of the screen. Units: 1 = torso length.
import { parseOutline } from './routine.js';

// Written the way moves.js writes cues: ";" runs on into the next move, "." is a stop.
const outline = `# Verse
Step touch: On 1, step right; on 2, left foot in. On 3, step left; on 4, right foot in. On 5, step right; on 6, left foot in. On 7, step left; on 8, right foot in.
Reach and pull: On 1, right arm up; on 2, bend your knees, right hand up by your shoulder. On 3, left arm up; on 4, bend your knees, left hand up by your shoulder. On 5, right arm up; on 6, bend your knees, right hand up by your shoulder. On 7, left arm up; on 8, bend your knees, left hand up by your shoulder.
Side lunge: On 1, sink into your right leg, both arms out. On 3, stand tall, both arms down. On 5, sink into your left leg, both arms out. On 7, stand tall, both arms down.
Hands up, hands down: On 1, both arms up. On 3, bend your knees, both arms down. On 5, stand tall, both arms up; on 6, bend your knees, both arms down; on 7, stand tall, both arms up; on 8, bend your knees, both arms down.

# Chorus
Punch it out: On 1, right arm across; on 2, left arm across; on 3, right arm across; on 4, left arm across. On 5, right arm across; on 6, left arm across; on 7, right arm across; on 8, left arm across.
Big wave: On 1, swing both arms left; on 2, both arms up; on 4, swing both arms right. On 6, both arms up; on 8, swing both arms left.
Bounce and point: On 1, bend your knees, both hands up by your shoulders. On 3, right foot out, right arm up. On 5, bend your knees, both hands up by your shoulders. On 7, left foot out, left arm up.
Finish: On 1, right foot out. On 3, left foot out. On 5, arms crossed; on 6, both arms out; on 7, sink into your right leg, right arm up.`;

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
