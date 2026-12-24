// The lesson as data. No timers, audio or DOM: buttons, local voice commands and
// the live voice coach all go through Session.dispatch, so none can disagree
// about where the lesson is.
import { period } from './beats.js';
import { sectionStarts, hasLayers } from './routine.js';
import { beatsOf, callFor } from './moves.js';
import { LINES, pace, nameLine, cueLines, number } from './lines.js';

export const RATES = [0.25, 0.5, 0.75, 1];
const SHORT_ROUTINE = 8; // 8-counts; above this, chains restart at each section

export function chainScope(r) { return r.eights.length <= SHORT_ROUTINE ? 'all' : 'section'; }

export function buildPlan(r, scope = chainScope(r)) {
  const last = r.eights.length - 1;
  const secs = sectionStarts(r);
  const plan = [{ phase: 'warmup' }];
  // The coach may still be watching, so every file lesson gets feet and arms steps;
  // Session.move steps over the ones that turn out to have nothing in them.
  const layered = (e) => r.source?.type === 'file' ? !e.cue || hasLayers(e) : hasLayers(e);
  const add = (phase, from, to, mode, rate, loop = false) => {
    const p = plan[plan.length - 1];
    if (p.from === from && p.to === to && p.mode === mode && p.rate === rate && !loop) return; // just done
    plan.push({ phase, from, to, mode, rate, loop });
  };
  add('preview', 0, last, 'music', 1);
  secs.forEach((s, k) => {
    if (k && scope === 'section') add('preview', s.from, s.to, 'music', 1);
    const start = scope === 'all' ? 0 : s.from;
    for (let i = s.from; i <= s.to; i++) {
      if (layered(r.eights[i])) for (const part of ['feet', 'arms']) plan.push({ phase: 'teach', part, from: i, to: i, mode: 'counts', rate: 0.5, loop: true });
      plan.push({ phase: 'teach', from: i, to: i, mode: 'counts', rate: 0.5, loop: true });
      if (i > start) {
        add('chain', start, i, 'counts', 0.75);
        add('chain', start, i, 'music', 0.75);
        add('chain', start, i, 'music', 1);
      }
    }
    add('checkpoint', s.from, s.to, 'music', 1);
    if (k && k < secs.length - 1) add('checkpoint', 0, s.to, 'music', 1);
  });
  // The last chain can equal the full run; it still gets its own moment.
  plan.push({ phase: 'fullrun', from: 0, to: last, mode: 'music', rate: 1, loop: false });
  plan.push({ phase: 'recap' });
  return plan;
}

/** Rough lesson length in minutes. Assumes `reps` teach loops and ~6 s of talk or reset per pass. */
export function estimateMinutes(r, plan = buildPlan(r), reps = 4) {
  const bar = 8 * period(r);
  let s = 0;
  for (const st of plan) {
    if (st.from === undefined) { s += 45; continue; }
    const n = st.loop ? reps : 1;
    s += n * (((st.to - st.from + 1.5) * bar) / st.rate) + 6;
  }
  return Math.round(s / 60);
}

export class Session {
  constructor(routine, scope) {
    this.routine = routine;
    this.plan = buildPlan(routine, scope);
    this.idx = 0;
    this.focus = 'full';
    this.shaky = {};
    this.paused = false;
    this.override = {};
  }
  get step() { return { ...this.plan[this.idx], ...this.override }; }
  /** What to teach right now: the step's own part, unless the dancer asked for one. */
  get part() { return this.focus !== 'full' ? this.focus : this.step.part || 'full'; }
  move(idx, way = 1) {
    while (this.plan[idx]?.part && !hasLayers(this.routine.eights[this.plan[idx].from])) idx += way;
    this.idx = Math.max(0, Math.min(this.plan.length - 1, idx)); this.override = {}; this.paused = false;
  }
  mark(weight) {
    const s = this.step;
    // Repeating one 8-count is a clear signal; repeating a long chain is a weak one.
    if (s.from === undefined) return;
    for (let i = s.from; i <= s.to; i++) this.shaky[i] = (this.shaky[i] || 0) + weight / (s.to - s.from + 1);
  }

