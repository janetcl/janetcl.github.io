import { SEASONS } from '../data/seasons.js';
import { SEASON_PALETTES } from '../data/palettes.js';
import { SEASON_LOGOS } from '../data/seasonLogos.js';
import { getPlayerPhoto, PLAYER_PHOTOS } from '../data/playerPhotos.js';
import { FUN_FACTS, RECORDS } from '../data/facts.js';
import { TRIVIA_QUESTIONS } from '../data/trivia.js';
import { icon } from '../utils/icons.js';
import { audio } from '../utils/audio.js';

const QUICK_FILTERS = [
  { id: 'all', label: 'All 50' },
  { id: 'favorites', label: '★ Favorites' },
  { id: 'old-school', label: 'S1–S10' },
  { id: 'golden', label: 'S11–S20' },
  { id: 'experimental', label: 'S21–S30' },
  { id: 'big-moves', label: 'S31–S40' },
  { id: 'new-era', label: 'New Era & 50' },
  { id: 'outside-fiji', label: 'Outside Fiji' },
  { id: 'unanimous', label: 'Unanimous / Perfect' }
];

const FUN_QUOTES = [
  { quote: '“Queen stays queen. Adios.”', who: 'Sandra Diaz-Twine', season: 'S20 Heroes vs. Villains', photo: PLAYER_PHOTOS['sandra-diaz-twine'] },
  { quote: '“It’s a f***ing stick!”', who: 'Eliza Orlins (about Ozzy’s fake idol)', season: 'S16 Micronesia', photo: PLAYER_PHOTOS['ozzy-lusth'] },
  { quote: '“I can get loud too, what the f***!”', who: 'Sandra Diaz-Twine', season: 'S7 Pearl Islands', photo: PLAYER_PHOTOS['sandra-diaz-twine'] },
  { quote: '“Come on in! Wanna know what you’re playing for?”', who: 'Jeff Probst', season: 'Seasons 1–50', photo: PLAYER_PHOTOS['jeff-probst'] },
  { quote: '“I’m against you, Russell.”', who: 'Sandra Diaz-Twine', season: 'S20 Heroes vs. Villains', photo: PLAYER_PHOTOS['sandra-diaz-twine'] },
  { quote: '“I’m going to burn the shelter down if I have to, baby — Spy Shack!”', who: 'Tony Vlachos', season: 'S28 Cagayan', photo: PLAYER_PHOTOS['tony-vlachos'] },
  { quote: '“You have to get off the couch and actually do it.”', who: 'Cirie Fields', season: 'S12 Panama', photo: PLAYER_PHOTOS['cirie-fields'] },
  { quote: '“Black Widow Brigade strikes again.”', who: 'Parvati Shallow', season: 'S16 Micronesia', photo: PLAYER_PHOTOS['parvati-shallow'] }
];

function isUnanimous(s) {
  return s.badges.some(b => /unanimous|perfect/i.test(b)) || s.vote === '10–0–0' || s.vote === '9–0–0' || s.vote === '8–0–0' || s.vote === '7–0';
}

