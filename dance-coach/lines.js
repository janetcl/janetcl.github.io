// Everything the coach says that is not specific to one routine. These are
// recorded ahead of time (scripts/render_voice.py); change a line, then re-run it.
import { PHRASES, ON, AGAIN, OTHER, CALLS, beatsOf, tell, isAutoName } from './moves.js';

export const SPEEDS = { 0.25: 'Quarter speed', 0.5: 'Half speed', 0.75: 'Three quarter speed', 1: 'Full speed' };
export const pace = (rate, mode) => `${SPEEDS[rate]}, ${mode === 'counts' ? 'counts only' : 'with music'}.`;
export const LINES = {
  warmup: "Let's warm up. Roll your shoulders, loosen your knees, and give yourself some space. Tap next when you're ready.",
  preview: "Just watch this first one. This is where we're headed.",
  newSection: 'New section. Watch it once.',
  noCue: 'Watch the clip, and follow the counts.',
  feetFirst: 'Feet first.', armsNext: 'Now the arms.', both: 'Now feet and arms together.', callAlong: "I'll call it as you go.",
  arms: 'Just the arms this time.', feet: 'Just the feet this time.',
  together: "Let's put it together.", sameAgain: 'Same again.', forReal: 'Now, for real.',
  section: 'Checkpoint. This whole section, with music.', soFar: 'Checkpoint. Everything so far, with music.',
  fullrun: "Full run, top to bottom. I'll stay quiet. Enjoy it!",
  recapGood: "Good work! You didn't need many repeats. Next time, warm up and go straight to the full run.",
  recapFix: 'Good work! Next time, start with these.', recapPlan: 'Five slow passes each, then one full run.',
  hello: "Hi, I'm your coach. Ready to dance?",
};
export const number = (n) => `Number ${n}.`;
export const fixedLines = () => [...Object.values(LINES), ...ON, AGAIN, OTHER, ...PHRASES, ...CALLS, ...Array.from({ length: 24 }, (_, i) => number(i + 1)), ...Object.keys(SPEEDS).flatMap((r) => ['counts', 'music'].map((m) => pace(+r, m)))];

// A name made from the cue would only repeat it.
const unnamed = (e) => /^8-count \d+$/.test(e.name) || isAutoName(e.name);
/** A cue as the lines to speak: recorded pieces if the app wrote it, whole if a person did. */
export const cueLines = (e, part = 'full') => { const b = beatsOf(e.cue); return b ? tell(b, part) : e.cue ? [e.cue] : []; };
export const nameLine = (e) => (unnamed(e) ? null : `${e.name}.`);
/** Lines that exist only because of this routine, in the order they are needed. */
export const routineLines = (r) => [...new Set(r.eights.flatMap((e) => [nameLine(e), ...(e.cue && !beatsOf(e.cue) ? [e.cue] : [])]).filter(Boolean))];
export const VOICES = [{ id: 'af_heart', name: 'Heart' }, { id: 'af_bella', name: 'Bella' }, { id: 'am_michael', name: 'Michael' }, { id: 'am_puck', name: 'Puck' }];
