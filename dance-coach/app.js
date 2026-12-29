import { fitTaps } from './beats.js';
import { youtubeId, parseOutline, toOutline, blankOutline, sectionStarts } from './routine.js';
import { Session, RATES, estimateMinutes, chainScope } from './engine.js';
import { Counter } from './audio.js';
import { youtubePlayer, filePlayer, demoPlayer } from './players.js';
import { Runner } from './runner.js';
import { CommandListener, LiveCoach, hearOnce } from './voice.js';
import { answer, suggestions } from './answers.js';
import { CoachVoice } from './coach-voice.js';
import { LINES, VOICES, routineLines } from './lines.js';
import { DEMO } from './demo.js';
import { setCoach } from './scene.js';
import { Watcher } from './watch.js';
import { describe, flip, beatsOf, TIPS } from './moves.js';

const $ = (id) => document.getElementById(id);
const counter = new Counter();
const BUDGET = 5;
let watcher, edited = false; // edited: the person wrote the moves, so leave them alone
let player, routine, session, runner, live, taps = [], listening = false, lock;

const store = {
  read() { try { return JSON.parse(localStorage.getItem('eightcount')) || {}; } catch { return {}; } },
  write(o) { try { localStorage.setItem('eightcount', JSON.stringify({ ...this.read(), ...o })); } catch {} },
};
counter.nudge = (store.read().nudge || 0) / 1000;

const saved = store.read().voice;
const coach = new CoachVoice(counter, VOICES.some((v) => v.id === saved) ? saved : VOICES[0].id);
const ears = new CommandListener({
  isTalking: () => coach.talking,
  onCommand: (a, args) => { if (musicPlaying()) return; if (a === 'ask') openTalk(); else act(a, args); },
  onHeard: (t) => { if (!musicPlaying()) say(`Heard: ${t}`); },
});
const musicPlaying = () => Boolean(session && !session.paused && session.step.mode === 'music' && runner?.endPass);
const say = (t) => { $('caption').textContent = t; };

function view(name) {
  document.body.dataset.view = name;
  for (const v of ['home', 'setup', 'lesson']) $(v).hidden = v !== name;
  $('stage').hidden = $('bar').hidden = name === 'home';
  $('barTitle').textContent = routine?.title || '';
  scrollTo(0, 0);
}

for (const id of ['beats', 'tapBeats']) $(id).innerHTML = '<li></li>'.repeat(8);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const move = (el, frames, duration, easing = 'cubic-bezier(.16,1,.3,1)') => { if (!calm.matches) { el.getAnimations().forEach((a) => a.cancel()); el.animate(frames, { duration, easing }); } };

// Home
let poster;
function home() {
  closeTalk(false); runner?.stop(); live?.close(); ears.stopListening(); setListening(false); coach.hush(); coach.cancel(); watcher?.stop(); watcher = null; edited = false;
  player?.destroy(); player = runner = session = null; $('stage').replaceChildren();
  lock?.release?.().catch(() => {}); lock = null;
  view('home');
  poster ||= demoPlayer($('poster'), { ctx: null });
  poster.seek(DEMO.firstBeat); 
  if (calm.matches) poster.seek(DEMO.firstBeat + 43 * 60 / DEMO.bpm); else poster.play();
  const list = store.read().routines || [];
  $('savedBox').hidden = !list.length;
  $('saved').replaceChildren(...list.map((r) => {
    const li = document.createElement('li'), open = document.createElement('button'), del = document.createElement('button');
    open.textContent = `${r.title} (${r.eights.length} 8-counts)`;
    open.onclick = async () => { if (await openVideo(r.source, r)) begin(); };
    del.textContent = 'Remove'; del.onclick = () => { store.write({ routines: list.filter((x) => x !== r) }); home(); };
    li.append(open, del); return li;
  }));
}

