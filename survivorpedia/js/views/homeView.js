import { SEASONS, ERAS } from '../data/seasons.js';
import { SEASON_PALETTES } from '../data/palettes.js';
import { FUN_FACTS, RECORDS } from '../data/facts.js';
import { TRIVIA_QUESTIONS } from '../data/trivia.js';
import { icon } from '../utils/icons.js';
import { audio } from '../utils/audio.js';

const QUICK_FILTERS = [
  { id: 'all', label: 'All 50' },
  { id: 'old-school', label: 'S1–S10' },
  { id: 'golden', label: 'S11–S20' },
  { id: 'experimental', label: 'S21–S30' },
  { id: 'big-moves', label: 'S31–S40' },
  { id: 'new-era', label: 'New Era & 50' },
  { id: 'outside-fiji', label: 'Outside Fiji' },
  { id: 'unanimous', label: 'Unanimous / Perfect' }
];

function isUnanimous(s) {
  return s.badges.some(b => /unanimous|perfect/i.test(b)) || s.vote === '10–0–0' || s.vote === '9–0–0' || s.vote === '8–0–0' || s.vote === '7–0';
}

export function renderHomeView(container, app) {
  const state = {
    filter: 'all',
    viewMode: 'posters', // 'posters' | 'table'
    dykOffset: 0,
    quizIdx: Math.floor(Math.random() * TRIVIA_QUESTIONS.length),
    quizPicked: null
  };

  function getFiltered() {
    return SEASONS.filter(s => {
      if (state.filter === 'all') return true;
      if (state.filter === 'outside-fiji') return s.region !== 'fiji';
      if (state.filter === 'unanimous') return isUnanimous(s);
      return s.era === state.filter;
    });
  }

  function renderSeasonBrowser(list) {
    if (state.viewMode === 'table') {
      return `
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Season</th>
                <th>Year</th>
                <th>Location</th>
                <th>Days</th>
                <th>Sole Survivor</th>
                <th>Vote</th>
              </tr>
            </thead>
            <tbody>
              ${list.map(s => {
                const pal = SEASON_PALETTES[s.num] || { c1: '#64748b', c2: '#334155' };
                return `
                  <tr data-open-season="${s.num}">
                    <td style="font-family:var(--font-mono);font-size:0.74rem;"><span class="swatch-dot" style="background:${pal.c1};"></span>${s.num}</td>
                    <td><strong style="color:var(--link);">${s.title}</strong></td>
                    <td style="font-family:var(--font-mono);font-size:0.74rem;">${s.year}</td>
                    <td>${s.location}</td>
                    <td style="font-family:var(--font-mono);font-size:0.74rem;">${s.days}d</td>
                    <td><strong>${s.winner}</strong></td>
                    <td><span class="vote-pill">${s.vote}</span></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    return `
      <div class="poster-grid">
        ${list.map(s => {
          const pal = SEASON_PALETTES[s.num] || { c1: '#334155', c2: '#0f172a' };
          return `
            <button class="season-poster" data-open-season="${s.num}" title="Open Season ${s.num}: ${s.title} Wiki Page">
              <div class="poster-art" style="background:linear-gradient(135deg, ${pal.c1} 0%, ${pal.c2} 100%);">
                <div class="poster-top">
                  <span>S${String(s.num).padStart(2, '0')}</span>
                  <span>${s.year}</span>
                </div>
                <div class="poster-title">${s.title}</div>
              </div>
              <div class="poster-meta">
                <div class="poster-winner">${s.winner}</div>
                <div class="poster-sub">
                  <span>${s.location.split(',')[0]}</span>
                  <span class="vote-pill">${s.vote}</span>
                </div>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function render() {
    const list = getFiltered();
    const dykSlice = [0, 1, 2].map(i => FUN_FACTS[(state.dykOffset + i) % FUN_FACTS.length]);
    const q = TRIVIA_QUESTIONS[state.quizIdx];

    container.innerHTML = `
      <!-- Compact Wiki Welcome Bar -->
      <div class="wiki-welcome-bar">
        <div class="wiki-welcome-text">
          <h1>Survivorpedia</h1>
          <p>All 50 US seasons, winners, fun facts, trivia, and a mini season simulator.</p>
        </div>
        <div class="wiki-welcome-actions">
          <button class="btn" id="random-season-btn">${icon('shuffle', 14)} Random Season</button>
          <button class="btn btn-teal" data-jump="challenges">${icon('trophy', 14)} Challenges</button>
          <button class="btn btn-blue" data-jump="trivia">${icon('flame', 14)} Trivia</button>
          <button class="btn btn-primary" data-jump="play">${icon('compass', 14)} Simulator</button>
        </div>
      </div>

      <!-- Two-Column Wikipedia / Letterboxd Main Page -->
      <div class="wiki-home-grid">
        <!-- Main Column: 50-Season Poster Wall / Wiki Index -->
        <div>
          <section class="wiki-box">
            <div class="wiki-box-head">
              <h2 class="wiki-box-title">${icon('grid', 15)} All 50 Seasons Directory <span style="font-weight:500;color:var(--text-3);">(${list.length} shown)</span></h2>
              <div class="seg-toggle" role="group" aria-label="View mode">
                <button class="${state.viewMode === 'posters' ? 'active' : ''}" data-view="posters">${icon('grid', 13)} Posters</button>
                <button class="${state.viewMode === 'table' ? 'active' : ''}" data-view="table">${icon('table', 13)} Wiki Table</button>
              </div>
            </div>
            <div class="wiki-box-body">
              <div class="pill-strip" style="margin-bottom:0.85rem;">
                ${QUICK_FILTERS.map(f => `
                  <button class="chip ${state.filter === f.id ? 'active' : ''}" data-filter="${f.id}">${f.label}</button>
                `).join('')}
              </div>
              ${renderSeasonBrowser(list)}
            </div>
          </section>
        </div>

        <!-- Right Wiki Sidebar: Did You Know, Quick Trivia, Simulator Card, Records -->
        <aside>
          <!-- Did You Know? -->
          <section class="wiki-box">
            <div class="wiki-box-head">
              <h2 class="wiki-box-title">${icon('book', 14)} Did you know…</h2>
              <button class="btn btn-xs" id="shuffle-dyk-btn">${icon('shuffle', 12)} Shuffle</button>
            </div>
            <div class="wiki-box-body">
              <ul class="dyk-list">
                ${dykSlice.map(f => `
                  <li>
                    <strong>${f.title}</strong> (${f.season}) — ${f.body}
                  </li>
                `).join('')}
              </ul>
              <div style="margin-top:0.75rem;padding-top:0.6rem;border-top:1px solid var(--border-light);display:flex;justify-content:space-between;font-size:0.78rem;">
                <button class="wiki-link" data-jump="vault">Browse all ${FUN_FACTS.length} facts →</button>
                <button class="wiki-link" data-jump="viz">See visual charts →</button>
              </div>
            </div>
          </section>

          <!-- Instant Sidebar Trivia Question -->
          <section class="wiki-box">
            <div class="wiki-box-head">
              <h2 class="wiki-box-title">${icon('flame', 14)} Quick Trivia</h2>
              <span style="font-family:var(--font-mono);font-size:0.68rem;color:var(--text-3);">${q.difficulty}</span>
            </div>
            <div class="wiki-box-body">
              <p style="margin:0 0 0.65rem;font-size:0.84rem;font-weight:600;color:var(--text);">${q.question}</p>
              <div>
                ${q.options.map((opt, idx) => {
                  let cls = '';
                  if (state.quizPicked !== null) {
                    if (idx === q.answer) cls = 'correct';
                    else if (idx === state.quizPicked) cls = 'wrong';
                  }
                  return `
                    <button class="mini-quiz-opt ${cls}" data-mini-opt="${idx}" ${state.quizPicked !== null ? 'disabled' : ''}>
                      ${opt}
                    </button>
                  `;
                }).join('')}
              </div>
              ${state.quizPicked !== null ? `
                <div style="font-size:0.77rem;color:var(--text-2);background:var(--surface-2);padding:0.5rem 0.6rem;border-radius:4px;margin:0.5rem 0;">
                  <strong>${state.quizPicked === q.answer ? 'Correct!' : 'Not quite.'}</strong> ${q.fact}
                </div>
              ` : ''}
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:0.5rem;">
                <button class="btn btn-xs" id="next-mini-q">Another Question</button>
                <button class="wiki-link" style="font-size:0.78rem;" data-jump="trivia">Full Trivia Mode →</button>
              </div>
            </div>
          </section>

          <!-- Survivor Challenge Minigames Box -->
          <section class="wiki-box">
            <div class="wiki-box-head">
              <h2 class="wiki-box-title">${icon('trophy', 14)} Challenge Minigames</h2>
            </div>
            <div class="wiki-box-body">
              <p style="margin:0 0 0.7rem;font-size:0.81rem;color:var(--text-2);">
                Test your reflexes and memory on 4 real Survivor challenge games: <strong>Simmotion</strong>, <strong>Tribal Slide Puzzle</strong>, <strong>Final 4 Fire-Making</strong>, and <strong>Memory Totem</strong>.
              </p>
              <button class="btn btn-teal" style="width:100%;" data-jump="challenges">Play Challenges →</button>
            </div>
          </section>

          <!-- Fake Survivor Simulator Launch Box -->
          <section class="wiki-box">
            <div class="wiki-box-head">
              <h2 class="wiki-box-title">${icon('compass', 14)} Fake Survivor Simulator</h2>
            </div>
            <div class="wiki-box-body">
              <p style="margin:0 0 0.7rem;font-size:0.81rem;color:var(--text-2);">
                Play an 8-person merge against 7 AI players with idol hunts, immunity challenges, Tribal Council votes, and a live voting chart.
              </p>
              <button class="btn btn-primary" style="width:100%;" data-jump="play">Launch Season Simulator →</button>
            </div>
          </section>

          <!-- All-Time Records Key-Value Box -->
          <section class="wiki-box">
            <div class="wiki-box-head">
              <h2 class="wiki-box-title">${icon('trophy', 14)} All-Time Records</h2>
            </div>
            <div class="wiki-box-body" style="padding:0.35rem 0.95rem;">
              <div class="kv-list">
                ${RECORDS.slice(0, 6).map(r => `
                  <div class="kv-row">
                    <span class="kv-k">${r.title}</span>
                    <span class="kv-v">${r.holder.split(' (')[0]} (${r.metric})</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>
        </aside>
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    container.querySelectorAll('[data-filter]').forEach(btn => {
      btn.addEventListener('click', () => { state.filter = btn.dataset.filter; render(); });
    });

    container.querySelectorAll('[data-view]').forEach(btn => {
      btn.addEventListener('click', () => { state.viewMode = btn.dataset.view; render(); });
    });

    container.querySelectorAll('[data-open-season]').forEach(el => {
      el.addEventListener('click', () => {
        audio.playDrum(120, 0.1);
        app.openSeasonPage(Number(el.dataset.openSeason));
      });
    });

    container.querySelectorAll('[data-jump]').forEach(el => {
      el.addEventListener('click', () => app.navigate(el.dataset.jump));
    });

    container.querySelector('#random-season-btn')?.addEventListener('click', () => {
      const rand = SEASONS[Math.floor(Math.random() * SEASONS.length)];
      audio.playDrum(115, 0.12);
      app.openSeasonPage(rand.num);
    });

    container.querySelector('#shuffle-dyk-btn')?.addEventListener('click', () => {
      state.dykOffset = (state.dykOffset + 3) % FUN_FACTS.length;
      render();
    });

    container.querySelectorAll('[data-mini-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.quizPicked = Number(btn.dataset.miniOpt);
        const q = TRIVIA_QUESTIONS[state.quizIdx];
        if (state.quizPicked === q.answer) audio.playChime();
        else audio.playSnuff();
        render();
      });
    });

    container.querySelector('#next-mini-q')?.addEventListener('click', () => {
      state.quizIdx = (state.quizIdx + 1) % TRIVIA_QUESTIONS.length;
      state.quizPicked = null;
      render();
    });
  }

  render();
}
