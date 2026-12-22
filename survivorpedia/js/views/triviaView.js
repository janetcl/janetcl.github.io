import { TRIVIA_QUESTIONS } from '../data/trivia.js';
import { icon } from '../utils/icons.js';
import { audio } from '../utils/audio.js';

const CATEGORIES = ['All Categories', 'Classic Seasons', 'Idols & Twists', 'Legendary Players', 'Tribal Council History', 'Records & Numbers', 'New Era & 50'];
const DIFFICULTIES = ['All Levels', 'Castaway', 'Superfan', 'Jeff Probst Mode'];

function getPlacementRank(correct, total, torchesLeft) {
  if (torchesLeft === 0 && correct <= 2) return { title: 'First Boot (18th)', msg: 'Snuffed on Day 3 — review the Wiki and jump back in!' };
  const pct = total > 0 ? correct / total : 0;
  if (pct >= 0.92 && torchesLeft > 0) return { title: 'Sole Survivor (1st)', msg: 'Unanimous jury win! You crushed Tribal Trivia.' };
  if (pct >= 0.78) return { title: 'Runner-Up (2nd)', msg: 'Strong strategic run — just shy of the million!' };
  if (pct >= 0.62) return { title: 'Final 4 Fire-Making (4th)', msg: 'Deep endgame contender!' };
  if (pct >= 0.45) return { title: 'Jury Member (8th)', msg: 'Made the merge and earned a seat at Ponderosa.' };
  return { title: 'Pre-Merge Boot (14th)', msg: 'Caught in a tribe swap — give it another go!' };
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function renderTriviaView(container, app) {
  const state = {
    mode: 'playing', // Start IMMEDIATELY in a playable quiz — zero bloated setup hero!
    category: 'All Categories',
    difficulty: 'All Levels',
    questions: shuffle(TRIVIA_QUESTIONS).slice(0, 12),
    index: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    bestStreak: 0,
    torches: 3,
    answered: false,
    chosenIdx: null,
    eliminatedOpts: [],
    idolUsed: false,
    idolArmed: false,
    juryUsed: false,
    shotUsed: false,
    lastMsg: ''
  };

  function getPool() {
    return TRIVIA_QUESTIONS.filter(q => {
      if (state.category !== 'All Categories' && q.category !== state.category) return false;
      if (state.difficulty !== 'All Levels' && q.difficulty !== state.difficulty) return false;
      return true;
    });
  }

  function startRun() {
    const pool = getPool();
    if (pool.length === 0) {
      app.toast('No questions match that exact filter — try All Levels.');
      return;
    }
    state.questions = shuffle(pool).slice(0, Math.min(12, pool.length));
    state.index = 0;
    state.score = 0;
    state.correctCount = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.torches = 3;
    state.answered = false;
    state.chosenIdx = null;
    state.eliminatedOpts = [];
    state.idolUsed = false;
    state.idolArmed = false;
    state.juryUsed = false;
    state.shotUsed = false;
    state.lastMsg = '';
    state.mode = 'playing';
    audio.playDrum(110, 0.16);
    render();
  }

  function handleAnswer(optIdx) {
    if (state.answered) return;
    const q = state.questions[state.index];
    state.answered = true;
    state.chosenIdx = optIdx;

    if (optIdx === q.answer) {
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      state.correctCount += 1;
      const pts = (q.difficulty === 'Jeff Probst Mode' ? 200 : q.difficulty === 'Superfan' ? 150 : 100) + (state.streak - 1) * 35;
      state.score += pts;
      state.lastMsg = state.idolArmed
        ? `Correct (+${pts} pts)! Your armed Idol wasn’t needed and stays in your bag.`
        : `Correct! +${pts} pts (Streak: ${state.streak}×)`;
      state.idolArmed = false;
      audio.playChime();
    } else if (state.idolArmed) {
      state.idolArmed = false;
      state.idolUsed = true;
      state.lastMsg = 'Hidden Immunity Idol played! That wrong answer does NOT count — your torch stays lit.';
      audio.playIdol();
    } else {
      state.streak = 0;
      state.torches -= 1;
      state.lastMsg = state.torches > 0
        ? `Wrong answer — 1 torch snuffed (${state.torches} remaining).`
        : 'All three torches snuffed — the tribe has spoken.';
      audio.playSnuff();
    }
    render();
  }

  function nextQuestion() {
    if (state.torches <= 0 || state.index + 1 >= state.questions.length) {
      state.mode = 'summary';
      const rank = getPlacementRank(state.correctCount, state.questions.length, state.torches);
      const best = Number(localStorage.getItem('torchlight_trivia_best') || 0);
      if (state.score > best) localStorage.setItem('torchlight_trivia_best', String(state.score));
      app.updateBestRank(rank.title);
      render();
      return;
    }
    state.index += 1;
    state.answered = false;
    state.chosenIdx = null;
    state.eliminatedOpts = [];
    state.idolArmed = false;
    state.lastMsg = '';
    render();
  }

  function render() {
    const bestScore = Number(localStorage.getItem('torchlight_trivia_best') || 0);
    const q = state.questions[state.index];
    const letters = ['A', 'B', 'C', 'D'];

    container.innerHTML = `
      <div class="trivia-layout">
        <!-- Main Quiz Column -->
        <div>
          <div class="hud-strip">
            <div class="hud-item"><div class="hud-lbl">Score</div><div class="hud-num">${state.score}</div></div>
            <div class="hud-item"><div class="hud-lbl">Streak</div><div class="hud-num">${state.streak}×</div></div>
            <div class="hud-item"><div class="hud-lbl">Question</div><div class="hud-num">${Math.min(state.index + 1, state.questions.length)} / ${state.questions.length}</div></div>
            <div class="hud-item">
              <div class="hud-lbl">Torches</div>
              <div style="display:inline-flex;gap:0.25rem;margin-top:0.2rem;color:var(--accent);">
                ${[0, 1, 2].map(i => `<span style="opacity:${i < state.torches ? 1 : 0.2};">${icon('flame', 16)}</span>`).join('')}
              </div>
            </div>
          </div>

          ${state.mode === 'summary' ? (() => {
            const rank = getPlacementRank(state.correctCount, state.questions.length, state.torches);
            return `
              <section class="wiki-box">
                <div class="wiki-box-head"><h1 class="wiki-box-title">${icon('trophy', 15)} Tribal Trivia Results</h1></div>
                <div class="wiki-box-body" style="text-align:center;padding:2rem 1.25rem;">
                  <div style="font-size:0.75rem;font-family:var(--font-mono);color:var(--text-3);text-transform:uppercase;">Final Placement</div>
                  <h2 style="font-family:var(--font-wiki);font-size:1.85rem;margin:0.25rem 0 0.45rem;">${rank.title}</h2>
                  <p style="color:var(--text-2);margin:0 auto 1.25rem;max-width:46ch;">${rank.msg}</p>
                  <p style="font-family:var(--font-mono);font-size:0.84rem;margin:0 0 1.25rem;">
                    Score: <strong>${state.score}</strong> · Correct: <strong>${state.correctCount}/${state.questions.length}</strong> · Best Streak: <strong>${state.bestStreak}×</strong>
                  </p>
                  <div style="display:flex;gap:0.5rem;justify-content:center;flex-wrap:wrap;">
                    <button class="btn btn-primary" id="restart-quiz">${icon('refresh', 14)} Play Again</button>
                    <button class="btn" data-jump="play">${icon('compass', 14)} Try Season Simulator</button>
                  </div>
                </div>
              </section>
            `;
          })() : `
            <section class="wiki-box">
              <div class="wiki-box-head">
                <span class="fact-cat-badge">${q.category}</span>
                <span class="search-item-type">${q.difficulty}</span>
              </div>
              <div class="wiki-box-body" style="padding:1.25rem;">
                <h1 style="font-family:var(--font-wiki);font-size:1.35rem;line-height:1.32;margin:0 0 1rem;">${q.question}</h1>

                ${!state.answered && state.lastMsg ? `
                  <div style="padding:0.6rem 0.8rem;background:#fef2f2;border-left:3px solid var(--red);font-size:0.82rem;margin-bottom:0.85rem;">${state.lastMsg}</div>
                ` : ''}

                <div>
                  ${q.options.map((opt, idx) => {
                    let cls = '';
                    if (state.eliminatedOpts.includes(idx)) cls += ' eliminated';
                    if (state.answered) {
                      if (idx === q.answer) cls += ' correct';
                      else if (idx === state.chosenIdx) cls += ' wrong';
                    }
                    return `
                      <button class="quiz-option ${cls}" data-opt="${idx}" ${state.answered || state.eliminatedOpts.includes(idx) ? 'disabled' : ''}>
                        <span class="quiz-key">${letters[idx]}</span>
                        <span>${opt}</span>
                      </button>
                    `;
                  }).join('')}
                </div>

                ${state.answered ? `
                  <div style="margin-top:1rem;padding:0.85rem 1rem;background:var(--surface-2);border-left:3px solid var(--link);border-radius:0 4px 4px 0;">
                    <div style="font-weight:700;margin-bottom:0.25rem;">${state.lastMsg}</div>
                    <p style="margin:0 0 0.75rem;font-size:0.83rem;color:var(--text-2);">${q.fact}</p>
                    <button class="btn btn-blue" id="next-q-btn">
                      ${state.torches <= 0 || state.index + 1 >= state.questions.length ? 'See Final Placement' : 'Next Question'} ${icon('arrowRight', 13)}
                    </button>
                  </div>
                ` : ''}
              </div>
            </section>
          `}
        </div>

        <!-- Right Sidebar: Lifelines & Filter Settings -->
        <aside>
          <section class="wiki-box">
            <div class="wiki-box-head">
              <h2 class="wiki-box-title">${icon('shield', 14)} Advantages (Lifelines)</h2>
            </div>
            <div class="wiki-box-body" style="display:flex;flex-direction:column;gap:0.5rem;">
              <button class="btn ${state.idolArmed ? 'btn-primary' : ''}" id="ll-idol" style="justify-content:flex-start;" ${state.idolUsed || state.answered || state.mode !== 'playing' ? 'disabled' : ''}>
                ${icon('shield', 14)} ${state.idolArmed ? 'Idol ARMED (Cancel)' : 'Hidden Immunity Idol'}
              </button>
              <button class="btn" id="ll-jury" style="justify-content:flex-start;" ${state.juryUsed || state.answered || state.mode !== 'playing' ? 'disabled' : ''}>
                ${icon('users', 14)} Ask the Jury (50/50)
              </button>
              <button class="btn" id="ll-shot" style="justify-content:flex-start;" ${state.shotUsed || state.answered || state.mode !== 'playing' ? 'disabled' : ''}>
                ${icon('dice', 14)} Shot in the Dark (1-in-3 Safe)
              </button>
              <div style="font-size:0.75rem;color:var(--text-3);margin-top:0.25rem;">
                Personal Best: <strong>${bestScore} pts</strong>
              </div>
            </div>
          </section>

          <section class="wiki-box">
            <div class="wiki-box-head">
              <h2 class="wiki-box-title">${icon('grid', 14)} Customize Quiz Pool</h2>
            </div>
            <div class="wiki-box-body">
              <div style="font-size:0.73rem;font-weight:700;color:var(--text-3);margin-bottom:0.35rem;">CATEGORY</div>
              <div class="pill-strip" style="margin-bottom:0.85rem;">
                ${CATEGORIES.map(c => `<button class="chip ${state.category === c ? 'active' : ''}" data-t-cat="${c}">${c}</button>`).join('')}
              </div>
              <div style="font-size:0.73rem;font-weight:700;color:var(--text-3);margin-bottom:0.35rem;">DIFFICULTY</div>
              <div class="pill-strip" style="margin-bottom:0.85rem;">
                ${DIFFICULTIES.map(d => `<button class="chip ${state.difficulty === d ? 'active' : ''}" data-t-diff="${d}">${d}</button>`).join('')}
              </div>
              <button class="btn btn-primary" id="apply-quiz-btn" style="width:100%;">New Quiz (${Math.min(12, getPool().length)} Qs)</button>
            </div>
          </section>
        </aside>
      </div>
    `;

    container.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => handleAnswer(Number(b.dataset.opt))));
    container.querySelector('#next-q-btn')?.addEventListener('click', nextQuestion);
    container.querySelector('#restart-quiz')?.addEventListener('click', startRun);
    container.querySelector('#apply-quiz-btn')?.addEventListener('click', startRun);
    container.querySelectorAll('[data-t-cat]').forEach(b => b.addEventListener('click', () => { state.category = b.dataset.tCat; render(); }));
    container.querySelectorAll('[data-t-diff]').forEach(b => b.addEventListener('click', () => { state.difficulty = b.dataset.tDiff; render(); }));
    container.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => app.navigate(b.dataset.jump)));

    container.querySelector('#ll-idol')?.addEventListener('click', () => {
      state.idolArmed = !state.idolArmed;
      audio.playIdol();
      render();
    });
    container.querySelector('#ll-jury')?.addEventListener('click', () => {
      const wrong = q.options.map((_, i) => i).filter(i => i !== q.answer);
      state.eliminatedOpts = shuffle(wrong).slice(0, 2);
      state.juryUsed = true;
      audio.playDrum(135, 0.12);
      render();
    });
    container.querySelector('#ll-shot')?.addEventListener('click', () => {
      state.shotUsed = true;
      if (Math.random() < 0.34) {
        state.answered = true;
        state.correctCount += 1;
        state.score += 120;
        state.lastMsg = 'Shot in the Dark: SAFE! You survive this round and gain +120 pts.';
        audio.playIdol();
      } else {
        state.lastMsg = 'Shot in the Dark: NOT SAFE. You must answer this question to keep your torch lit.';
        audio.playSnuff();
      }
      render();
    });
  }

  render();
}
