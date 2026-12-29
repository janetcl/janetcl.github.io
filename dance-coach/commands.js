// Plain-language commands handled on the device, with no model call.
const NUM = { one: 1, first: 1, two: 2, second: 2, three: 3, third: 3, four: 4, fourth: 4, five: 5, fifth: 5, six: 6, sixth: 6, seven: 7, seventh: 7, eight: 8, eighth: 8, nine: 9, ninth: 9, ten: 10, tenth: 10 };

/** Returns { action, args } or null when it is not clearly a command. */
export function parseCommand(text, sections = []) {
  const t = ` ${String(text).toLowerCase().replace(/[^\w\s.]/g, ' ').replace(/\s+/g, ' ').trim()} `;
  const has = (re) => re.test(t);
  if (has(/ (coach|question) /)) return { action: 'ask', args: {} };
  const jump = has(/ (go|skip|jump|back|take me|start) /);
  if (jump) {
    const sec = sections.find((s) => t.includes(` ${s.toLowerCase()} `));
    if (sec) return { action: 'goto_section', args: { name: sec } };
    const noun = '(?:8|eight) ?counts?';
    const read = (m) => (m ? NUM[m[1]] || (/^\d+$/.test(m[1]) ? Number(m[1]) : null) : null);
    const n = read(t.match(new RegExp(`(\\w+) ${noun}`))) || read(t.match(new RegExp(`${noun} (?:number )?(\\w+)`)));
    if (n) return { action: 'goto_eight', args: { number: n } };
  }
  if (has(/ (full run|whole thing|top to bottom|from the top) /)) return { action: 'full_run', args: {} };
  if (has(/ (just|only) (the |my )?(arms?|hands?) /)) return { action: 'focus', args: { part: 'arms' } };
  if (has(/ (just|only) (the |my )?(feet|foot|legs?) /)) return { action: 'focus', args: { part: 'feet' } };
  if (has(/ (full body|everything|all together) /)) return { action: 'focus', args: { part: 'full' } };
  if (has(/ (slower|slow down|slow it down|too fast) /)) return { action: 'slower', args: {} };
  if (has(/ (faster|speed up|speed it up|too slow) /)) return { action: 'faster', args: {} };
  if (has(/ (full speed|normal speed) /)) return { action: 'set_speed', args: { rate: 1 } };
  if (has(/ half speed /)) return { action: 'set_speed', args: { rate: 0.5 } };
  if (has(/ with (the )?music /)) return { action: 'set_mode', args: { mode: 'music' } };
  if (has(/ (just|only|with) (the )?counts /)) return { action: 'set_mode', args: { mode: 'counts' } };
  if (has(/ (don t|do not|didn t|haven t) (get|got|have)/) || has(/ (again|repeat|one more time|once more) /)) return { action: 'again', args: {} };
  if (has(/ (pause|stop|hold on|wait) /)) return { action: 'pause', args: {} };
  if (has(/ (resume|continue|keep going) /)) return { action: 'resume', args: {} };
  if (has(/ (go back|previous) /)) return { action: 'back', args: {} };
  if (has(/ (next|got it|i m ready|move on) /)) return { action: 'next', args: {} };
  return null;
}