export function renderHomeView(container, app) {
  let favSeasons = JSON.parse(localStorage.getItem('sp_fav_seasons') || '[16,20,28]');
  const state = {
    filter: 'all',
    viewMode: 'posters',
    dykOffset: 0,
    quoteIdx: Math.floor(Math.random() * FUN_QUOTES.length),
    quizIdx: Math.floor(Math.random() * TRIVIA_QUESTIONS.length),
    quizPicked: null
  };

  function toggleFav(num) {
    if (favSeasons.includes(num)) {
      favSeasons = favSeasons.filter(x => x !== num);
    } else {
      favSeasons.push(num);
      audio.playChime();
    }
    localStorage.setItem('sp_fav_seasons', JSON.stringify(favSeasons));
    render();
  }

  function getFiltered() {
    return SEASONS.filter(s => {
      if (state.filter === 'all') return true;
      if (state.filter === 'favorites') return favSeasons.includes(s.num);
      if (state.filter === 'outside-fiji') return s.region !== 'fiji';
      if (state.filter === 'unanimous') return isUnanimous(s);
      return s.era === state.filter;
    });
  }

  function renderSeasonBrowser(list) {
    if (list.length === 0) {
      return `<p style="text-align:center;color:var(--text-3);padding:1.5rem 0;">No favorite seasons starred yet — click the ★ on any season card to add it here!</p>`;
    }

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
                const photo = getPlayerPhoto(s.winner);
                return `
                  <tr data-open-season="${s.num}">
                    <td style="font-family:var(--font-mono);font-size:0.74rem;"><span class="swatch-dot" style="background:${pal.c1};"></span>${s.num}</td>
                    <td><strong style="color:var(--link);">${s.title}</strong></td>
                    <td style="font-family:var(--font-mono);font-size:0.74rem;">${s.year}</td>
                    <td>${s.location}</td>
                    <td style="font-family:var(--font-mono);font-size:0.74rem;">${s.days}d</td>
                    <td>
                      <span style="display:inline-flex;align-items:center;gap:0.45rem;">
                        ${photo ? `<img src="${photo}" alt="${s.winner}" class="mini-avatar" loading="lazy" />` : ''}
                        <strong>${s.winner}</strong>
                      </span>
                    </td>
                    <td><span class="vote-pill">${s.vote}</span></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    if (state.viewMode === 'logos') {
      return `
        <div class="poster-grid">
          ${list.map(s => {
            const pal = SEASON_PALETTES[s.num] || { c1: '#334155', c2: '#0f172a' };
            const logo = SEASON_LOGOS[String(s.num)];
            const photo = getPlayerPhoto(s.winner);
            const isFav = favSeasons.includes(s.num);
            return `
              <div class="season-poster" data-open-season="${s.num}" role="button" tabindex="0" title="Open Season ${s.num}: ${s.title} Wiki Page">
                <div class="logo-gallery-head" style="background:linear-gradient(135deg, ${pal.c1} 0%, ${pal.c2} 100%);">
                  ${logo ? `<img src="${logo}" alt="Survivor: ${s.title} logo" class="logo-gallery-img" loading="lazy" />` : `<div class="poster-title">${s.title}</div>`}
                  <button class="poster-fav-btn ${isFav ? 'active' : ''}" data-fav="${s.num}" title="${isFav ? 'Remove from favorites' : 'Star as favorite season'}" aria-label="Favorite Season ${s.num}">★</button>
                </div>
                <div class="poster-meta">
                  <div style="display:flex;align-items:center;gap:0.4rem;">
                    ${photo ? `<img src="${photo}" alt="${s.winner}" class="mini-avatar" loading="lazy" />` : ''}
                    <div style="min-width:0;">
                      <div class="poster-winner">${s.winner}</div>
                      <div style="font-size:0.68rem;color:var(--text-3);">S${String(s.num).padStart(2, '0')} · ${s.year} · ${s.vote}</div>
                    </div>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    return `
      <div class="poster-grid">
        ${list.map(s => {
          const pal = SEASON_PALETTES[s.num] || { c1: '#334155', c2: '#0f172a' };
          const photo = getPlayerPhoto(s.winner);
          const logo = SEASON_LOGOS[String(s.num)];
          const isFav = favSeasons.includes(s.num);
          return `
            <div class="season-poster" data-open-season="${s.num}" role="button" tabindex="0" title="Open Season ${s.num}: ${s.title} Wiki Page">
              <div class="poster-photo-wrap" style="--c1:${pal.c1};--c2:${pal.c2};">
                ${photo
                  ? `<img src="${photo}" alt="${s.winner}, winner of Survivor: ${s.title}" class="poster-photo" loading="lazy" />`
                  : `<div class="poster-fallback" style="background:linear-gradient(135deg,${pal.c1},${pal.c2});"></div>`}
                <div class="poster-buff-bar" style="background:linear-gradient(90deg, ${pal.c1}, ${pal.c2});"></div>
                ${logo ? `<img src="${logo}" alt="" class="poster-logo-badge" loading="lazy" />` : ''}
                <button class="poster-fav-btn ${isFav ? 'active' : ''}" data-fav="${s.num}" title="${isFav ? 'Remove from favorites' : 'Star as favorite season'}" aria-label="Favorite Season ${s.num}">★</button>
                <div class="poster-photo-scrim">
                  <div class="poster-scrim-num">S${String(s.num).padStart(2, '0')} · ${s.year}</div>
                  <div class="poster-title">${s.title}</div>
                </div>
              </div>
              <div class="poster-meta">
                <div class="poster-winner">${s.winner}</div>
                <div class="poster-sub">
                  <span>${s.badges[0] || s.location.split(',')[0]}</span>
                  <span class="vote-pill">${s.vote}</span>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function render() {
    const list = getFiltered();
    const dykSlice = [0, 1, 2].map(i => FUN_FACTS[(state.dykOffset + i) % FUN_FACTS.length]);
    const q = TRIVIA_QUESTIONS[state.quizIdx];
    const fq = FUN_QUOTES[state.quoteIdx];

    container.innerHTML = `
      <!-- Playful Quote & Quick Launch Strip -->
      <div class="wiki-welcome-bar">
        <div class="quote-strip-left">
          <img src="${fq.photo}" alt="${fq.who}" class="quote-avatar" />
          <div class="wiki-welcome-text">
            <h1>${fq.quote}</h1>
            <p><strong>${fq.who}</strong> · ${fq.season} · <button class="wiki-link" id="next-quote-btn">Next quote ↻</button></p>
          </div>
        </div>
        <div class="wiki-welcome-actions">
          <button class="btn" id="random-season-btn">${icon('shuffle', 14)} Random Season</button>
          <button class="btn btn-teal" data-jump="challenges">${icon('trophy', 14)} Minigames</button>
          <button class="btn btn-blue" data-jump="trivia">${icon('flame', 14)} Trivia</button>
          <button class="btn btn-primary" data-jump="play">${icon('compass', 14)} Play Sim</button>
        </div>
      </div>

      <!-- Two-Column Main Page -->
      <div class="wiki-home-grid">
        <!-- Main Column: 50-Season Castaway Photo Wall -->
        <div>
          <section class="wiki-box">
            <div class="wiki-box-head">
              <h2 class="wiki-box-title">${icon('grid', 15)} All 50 Seasons &amp; Sole Survivors <span style="font-weight:500;color:var(--text-3);">(${list.length})</span></h2>
              <div class="seg-toggle" role="group" aria-label="View mode">
                <button class="${state.viewMode === 'posters' ? 'active' : ''}" data-view="posters">${icon('grid', 13)} Winners</button>
                <button class="${state.viewMode === 'logos' ? 'active' : ''}" data-view="logos">${icon('award', 13)} Logos</button>
                <button class="${state.viewMode === 'table' ? 'active' : ''}" data-view="table">${icon('table', 13)} Table</button>
              </div>
            </div>
            <div class="wiki-box-body">
              <div class="pill-strip" style="margin-bottom:0.85rem;">
                ${QUICK_FILTERS.map(f => `
                  <button class="chip ${state.filter === f.id ? 'active' : ''}" data-filter="${f.id}">
                    ${f.id === 'favorites' ? `★ Favorites (${favSeasons.length})` : f.label}
                  </button>
                `).join('')}
              </div>
              ${renderSeasonBrowser(list)}
            </div>
          </section>
        </div>

        <!-- Right Sidebar -->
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
                <button class="wiki-link" data-jump="vault">All ${FUN_FACTS.length} fun facts →</button>
                <button class="wiki-link" data-jump="viz">Maps &amp; charts →</button>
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
                Play <strong>Survivor Connections</strong> (4×4 word puzzle), <strong>Simmotion</strong>, <strong>Idol Mosaic Puzzle</strong>, <strong>Final 4 Fire-Making</strong>, and <strong>Memory Totem</strong>.
              </p>
              <button class="btn btn-teal" style="width:100%;" data-jump="challenges">Play Challenges →</button>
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
                <button class="wiki-link" style="font-size:0.78rem;" data-jump="trivia">Full Trivia →</button>
              </div>
            </div>
          </section>

          <!-- Play Against Legends Simulator Launch Box -->
          <section class="wiki-box">
            <div class="wiki-box-head">
              <h2 class="wiki-box-title">${icon('compass', 14)} Play Against Legends</h2>
            </div>
            <div class="wiki-box-body">
              <div class="legend-face-row" style="margin-bottom:0.65rem;">
                ${['parvati-shallow', 'tony-vlachos', 'sandra-diaz-twine', 'rob-mariano', 'cirie-fields', 'ozzy-lusth', 'aubry-bracco'].map(slug =>
                  `<img src="${PLAYER_PHOTOS[slug]}" alt="" class="stacked-face" loading="lazy" />`
                ).join('')}
              </div>
              <p style="margin:0 0 0.7rem;font-size:0.81rem;color:var(--text-2);">
                Drop into a Final 8 merge against Parvati, Tony, Sandra, Boston Rob, Cirie, Ozzy, and Aubry with a live voting chart.
              </p>
              <button class="btn btn-primary" style="width:100%;" data-jump="play">Play Merge Simulator →</button>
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
    container.querySelector('#next-quote-btn')?.addEventListener('click', () => {
      state.quoteIdx = (state.quoteIdx + 1) % FUN_QUOTES.length;
      render();
    });

    container.querySelectorAll('[data-filter]').forEach(btn => {
      btn.addEventListener('click', () => { state.filter = btn.dataset.filter; render(); });
    });

    container.querySelectorAll('[data-view]').forEach(btn => {
      btn.addEventListener('click', () => { state.viewMode = btn.dataset.view; render(); });
    });

    container.querySelectorAll('[data-fav]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        toggleFav(Number(btn.dataset.fav));
      });
    });

    container.querySelectorAll('[data-open-season]').forEach(el => {
      const open = () => {
        audio.playDrum(120, 0.1);
        app.openSeasonPage(Number(el.dataset.openSeason));
      };
      el.addEventListener('click', open);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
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
