// Everything the coach says that is not specific to one routine. These are
// recorded ahead of time (scripts/render_voice.py); change a line, then re-run it.
import { PHRASES, ON, INTO, THEN, TOGETHER, AGAIN, OTHER, TIPS, beatsOf, isAutoName } from './moves.js';

export const SPEEDS = { 0.25: 'Quarter speed', 0.5: 'Half speed', 0.75: 'Three quarter speed', 1: 'Full speed' };
export const pace = (rate, mode) => `${SPEEDS[rate]}, ${mode === 'counts' ? 'counts only' : 'with music'}.`;
export const LINES = {
  warmup: "Let's warm up. Roll your shoulders, loosen your knees, and give yourself some space. Tap next when you're ready.",
  preview: "Just watch this first one. This is where we're headed.",
  newSection: 'New section. Watch it once.',
  noCue: 'Watch the clip, and follow the counts.',
  watchFirst: 'Forget the beat for now. Here are the moves.',
  yourTurn: 'Your turn.', flows: "Don't stop in between. Your turn.", once: 'Once more.',
  watchBit: 'Watch this bit.', tricky: 'This is the tricky bit, so slower first.',
  known: 'You already know this bit.', knownOther: 'You know this one too, just on the other side.',
  joinUp: 'Now join it all up, nice and slow.', onCounts: 'Now put it on the counts.',
  arms: 'Just the arms this time.', feet: 'Just the feet this time.',
  together: "Let's put it together.", sameAgain: 'Same again.', forReal: 'Now, for real.',
  section: 'Checkpoint. This whole section, with music.', soFar: 'Checkpoint. Everything so far, with music.',
  fullrun: "Full run, top to bottom. I'll stay quiet. Enjoy it!",
  recapGood: "Good work! You didn't need many repeats. Next time, warm up and go straight to the full run.",
  recapFix: 'Good work! Next time, start with these.', recapPlan: 'Five slow passes each, then one full run.',
  nothing: 'Nothing new on that count. Hold the move before it.', slowly: 'Let me show you again, slower.',
  notYet: "We haven't started the moves yet. Ask me once we do.", cannot: "I can't answer that one yet. Ask me what happens on a count.",
  hello: "Hi, I'm your coach. Ready to dance?",
};
export const number = (n) => `Number ${n}.`;
export const fixedLines = () => [...Object.values(LINES), ...ON, ...INTO, ...THEN, TOGETHER, ...TIPS, AGAIN, OTHER, ...PHRASES, ...Array.from({ length: 24 }, (_, i) => number(i + 1)), ...Object.keys(SPEEDS).flatMap((r) => ['counts', 'music'].map((m) => pace(+r, m)))];

// A name made from the cue would only repeat it.
const unnamed = (e) => /^8-count \d+$/.test(e.name) || isAutoName(e.name);
export const nameLine = (e) => (unnamed(e) ? null : `${e.name}.`);
/** Lines that exist only because of this routine, in the order they are needed. */
export const routineLines = (r) => [...new Set(r.eights.flatMap((e) => [nameLine(e), ...(e.cue && !beatsOf(e.cue) ? [e.cue] : [])]).filter(Boolean))];
export const VOICES = [{ id: 'af_heart', name: 'Heart' }, { id: 'af_bella', name: 'Bella' }, { id: 'am_michael', name: 'Michael', male: true }, { id: 'am_puck', name: 'Puck', male: true }];