async function openVideo(source, saved) {
  $('homeMsg').textContent = 'Loading the video…';
  await counter.unlock();
  coach.use();
  $('stage').hidden = false;
  try {
    player = source.type === 'demo' ? demoPlayer($('stage'), counter)
      : source.type === 'file' ? await filePlayer($('stage'), source.file)
      : await youtubePlayer($('stage'), source.id);
  } catch (e) { $('stage').hidden = true; $('homeMsg').textContent = e.message; return false; }
  $('homeMsg').textContent = '';
  poster.pause();
  routine = saved || { source: { type: source.type, id: source.id }, title: player.title, bpm: null, firstBeat: null, sections: [], eights: [] };
  taps = [];
  // Only words a person wrote are worth keeping over what the coach sees.
  edited = Boolean(saved) && routine.eights.some((m) => (m.cue ? !beatsOf(m.cue) : !/^8-count \d+$/.test(m.name)));
  if (source.type === 'file') watcher = new Watcher(source.file, { onProgress: learn, onError: (m) => { console.warn(m); learn(); } });
  return true;
}

$('demo').onclick = async () => { if (await openVideo({ type: 'demo' }, structuredClone(DEMO))) begin(); };
$('link').onsubmit = async (e) => {
  e.preventDefault();
  const id = youtubeId($('url').value);
  if (!id) { $('homeMsg').textContent = 'That does not look like a YouTube link.'; return; }
  const saved = (store.read().routines || []).find((r) => r.source.id === id);
  if (await openVideo({ type: 'youtube', id }, saved)) setup();
};
$('file').onchange = async (e) => { const file = e.target.files[0]; if (file && await openVideo({ type: 'file', file })) setup(); };
document.querySelectorAll('[data-home]').forEach((b) => { b.onclick = home; });