  /** Returns { ok, moved, restart, message }. moved/restart tell the runner what to do. */
  dispatch(action, args = {}) {
    const s = this.step;
    const ok = (o = {}) => ({ ok: true, ...o });
    const no = (message) => ({ ok: false, message });
    switch (action) {
      case 'next':
        if (this.idx === this.plan.length - 1) return no('That was the last step.');
        this.move(this.idx + 1); return ok({ moved: true });
      case 'back':
        if (!this.idx) return no('This is the first step.');
        this.move(this.idx - 1, -1); return ok({ moved: true });
      case 'again': this.mark(1); this.paused = false; return ok({ restart: true });
      case 'slower': case 'faster': case 'set_speed': {
        if (s.rate === undefined) return no('There is no clip playing in this step.');
        const at = RATES.indexOf(s.rate);
        const rate = action === 'set_speed' ? Number(args.rate) : RATES[at + (action === 'slower' ? -1 : 1)];
        if (!RATES.includes(rate)) return no(action === 'slower' ? 'Already at the slowest speed.' : action === 'faster' ? 'Already at full speed.' : 'Speeds are 0.25, 0.5, 0.75 and 1.');
        if (rate < s.rate) this.mark(1);
        this.override.rate = rate; this.paused = false;
        return ok({ restart: true });
      }
      case 'set_mode':
        if (s.mode === undefined) return no('There is no clip playing in this step.');
        if (!['counts', 'music'].includes(args.mode)) return no('Mode is counts or music.');
        this.override.mode = args.mode; this.paused = false; return ok({ restart: true });
      case 'focus':
        if (!['full', 'arms', 'feet'].includes(args.part)) return no('Focus is full, arms or feet.');
        this.focus = args.part; this.paused = false; return ok({ restart: true });
      case 'goto_eight': {
        const n = Number(args.number);
        const at = this.plan.findIndex((p) => p.phase === 'teach' && p.from === n - 1);
        if (at < 0) return no(`There are ${this.routine.eights.length} 8-counts in this routine.`);
        this.move(at); return ok({ moved: true });
      }
      case 'goto_section': {
        const want = String(args.name || '').toLowerCase().trim();
        const secs = sectionStarts(this.routine);
        const sec = want && (secs.find((x) => x.name.toLowerCase() === want) || secs.find((x) => x.name.toLowerCase().includes(want)));
        if (!sec) return no(`Sections are ${secs.map((x) => x.name).join(', ')}.`);
        this.move(this.plan.findIndex((p) => p.phase === 'teach' && p.from === sec.from)); return ok({ moved: true });
      }
      case 'full_run': this.move(this.plan.findIndex((p) => p.phase === 'fullrun')); return ok({ moved: true });
      case 'finish': this.move(this.plan.length - 1); return ok({ moved: true });
      case 'pause': this.paused = true; return ok();
      case 'resume': this.paused = false; return ok({ restart: true });
      case 'none': return ok();
      default: return no(`Unknown action ${action}.`);
    }
  }

  title() {
    const s = this.step, e = this.routine.eights;
    if (s.phase === 'warmup') return 'Warm up';
    if (s.phase === 'recap') return 'Recap';
    if (s.phase === 'preview') return 'Watch it once';
    if (s.phase === 'fullrun') return 'Full run';
    return s.from === s.to ? e[s.from].name : `8-counts ${s.from + 1} to ${s.to + 1}`;
  }

  /**
   * What the coach says before a step, as separate lines so fixed ones can be
   * recorded. Never describes a move nobody described to us.
   */
  script(shown = false) {
    const s = this.step, e = this.routine.eights[s.from];
    const part = this.focus === 'full' ? [] : [LINES[this.focus]];
    switch (s.phase) {
      case 'warmup': return [LINES.warmup];
      case 'preview': return [s.from === 0 ? LINES.preview : LINES.newSection];
      case 'teach': {
        const known = beatsOf(e.cue), told = shown ? [] : cueLines(e, this.part);
        if (!known) return [shown ? null : nameLine(e), ...(e.cue ? [e.cue] : [LINES.noCue]), ...part, pace(s.rate, s.mode)].filter(Boolean);
        // Feet, then arms, then both. By the third step the words are familiar, so only the calls remain.
        const intro = this.focus !== 'full' ? part : s.part === 'feet' ? [LINES.feetFirst] : s.part === 'arms' ? [LINES.armsNext] : hasLayers(e) ? [LINES.both] : [];
        return [...intro, ...(this.part === 'full' && hasLayers(e) ? [] : told), s.mode === 'counts' ? LINES.callAlong : pace(s.rate, s.mode)];
      }
      case 'chain': return [s.mode === 'counts' ? LINES.together : s.rate < 1 ? LINES.sameAgain : LINES.forReal, ...part, pace(s.rate, s.mode)];
      case 'checkpoint': return [s.from === 0 && s.to >= this.routine.sections[0].count ? LINES.soFar : LINES.section];
      case 'fullrun': return [LINES.fullrun];
      case 'recap': return this.recap().lines;
    }
  }

  recap() {
    const list = Object.entries(this.shaky).filter(([, w]) => w >= 0.5).sort((a, b) => b[1] - a[1]).slice(0, 3)
      .map(([i]) => ({ n: +i + 1, name: this.routine.eights[i].name }));
    const names = list.map((x) => nameLine(this.routine.eights[x.n - 1]) || number(x.n));
    return { list, lines: list.length ? [LINES.recapFix, ...names, LINES.recapPlan] : [LINES.recapGood] };
  }

  /** What starts on this count (c can be a half) in the parts being taught. */
  callAt(eight, c) {
    const b = beatsOf(this.routine.eights[eight]?.cue || '')?.find((x) => x.c === c);
    return b ? { feet: this.part === 'arms' ? [] : b.feet, arms: this.part === 'feet' ? [] : b.arms, calls: [...(this.part === 'arms' ? [] : b.feet), ...(this.part === 'feet' ? [] : b.arms)].map(callFor).filter(Boolean) } : { feet: [], arms: [], calls: [] };
  }

  /** One compact line for the voice model. Sent per turn instead of history. */
  describe() {
    const s = this.step, e = this.routine.eights;
    const base = `Lesson state: step=${s.phase}`;
    if (s.from === undefined) return `${base}; ${e.length} 8-counts in total; sections: ${this.routine.sections.map((x) => x.name).join(', ')}.`;
    const moves = e.slice(s.from, s.to + 1).slice(-3).map((x, k, a) => `#${s.to + 1 - (a.length - 1 - k)} ${x.name}: ${x.cue || 'NO DESCRIPTION'}`).join(' | ');
    return `${base}; 8-counts ${s.from + 1}-${s.to + 1} of ${e.length}; mode=${s.mode}; speed=${s.rate}; focus=${this.focus}; sections: ${this.routine.sections.map((x) => x.name).join(', ')}; moves: ${moves}`;
  }
}
