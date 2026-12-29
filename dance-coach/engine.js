// The lesson as data. No timers, audio or DOM: buttons, local voice commands and
// the live voice coach all go through Session.dispatch, so none can disagree
// about where the lesson is.
import { period } from './beats.js';
import { sectionStarts } from './routine.js';
import { beatsOf, pieces, isAutoName, difficulty, kindOf, pieceKey, tipFor, flip } from './moves.js';
import { LINES, pace, nameLine, number } from './lines.js';

export const RATES = [0.25, 0.5, 0.75, 1];
const HARD = 4.5, EASY = 2.25; // difficulty of a piece, from moves.js
const SHORT_ROUTINE = 8; // 8-counts; above this, chains restart at each section

export function chainScope(r) { return r.eights.length <= SHORT_ROUTINE ? 'all' : 'section'; }

export function buildPlan(r, scope = chainScope(r)) {
  const last = r.eights.length - 1;
  const secs = sectionStarts(r);
  const plan = [{ phase: 'warmup' }];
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
      add('learn', i, i, 'moves', 0.5); // no beat: the moves in words and slow motion
      add('teach', i, i, 'counts', 0.5, true);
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
    if (st.phase === 'learn') { s += r.eights[st.from].cue ? 45 + (4 * bar) / st.rate : 0; continue; }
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
    this.at = 0; // which piece of the 8-count is being learned
    this.focus = 'full';
    this.shaky = {};
    this.trouble = {}; // kinds of move this dancer has asked to repeat, so later ones get more time
    this.taught = new Map(); // what a piece looks like -> where it was taught
    this.tipped = new Set(); this.stuck = null; // the piece they asked for again
    this.paused = false;
    this.override = {};
  }
  get step() { return { ...this.plan[this.idx], ...this.override }; }
  move(idx, way = 1) {
    const last = this.plan.length - 1;
    idx = Math.max(0, Math.min(last, idx));
    // Nothing to learn in words when nobody has described the moves.
    if (this.plan[idx].phase === 'learn' && !this.routine.eights[this.plan[idx].from].cue) idx += way;
    this.idx = idx; this.at = 0; this.override = {}; this.paused = false;
  }
  /** How the current 8-count is taught without the beat. A cue a person wrote is one piece. */
  pieces() {
    const e = this.routine.eights[this.step.from], beats = beatsOf(e.cue);
    if (beats) return pieces(beats, this.focus);
    return e.cue ? [{ from: -0.75, to: 8, steps: [{ c: 0, show: [-0.75, 8], lines: [e.cue] }] }] : [];
  }
  /**
   * How to teach the current piece. Easy pieces get one try; hard ones a slower
   * one first; ones already learned are only danced. Asking again brings back the full version.
   */
  approach() {
    const piece = this.pieces()[this.at];
    if (!piece) return null;
    const { from, rate } = this.step, here = `${from}:${this.at}:${this.focus}`, stuck = this.stuck === here;
    if (piece.whole) return { piece, intro: [], explain: false, tries: [[LINES.joinUp, rate]] }; // the counted loop comes next, so once is enough
    const slow = RATES[Math.max(0, RATES.indexOf(rate) - 1)];
    if (piece.repeat || !piece.steps[0].feet) return { piece, intro: [], explain: true, tips: [], tries: [[LINES.yourTurn, rate], ...(piece.repeat ? [] : [[LINES.once, rate]])] };
    const seen = (change) => { const at = this.taught.get(pieceKey(piece, change)); return at && at !== here; };
    const first = this.taught.get(pieceKey(piece)) === here; // this is where it was explained
    const known = !stuck && !first && piece.steps.length > 1 && (seen() ? LINES.known : seen(flip) ? LINES.knownOther : null);
    if (known) return { piece, intro: [known], explain: false, tries: [[null, rate]] };
    if (!this.taught.has(pieceKey(piece))) this.taught.set(pieceKey(piece), here);
    const d = difficulty(piece, this.trouble), hard = stuck || d >= HARD;
    // One tip at most, for the hardest move that has one, and not the same tip twice.
    const tips = piece.steps.map((x) => [...x.feet, ...x.arms].map(tipFor).find((t) => t && (stuck || !this.tipped.has(t))) || null);
    const pick = tips.findIndex(Boolean); tips.forEach((t, i) => { if (i !== pick) tips[i] = null; });
    if (pick >= 0) this.tipped.add(tips[pick]);
    // The first look is a step closer to real speed than the practice.
    const go = piece.flow ? LINES.flows : LINES.yourTurn;
    return {
      piece, tips, explain: true, watch: piece.steps.length > 1 && RATES[Math.min(RATES.length - 1, RATES.indexOf(rate) + 1)], intro: hard && slow < rate ? [LINES.tricky] : [],
      tries: hard ? [[go, slow], [LINES.once, rate], [LINES.once, rate]] : d < EASY ? [[go, rate]] : [[go, rate], [LINES.once, rate]],
    };
  }
  /** They asked for a piece again: teach it more slowly, and expect the same of moves like it. */
  struggle() {
    const p = this.pieces()[this.at];
    this.stuck = `${this.step.from}:${this.at}:${this.focus}`;
    for (const x of p?.steps || []) for (const m of [...(x.feet || []), ...(x.arms || [])]) this.trouble[kindOf(m)] = Math.min(2, (this.trouble[kindOf(m)] || 0) + 0.5);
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
        if (s.phase === 'learn' && this.at < this.pieces().length - 1) { this.at++; this.paused = false; return ok({ moved: true }); }
        if (this.idx === this.plan.length - 1) return no('That was the last step.');
        this.move(this.idx + 1); return ok({ moved: true });
      case 'back':
        if (s.phase === 'learn' && this.at) { this.at--; this.paused = false; return ok({ moved: true }); }
        if (!this.idx) return no('This is the first step.');
        this.move(this.idx - 1, -1); return ok({ moved: true });
      case 'again': this.mark(1); if (s.phase === 'learn') this.struggle(); this.paused = false; return ok({ restart: true });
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
        // Learning has no beat, so asking for one means they are ready to move on.
        if (s.phase === 'learn') { this.move(this.idx + 1); this.override.mode = args.mode; return ok({ moved: true }); }
        this.override.mode = args.mode; this.paused = false; return ok({ restart: true });
      case 'focus':
        if (!['full', 'arms', 'feet'].includes(args.part)) return no('Focus is full, arms or feet.');
        this.focus = args.part; this.at = 0; this.paused = false; return ok({ restart: true });
      case 'goto_eight': {
        const n = Number(args.number);
        const at = this.plan.findIndex((p) => p.phase === 'learn' && p.from === n - 1);
        if (at < 0) return no(`There are ${this.routine.eights.length} 8-counts in this routine.`);
        this.move(at); return ok({ moved: true });
      }
      case 'goto_section': {
        const want = String(args.name || '').toLowerCase().trim();
        const secs = sectionStarts(this.routine);
        const sec = want && (secs.find((x) => x.name.toLowerCase() === want) || secs.find((x) => x.name.toLowerCase().includes(want)));
        if (!sec) return no(`Sections are ${secs.map((x) => x.name).join(', ')}.`);
        this.move(this.plan.findIndex((p) => p.phase === 'learn' && p.from === sec.from)); return ok({ moved: true });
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
    return s.from === s.to ? (isAutoName(e[s.from].name) ? `8-count ${s.from + 1}` : e[s.from].name) : `8-counts ${s.from + 1} to ${s.to + 1}`;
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
      case 'learn': { // the pieces themselves are spoken by the runner, as each is shown
        const n = this.pieces().length;
        return this.at ? [] : [shown ? null : nameLine(e), s.from ? null : LINES.watchFirst, ...part, shown && n > 1 ? `${n} parts.` : null].filter(Boolean);
      }
      // By now the moves are known, so the voice only counts.
      case 'teach': return e.cue ? [LINES.onCounts, pace(s.rate, s.mode)] : [shown ? null : nameLine(e), LINES.noCue, ...part, pace(s.rate, s.mode)].filter(Boolean);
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

  /** The moves of one 8-count in the parts being taught, for the list on screen. */
  rows(eight) {
    return (beatsOf(this.routine.eights[eight]?.cue || '') || [])
      .map((b) => ({ ...b, feet: this.focus === 'arms' ? [] : b.feet, arms: this.focus === 'feet' ? [] : b.arms })).filter((b) => b.feet.length + b.arms.length);
  }

  /** One compact line for the voice model. Sent per turn instead of history. */
  describe(here = {}) {
    const s = this.step, e = this.routine.eights;
    const base = `Lesson state: step=${s.phase}`;
    if (s.from === undefined) return `${base}; ${e.length} 8-counts in total; sections: ${this.routine.sections.map((x) => x.name).join(', ')}.`;
    const moves = e.slice(s.from, s.to + 1).slice(-3).map((x, k, a) => `#${s.to + 1 - (a.length - 1 - k)} ${x.name}: ${x.cue || 'NO DESCRIPTION'}`).join(' | ');
    const p = s.phase === 'learn' && this.pieces()[this.at];
    const now = [p && `teaching part ${this.at + 1} of ${this.pieces().length} with no beat${p.steps.length ? `: ${p.steps.map((x) => x.lines.join(' ')).join('. ')}` : ''}`, here.c !== undefined && `last shown: 8-count ${here.eight + 1}, count ${Math.floor(here.c) + 1}${here.c % 1 ? ' and' : ''}`].filter(Boolean).join('; ');
    return `${base}; ${now ? `${now}; ` : ''}8-counts ${s.from + 1}-${s.to + 1} of ${e.length}; mode=${s.mode}; speed=${s.rate}; focus=${this.focus}; sections: ${this.routine.sections.map((x) => x.name).join(', ')}; moves: ${moves}`;
  }
}
