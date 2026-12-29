// Answers the common questions with no AI: what is on a count, which hand or
// foot, and how to do a move. Everything it says is already recorded.
import { beatsOf, spot, tipFor, TOGETHER } from './moves.js';
import { LINES } from './lines.js';
import { parseCommand } from './commands.js';

const NUM = { one: 1, two: 2, to: 2, too: 2, three: 3, four: 4, for: 4, five: 5, six: 6, seven: 7, eight: 8 };
const COUNT = /\b(?:on|count|counts|beat|number|after|at)\s+(?:the\s+)?(?:count\s+|number\s+)?([1-8]|one|two|to|too|three|four|for|five|six|seven|eight)\b(\s*(?:and|&))?/;

const words = (b, part) => {
  const feet = part === 'arms' ? [] : b.feet, arms = part === 'feet' ? [] : b.arms;
  return feet.length + arms.length ? [spot(b.c), ...feet, ...(feet.length && arms.length ? [TOGETHER] : []), ...arms] : [];
};

/**
 * here: { eight, c } is the last move shown. Returns { lines, action?, args? }:
 * say the lines, then run the action. Never null: an unknown question gets told so.
 */
export function answer(text, session, here = {}) {
  const t = ` ${String(text).toLowerCase().replace(/[^\w\s&]/g, ' ').replace(/\s+/g, ' ').trim()} `;
  const asks = /\b(what|whats|which|where|how|why|when|who|do i|is it|explain|confused|understand|help|clarify)\b/.test(t);
  if (!asks) { const c = parseCommand(text, session.routine.sections.map((s) => s.name)); return c ? { lines: [], ...c } : { lines: [LINES.cannot], unknown: true }; }

  const step = session.step, eight = here.eight ?? step.from;
  if (eight === undefined) return { lines: [LINES.notYet] };
  const cue = session.routine.eights[eight].cue, beats = beatsOf(cue || '');
  if (!beats) return { lines: [cue || LINES.noCue] };
  const part = /\b(hands?|arms?|elbows?)\b/.test(t) ? 'arms' : /\b(foot|feet|legs?|knees?|step)\b/.test(t) ? 'feet' : 'full';

  // A count they named, or whatever is being taught right now.
  const at = t.match(COUNT);
  let about;
  if (at) {
    const c = (NUM[at[1]] || Number(at[1])) - 1 + (at[2] ? 0.5 : 0);
    about = beats.filter((b) => b.c === c || (!at[2] && b.c === c + 0.5));
  } else {
    const piece = step.phase === 'learn' ? session.pieces()[session.at] : null;
    about = piece?.steps[0]?.feet && !piece.repeat ? beats.filter((b) => piece.steps.some((x) => x.c === b.c)) : beats.filter((b) => b.c <= (here.c ?? 0)).slice(-1);
    if (!about.length) about = beats.slice(0, 1);
  }
  if (/\b(how|why|explain|confused|understand|help|clarify)\b/.test(t) && !/\bhow many\b/.test(t)) {
    const tip = about.flatMap((b) => [...b.feet, ...b.arms]).map(tipFor).find(Boolean);
    const said = about.flatMap((b) => words(b, part));
    return step.phase === 'learn' && !at ? { lines: [...(tip ? [tip] : []), LINES.slowly], action: 'again' } : { lines: [...said, ...(tip ? [tip] : [])].length ? [...said, ...(tip ? [tip] : [])] : [LINES.nothing] };
  }
  const lines = about.flatMap((b) => words(b, part));
  return { lines: lines.length ? lines : [LINES.nothing] };
}

/** Questions worth offering as buttons, for this moment in the lesson. */
export function suggestions(session, here = {}) {
  const step = session.step, eight = here.eight ?? step.from;
  const beats = eight === undefined ? null : beatsOf(session.routine.eights[eight].cue || '');
  if (!beats) return step.rate === undefined ? ['Skip to the next step'] : ['Slower', 'Again'];
  const c = beats.findLast((b) => b.c <= (here.c ?? 0) && Number.isInteger(b.c))?.c ?? Math.floor(beats[0].c);
  return [`What's on ${c + 1}?`, 'Which arm?', 'Which foot?', 'How do I do that?', ...(step.rate > 0.25 ? ['Slower'] : [])];
}