// Setup
function setup() {
  view('setup');
  $('bpm').value = routine.bpm ?? ''; $('first').value = routine.firstBeat ?? '';
  $('outline').value = routine.eights.length ? toOutline(routine) : '';
  seen = watcher?.track.coveredTo === Infinity ? 1 : 0;
  player.rate(1); player.mute(false);
  sizes(); voiceMoves(false);
}
/** Restarts on every tap, so quick tempos still get one bounce per beat. */
function bounce(el) {
  el.getAnimations().forEach((a) => a.cancel());
  el.animate(calm.matches ? [{ opacity: 0.7 }, { opacity: 1 }] : [{ transform: 'scale(1)' }, { transform: 'scale(1.06)', offset: 0.3 }, { transform: 'scale(0.98)', offset: 0.7 }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' });
  if (calm.matches) return;
  const ring = document.createElement('i');
  el.parentNode.append(ring);
  ring.animate([{ transform: 'scale(1)', opacity: 0.8 }, { transform: 'scale(1.38)', opacity: 0 }], { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => ring.remove();
}
$('tap').onpointerdown = (e) => {
  e.preventDefault();
  if (checking) stopCheck();
  taps.push(player.time());
  bounce($('tap'));
  document.querySelectorAll('#tapBeats li').forEach((li, i) => { const n = (taps.length - 1) % 8; li.className = i > n ? '' : i === n ? 'on hit' : 'on'; });
  const fit = fitTaps(taps);
  if (!fit) { $('tapMsg').textContent = taps.length < 4 ? `${taps.length} of 4 taps before the first estimate.` : 'Those taps are too uneven. Is the video playing?'; return; }
  $('bpm').value = fit.bpm; $('first').value = fit.firstBeat;
  $('tapMsg').textContent = fit.tooFar ? 'That jump was too long to link safely. Tap again closer to where you stopped.' : `${fit.taps} taps: ${fit.bpm} BPM.${fit.taps < 16 ? ' Keep going.' : ' Good. Now check it.'}`;
  sizes();
};
$('tap').onkeydown = (e) => { if (e.key === ' ' && !e.repeat) $('tap').onpointerdown(e); };
$('retap').onclick = () => { taps = []; document.querySelectorAll('#tapBeats li').forEach((li) => { li.className = ''; }); $('tapMsg').textContent = 'Cleared. Tap again, starting on a count 1.'; };
$('half').onclick = () => { $('bpm').value = +$('bpm').value / 2 || ''; sizes(); };
$('dbl').onclick = () => { $('bpm').value = +$('bpm').value * 2 || ''; sizes(); };
for (const id of ['bpm', 'first']) $(id).oninput = () => sizes();
$('outline').oninput = () => { edited = true; sizes(); };
$('relearn').onclick = () => { edited = false; sizes(); voiceMoves(false); };

function readSetup() {
  const bpm = +$('bpm').value, firstBeat = +$('first').value;
  if (!(bpm >= 40 && bpm <= 240) || !(firstBeat >= 0)) return null;
  const r = { ...routine, bpm, firstBeat, ...parseOutline($('outline').value) };
  // Lines that run past the end of the video are left out, not an error.
  let left = r.eights.length - room(bpm, firstBeat);
  if (left > 0) { r.eights = r.eights.slice(0, -left); while (left > 0) { const s = r.sections.at(-1), n = Math.min(left, s.count); s.count -= n; left -= n; if (!s.count) r.sections.pop(); } }
  return r;
}
/** How many whole 8-counts fit between the first count and the end of the video. */
const room = (bpm, first) => Math.max(0, Math.floor((player.duration() - first + 0.5) / (480 / bpm)));

function sizes() {
  const bpm = +$('bpm').value, first = +$('first').value, ready = bpm >= 40 && bpm <= 240 && first >= 0;
  // Follows the tempo until the person takes over. About an hour's worth, not a whole song.
  if (!edited) $('outline').value = ready ? toOutline(withMoves({ bpm, firstBeat: first, ...parseOutline(blankOutline(Math.max(1, Math.min(16, room(bpm, first))))) })) : '';
  $('relearn').hidden = !edited || !watcher;
  watchNote(ready);
  const r = readSetup();
  $('begin').disabled = !r?.eights.length;
  if (!r?.eights.length) { $('length').textContent = ready ? 'No full 8-count fits after that first count. Check the two numbers above.' : 'Tap the beat first.'; return; }
  const m = estimateMinutes(r);
  $('length').textContent = `${r.eights.length} 8-counts, roughly ${m} minutes.${m > 60 ? ' That is more than an hour. Consider splitting it over two days.' : ''}${chainScope(r) === 'section' ? ' Each section is built up on its own, then joined to the rest.' : ''}`;
}

/** Fill in every 8-count the coach has finished watching. */
function withMoves(r) {
  if (watcher?.track.length) describe(watcher.track, r, r.eights.length).forEach((m, i) => { if (m) r.eights[i] = m; });
  return r;
}
let seen = 0;
function learn(share = seen) {
  seen = share;
  if (!$('setup').hidden) return sizes();
  if (!session || edited || routine.source.type !== 'file') return;
  // The lesson has started: later moves arrive while earlier ones are being taught.
  describe(watcher.track, routine, routine.eights.length).forEach((m, i) => {
    if (!m || routine.eights[i].cue) return;
    routine.eights[i] = $('mirror').checked ? { name: flip(m.name), cue: flip(m.cue) } : m;
    const b = document.querySelectorAll('#timeline button')[i];
    b.title = m.name; b.setAttribute('aria-label', `8-count ${i + 1}: ${m.name}`);
  });
  $('title').textContent = session.title();
  if (session.step.from !== undefined && session.step.from === session.step.to) sheet(session.step.from);
}
function watchNote(ready) {
  const file = routine.source.type === 'file', done = watcher?.track.coveredTo === Infinity, failed = watcher?.failed;
  $('watchBar').hidden = !file || done || failed; $('watchBar').value = seen;
  $('watchTitle').textContent = !file ? 'This one teaches by counts' : failed ? 'The coach could not follow this video' : done ? 'The coach has learned the moves' : 'The coach is watching the dancer';
  $('watchMsg').textContent = !file ? 'YouTube does not let the coach see the picture, so it counts you through the clip. For spoken moves, open a video saved on this device.'
    : failed ? 'You can still learn it by counts and the clip, or write the moves yourself below.'
    : done ? (ready ? 'It will talk you through them. Nothing to type.' : 'Tap the beat so it knows which count each move is on.')
    : 'You do not have to wait. Tap the beat, then start.';
}

let checking = null;
const tapTiles = (n) => document.querySelectorAll('#tapBeats li').forEach((li, i) => { li.className = i >= n ? '' : i === n - 1 ? 'on hit' : 'on'; });
function stopCheck() { if (checking) tapTiles(0); checking?.stop(); checking = null; $('check').textContent = 'Check it against the video'; }
$('check').onclick = async () => {
  if (checking) return stopCheck();
  const r = readSetup();
  if (!r) { $('tapMsg').textContent = 'Tap the beat first.'; return; }
  await counter.unlock();
  // Same code path as the lesson, with the music left on under the counts.
  const s = { routine: r, step: {} };
  checking = new Runner({ session: s, player, counter, speak: async () => {}, hush() {}, ui: { count: (n, on) => tapTiles(on ? n : 0), step() {}, message() {} } });
  const me = checking, cue = checking.cue;
  checking.cue = function (st) { cue.call(this, st); player.mute(false); };
  $('check').textContent = 'Stop checking';
  $('tapMsg').textContent = 'The spoken 1 should land on the first beat of the dance. Adjust "First count 1" if it does not.';
  const last = Math.min(3, Math.max(0, r.eights.length - 1));
  let played = false;
  try { played = await checking.pass({ from: 0, to: last, mode: 'counts', rate: 1 }, () => checking === me); } catch (e) { console.error(e); }
  if (checking !== me) return;
  stopCheck();
  if (!played) $('tapMsg').textContent = 'The video did not start. Tap play on it, then check again.';
};
$('begin').onclick = () => {
  stopCheck();
  routine = readSetup();
  if (routine.source.type === 'youtube') store.write({ routines: [routine, ...(store.read().routines || []).filter((r) => r.source.id !== routine.source.id)].slice(0, 30) });
  begin();
};

// Coach voice
for (const box of ['voicesHome', 'voicesLesson']) {
  $(box).append(...VOICES.map((v) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = v.name; b.dataset.voice = v.id;
    b.onclick = async () => {
      await counter.unlock();
      store.write({ voice: v.id });
      if (session && !session.paused) act('pause'); else coach.hush();
      await coach.use(v.id); showVoice(); coach.say([LINES.hello]);
      if (routine && routine.source.type !== 'demo') voiceMoves(false);
    };
    return b;
  }));
}
const showVoice = () => {
  document.querySelectorAll('[data-voice]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.voice === coach.id));
  setCoach(VOICES.find((v) => v.id === coach.id).male);
};
showVoice();

/** Record this routine's own lines. The first time costs a large download, so it is asked for. */
async function voiceMoves(asked) {
  const r = $('setup').hidden ? routine : readSetup();
  const lines = r ? routineLines(r) : [];
  if (asked) store.write({ moveVoice: true });
  const missing = lines.length ? await coach.missing(lines) : [];
  $('voiceMoves').hidden = !missing.length;
  $('voiceNote').textContent = !lines.length ? '' : missing.length ? (store.read().moveVoice ? '' : 'Until then, what you wrote shows on screen and the coach speaks everything else.') : 'The coach can say everything here.';
  if (!missing.length || !store.read().moveVoice) return;
  $('voiceMoves').disabled = true;
  try {
    await coach.make(lines, (p) => {
      $('voiceNote').textContent = p.loading !== undefined ? `Getting the voice: ${p.loading}%` : p.done < p.total ? `Recording your moves: ${p.done} of ${p.total}. You can start now.` : 'The coach can say all your moves.';
      $('voiceMoves').hidden = p.total !== undefined && p.done === p.total;
    });
  } catch (e) { $('voiceNote').textContent = e.message; }
  $('voiceMoves').disabled = false;
}
$('voiceMoves').onclick = async () => { await counter.unlock(); voiceMoves(true); };
$('outline').onchange = () => voiceMoves(false);

// Lesson

function begin() {
  counter.unlock();
  view('lesson');
  if (routine.source.type !== 'demo') voiceMoves(false);
  session = new Session(routine);
  $('timeline').replaceChildren(...sectionStarts(routine).map((s) => {
    const box = document.createElement('div'), name = document.createElement('small'), row = document.createElement('span');
    name.textContent = s.name;
    for (let i = s.from; i <= s.to; i++) {
      const b = document.createElement('button');
      b.textContent = i + 1; b.title = routine.eights[i].name; b.setAttribute('aria-label', `8-count ${i + 1}: ${routine.eights[i].name}`);
      b.onclick = () => act('goto_eight', { number: i + 1 });
      row.append(b);
    }
    box.append(name, row); return box;
  }));
  $('mirrorRow').hidden = !player.mirror; $('mirror').checked = false;
  $('edit').hidden = routine.source.type === 'demo';
  $('nudge').value = counter.nudge * 1000; $('nudgeOut').textContent = `${$('nudge').value} ms`;
  runner = new Runner({
    session, player, counter,
    speak: (lines) => { if (!TIPS.includes(lines[0])) caption(); return coach.say(lines); },
    hush: () => coach.hush(),
    ui: { step: paint, count: paintCount, piece: paintPiece, move: paintMove, message: say },
  });
  runner.start();
  navigator.wakeLock?.request('screen').then((l) => { lock = l; }).catch(() => {});
}

const caption = () => say(session.script(true).join(' ') || `Part ${session.at + 1} of ${session.pieces().length}.`);

/** Taught already: its teach step is behind us. */
const learned = (i) => session.plan.findIndex((p) => p.phase === 'teach' && p.from === i) < session.idx;

function paint() {
  const s = session.step;
  $('title').textContent = session.title();
  $('state').textContent = session.paused ? 'Paused' : s.mode ? { moves: 'Just the moves, no beat', counts: 'Counts only', music: 'With music' }[s.mode] : s.phase === 'warmup' ? 'Press Next when ready' : 'Lesson finished';
  $('pause').querySelector('span').textContent = session.paused ? 'Resume' : 'Pause';
  $('pause').querySelector('use').setAttribute('href', session.paused ? '#i-play' : '#i-pause');
  document.querySelectorAll('[data-focus]').forEach((b) => b.setAttribute('aria-pressed', session.focus === b.dataset.focus));
  document.querySelectorAll('#timeline button').forEach((b, i) => { b.className = i >= s.from && i <= s.to ? 'in' : learned(i) ? 'done' : ''; });
  sheet(s.phase === 'preview' || s.phase === 'fullrun' ? undefined : s.from);
  $('speed').hidden = s.rate === undefined; $('rate').textContent = `${s.rate * 100}% speed`;
  $('speed').firstElementChild.disabled = s.rate === RATES[0]; $('speed').lastElementChild.disabled = s.rate === RATES.at(-1);
  $('moves').querySelector('.bar').hidden = s.rate === undefined;
  // Every pass is counted in from 5. While paused, the last count stays up.
  $('num').hidden = s.from === undefined; if (!session.paused) $('num').textContent = s.phase === 'learn' ? 1 : 5; $('num').className = 'lead';
  document.querySelectorAll('#beats li').forEach((li) => { li.className = ''; });
  here = {};
}
/** The moves of one 8-count as a list that lights up in time. Only for cues the coach worked out. */
let sheetKey = '';
function sheet(eight) {
  const beats = eight === undefined ? null : beatsOf(routine.eights[eight].cue || '');
  const rows = beats ? session.rows(eight) : [];
  const key = JSON.stringify(rows);
  if (key === sheetKey) return;
  sheetKey = key;
  $('sheet').hidden = !rows.length;
  $('sheet').replaceChildren(...rows.map((b) => {
    const li = document.createElement('li'), n = document.createElement('b'), words = document.createElement('span');
    li.dataset.c = b.c; li.classList.toggle('flow', b.flow); n.textContent = b.c % 1 ? `${Math.floor(b.c) + 1}&` : b.c + 1;
    const line = [...b.feet, ...b.arms].join(' + '); words.textContent = line[0].toUpperCase() + line.slice(1);
    li.append(n, words); return li;
  }));
}
/** Learning: which moves this piece covers, then which one is being shown. */
function paintPiece(p) {
  const all = p.whole || !p.steps.length;
  document.querySelectorAll('#sheet li').forEach((li) => li.classList.toggle('later', !all && (+li.dataset.c < p.steps[0].c || +li.dataset.c > p.to)));
}
function paintMove(c) {
  if (c === null || c < 0) return lightSheet(0);
  here = { eight: session.step.from, c: Math.floor(c * 2 + 0.02) / 2 };
  // A move that lands on the "and" lights up on time, not at the end of its count.
  lightSheet(c + 0.01);
  const n = Math.min(8, Math.floor(c + 0.01) + 1);
  $('num').textContent = n; $('num').className = '';
  document.querySelectorAll('#beats li').forEach((li, i) => { li.className = i >= n ? '' : i === n - 1 ? 'on hit' : 'on'; });
}
function lightSheet(n) {
  const rows = [...document.querySelectorAll('#sheet li')], at = rows.findLast((li) => +li.dataset.c < n);
  rows.forEach((li) => li.classList.toggle('on', li === at));
  // Keep the current move in view without moving the page.
  const box = $('sheet'); if (!at) box.scrollTo({ top: 0 }); else box.scrollTo({ top: at.offsetTop - box.clientHeight / 2 + at.offsetHeight / 2, behavior: calm.matches ? 'auto' : 'smooth' });
}
function paintCount(n, on, eight) {
  document.querySelectorAll('#sheet .later').forEach((li) => li.classList.remove('later'));
  const st = session.step;
  if (on) here = { eight, c: n - 1 };
  if (on && st.from !== st.to && st.phase !== 'preview' && st.phase !== 'fullrun') sheet(eight);
  lightSheet(on ? n : 0);
  $('num').textContent = n; $('num').className = on ? '' : 'lead';
  document.querySelectorAll('#beats li').forEach((li, i) => { li.className = !on || i >= n ? '' : i === n - 1 ? 'on hit' : 'on'; });
  // The room keeps time: the number lands and the light swells, hardest on count 1.
  const one = n === 1 || n === 5;
  move($('num'), [{ transform: `scale(${one ? 1.06 : 1.03})` }, { transform: 'scale(1)' }], 320);
  if (on) move($('flash'), [{ opacity: one ? 1 : 0.55 }, { opacity: 0 }], 620, 'ease-out');
  if (on) document.querySelectorAll('#timeline button').forEach((b, i) => b.classList.toggle('now', i === eight));
}

/** The one way anything changes the lesson. */
function act(action, args = {}) {
  if (!session) return { ok: false, message: 'No lesson is running.' };
  const r = session.dispatch(action, args);
  if (r.ok) closeTalk(false); // refused: the conversation goes on
  if (!r.ok) say(r.message);
  else if (r.moved) runner.start();
  else if (r.restart) { caption(); runner.start({ talk: action === 'focus' || action === 'set_speed' }); }
  else if (action === 'pause') { runner.stop(); paint(); say('Take your time.'); }
  return r;
}
document.querySelectorAll('[data-do]').forEach((b) => { b.onclick = () => { counter.unlock(); act(b.dataset.do); }; });
document.querySelectorAll('[data-focus]').forEach((b) => { b.onclick = () => act('focus', { part: session.focus === b.dataset.focus ? 'full' : b.dataset.focus }); });
$('pause').onclick = () => act(session.paused ? 'resume' : 'pause');
$('edit').onclick = () => { closeTalk(false); runner.stop(); live?.close(); setup(); };
$('mirror').onchange = (e) => {
  player.mirror?.(e.target.checked);
  // Left and right follow the picture.
  routine.eights.forEach((m) => { m.name = flip(m.name); m.cue = flip(m.cue); });
  if (!session.paused) runner.start();
};
$('nudge').oninput = (e) => { counter.nudge = e.target.value / 1000; $('nudgeOut').textContent = `${e.target.value} ms`; store.write({ nudge: +e.target.value }); };

function setListening(on) { listening = on; $('listen').querySelector('span').textContent = on ? 'Listening' : 'Hands-free'; $('listen').setAttribute('aria-pressed', on); }
$('listen').hidden = !CommandListener.canListen();
$('listen').onclick = () => {
  if (listening) { ears.stopListening(); return setListening(false); }
  setListening(ears.listen(routine.sections.map((s) => s.name)));
  if (listening) say('Say next, again or slower. Say "coach" to ask a question.');
};

// Talking to the coach. With the server set up this is a real conversation;
// without it, the browser hears the question and answers.js looks it up.
const API = /(^|\.)janetlee\.me$/.test(location.hostname) ? 'https://janetcl--eight-count-live.us-east.modal.run' : '';
let config = {}, here = {}, talking = null; // here: the last move shown. talking: { resume, stop, answered }
fetch(`${API}/api/config`).then((r) => (r.ok ? r.json() : {})).then((c) => { config = c; }).catch(() => {});
function askPin() {
  return new Promise((ok) => { const d = $('pinBox'); $('pin').value = ''; d.onclose = () => ok(d.returnValue === 'ok' ? $('pin').value : null); d.returnValue = ''; d.showModal(); });
}
const TALK = { connecting: 'Connecting…', listening: 'I\'m listening', thinking: 'One moment…', talking: 'Coach', ready: 'Tap the mic to ask' };
function talkState(name, words) { $('talk').dataset.talk = name; $('talkState').textContent = words || TALK[name]; $('mic').setAttribute('aria-label', name === 'listening' ? 'Stop listening' : 'Tap to speak'); }

function openTalk() {
  if (!session || talking) return;
  const me = (talking = { resume: !session.paused && session.step.phase !== 'recap', wasListening: listening });
  counter.unlock();
  runner.stop(); ears.stopListening();
  $('talk').hidden = false; $('nav').hidden = true; $('heard').textContent = $('reply').textContent = '';
  $('chips').replaceChildren(...suggestions(session, here).map((q) => { const b = document.createElement('button'); b.textContent = q; b.onclick = () => put(q); return b; }));
  $('talkNote').textContent = config.live ? '' : 'I can tell you what is on a count, which arm or foot, and how to do a move.';
  $('mic').focus({ preventScroll: true });
  listenNow(me);
}
/** Back to the lesson. resume: carry on from this step. */
function closeTalk(resume = true) {
  const me = talking; if (!me) return;
  talking = null; me.stop?.(); live?.rest(); coach.hush();
  $('talk').hidden = true; $('nav').hidden = false;
  if (me.wasListening && session) setListening(ears.listen(routine.sections.map((s) => s.name)));
  if (resume && me.resume) runner.start({ talk: false });
}
const chime = (up) => { const t = counter.ctx.currentTime; counter.tone(up ? 660 : 520, t, 0.09, 0.12); counter.tone(up ? 880 : 440, t + 0.09, 0.12, 0.12); };

async function listenNow(me) {
  me.stop?.(); me.stop = null; coach.hush();
  if (config.live && !me.offline) {
    try { await goLive(me); if (talking !== me) return live?.rest(); chime(true); live.listen(); return; }
    catch (e) { if (talking !== me) return; me.offline = true; $('talkNote').textContent = `${e.name === 'NotAllowedError' ? 'The microphone is blocked for this page.' : e.message} Using the basic coach instead.`; }
  }
  $('heard').textContent = ''; talkState('listening'); chime(true);
  me.stop = hearOnce({
    onText: (t, final) => { if (talking !== me) return; $('heard').textContent = `“${t}”`; if (final) reply(me, t); },
    onEnd: (why) => {
      if (talking !== me) return;
      if (why === 'silence' && me.answered && me.resume) return closeTalk();
      talkState('ready', { unsupported: 'This browser cannot listen. Pick a question.', blocked: 'The microphone is blocked. Allow it for this page, or pick a question.', silence: 'I didn\'t hear you. Tap the mic to try again.' }[why]);
    },
  });
}
/** A question from a button. */
function put(q) {
  const me = talking; me.stop?.(); me.stop = null; coach.hush();
  $('heard').textContent = `“${q}”`; $('reply').textContent = '';
  if (live && !me.offline) live.askText(q); else reply(me, q);
}
async function reply(me, text) {
  me.stop = null;
  const a = answer(text, session, here), shown = a.lines.join(' ').replace(/([^.!?,]) (?=On \d)/g, '$1. ');
  $('reply').textContent = shown;
  if (a.lines.length) { talkState('talking'); await coach.say(a.lines); }
  if (talking !== me) return;
  if (a.action) { const r = act(a.action, a.args); if (!r.ok) say(r.message); return; }
  me.answered = !a.unknown;
  listenNow(me);
}
async function goLive(me) {
  if (live) return;
  talkState('connecting');
  const kept = store.read().pin, pin = !config.pin ? '' : kept || await askPin();
  if (pin === null) throw new Error('No PIN given.');
  const c = new LiveCoach({
    api: API, model: config.models[0], budget: BUDGET, voice: VOICES.find((v) => v.id === coach.id).male ? 'cedar' : 'marin', describe: () => session.describe(here),
    onAction: (a, args) => { const r = act(a, args); return { ok: r.ok, message: r.message }; },
    onWords: (t) => { $('reply').textContent = t; },
    onCost: (d) => { if (talking) $('talkNote').textContent = `Live coach: $${d.toFixed(2)} so far`; },
    onState: (s) => { if (!talking) return; if (s === 'quiet') { if (talking.resume) closeTalk(); else talkState('ready'); } else { if (s === 'thinking') { talking.answered = true; $('reply').textContent = ''; } talkState(s); } },
    onEnd: (why) => { if (live !== c) return; live = null; if (talking) { talking.offline = true; $('talkNote').textContent = why || ''; talkState('ready'); } else if (why) say(why); },
  });
  try { await c.connect(pin); } catch (e) { c.close(); if (e.status === 401) store.write({ pin: undefined }); throw e; }
  if (config.pin) store.write({ pin });
  if (!session) return c.close();
  live = c;
}
$('ask').onclick = openTalk;
$('talkDone').onclick = () => closeTalk();
$('mic').onclick = () => {
  const me = talking; if (!me) return;
  if ($('talk').dataset.talk === 'listening') { me.stop?.(); me.stop = null; if (live) { const r = me.resume; me.resume = false; live.rest(); me.resume = r; } talkState('ready'); } else listenNow(me);
};
addEventListener('keydown', (e) => { if (e.key === 'Escape' && talking && !$('pinBox').open) closeTalk(); });

document.addEventListener('visibilitychange', () => { if (document.hidden && session && (talking || !session.paused)) act('pause'); });
home();
