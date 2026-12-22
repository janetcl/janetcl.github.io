import { SEASONS } from './data/seasons.js';
import { SEASON_LOGOS } from './data/seasonLogos.js';
import { FUN_FACTS } from './data/facts.js';
import { renderHomeView } from './views/homeView.js';
import { renderSeasonArticleView } from './views/seasonArticleView.js';
import { renderVizView } from './views/vizView.js';
import { renderVaultView } from './views/vaultView.js';
import { renderTriviaView } from './views/triviaView.js';
import { renderSimulatorView } from './views/simulatorView.js';
import { renderChallengesView } from './views/challengesView.js';
import { icon } from './utils/icons.js';
import { audio } from './utils/audio.js';

const mainEl = document.getElementById('app-main');
const toastContainer = document.getElementById('toast-container');
const soundToggleBtn = document.getElementById('sound-toggle');
const soundIcon = document.getElementById('sound-icon');
const bestRankEl = document.getElementById('nav-best-rank');
const searchInput = document.getElementById('global-search-input');
const searchResults = document.getElementById('global-search-results');

const app = {
  route: 'home',
  cleanupView: null,

  navigate(route) {
    if (this.cleanupView) {
      this.cleanupView();
      this.cleanupView = null;
    }
    this.route = route;
    document.querySelectorAll('.tab-btn').forEach(btn => {
      const active = btn.dataset.route === route;
      btn.classList.toggle('active', active);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (route === 'home') renderHomeView(mainEl, app);
    else if (route === 'viz') renderVizView(mainEl, app);
    else if (route === 'vault') renderVaultView(mainEl, app);
    else if (route === 'challenges') this.cleanupView = renderChallengesView(mainEl, app);
    else if (route === 'trivia') renderTriviaView(mainEl, app);
    else if (route === 'play') renderSimulatorView(mainEl, app);
  },

  openSeasonPage(seasonNum) {
    if (this.cleanupView) {
      this.cleanupView();
      this.cleanupView = null;
    }
    this.route = 'season';
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.route === 'home'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderSeasonArticleView(mainEl, app, seasonNum);
  },

  toast(message) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2400);
  },

  updateBestRank(rankTitle) {
    localStorage.setItem('torchlight_rank', rankTitle);
    bestRankEl.textContent = rankTitle.split(' (')[0];
  }
};

// Navigation Clicks
document.querySelectorAll('[data-route]').forEach(btn => {
  btn.addEventListener('click', () => {
    audio.playDrum(120, 0.08);
    app.navigate(btn.dataset.route);
  });
});

// Live Global Autocomplete Search (Seasons, Winners, Locations, Twists, Facts)
function runGlobalSearch(raw) {
  const q = raw.trim().toLowerCase();
  if (!q) {
    searchResults.classList.add('hidden');
    return;
  }

  const seasonMatches = SEASONS.filter(s =>
    `s${s.num} season ${s.num} ${s.title} ${s.winner} ${s.runnersUp} ${s.location} ${s.twist} ${s.badges.join(' ')}`.toLowerCase().includes(q)
  ).slice(0, 7);

  const factMatches = FUN_FACTS.filter(f =>
    `${f.title} ${f.season} ${f.body} ${f.cat}`.toLowerCase().includes(q)
  ).slice(0, 3);

  if (seasonMatches.length === 0 && factMatches.length === 0) {
    searchResults.innerHTML = `<div style="padding:0.75rem;font-size:0.8rem;color:var(--text-3);">No matching seasons, winners, or lore found for "${raw}".</div>`;
    searchResults.classList.remove('hidden');
    return;
  }

  searchResults.innerHTML = [
    ...seasonMatches.map(s => {
      const logo = SEASON_LOGOS[String(s.num)];
      return `
        <button class="search-item" data-pick-season="${s.num}">
          <div style="display:flex;align-items:center;gap:0.55rem;min-width:0;">
            ${logo ? `<img src="${logo}" alt="" class="search-logo-thumb" />` : ''}
            <div style="min-width:0;">
              <div class="search-item-title">S${s.num}: ${s.title} (${s.year})</div>
              <div class="search-item-sub">Winner: ${s.winner} · ${s.location}</div>
            </div>
          </div>
          <span class="search-item-type">Season</span>
        </button>
      `;
    }),
    ...factMatches.map(f => `
      <button class="search-item" data-pick-vault="1">
        <div>
          <div class="search-item-title">${f.title}</div>
          <div class="search-item-sub">${f.season} · ${f.cat}</div>
        </div>
        <span class="search-item-type">Lore</span>
      </button>
    `)
  ].join('');

  searchResults.classList.remove('hidden');

  searchResults.querySelectorAll('[data-pick-season]').forEach(btn => {
    btn.addEventListener('click', () => {
      searchResults.classList.add('hidden');
      searchInput.value = '';
      app.openSeasonPage(Number(btn.dataset.pickSeason));
    });
  });

  searchResults.querySelectorAll('[data-pick-vault]').forEach(btn => {
    btn.addEventListener('click', () => {
      searchResults.classList.add('hidden');
      searchInput.value = '';
      app.navigate('vault');
    });
  });
}

searchInput.addEventListener('input', e => runGlobalSearch(e.target.value));
searchInput.addEventListener('focus', e => { if (e.target.value.trim()) runGlobalSearch(e.target.value); });
document.addEventListener('click', e => {
  if (!e.target.closest('#global-search-wrap')) searchResults.classList.add('hidden');
});

// Sound toggle
function updateSoundIcon() {
  soundIcon.innerHTML = icon(audio.enabled ? 'volumeOn' : 'volumeOff', 14);
}
updateSoundIcon();
soundToggleBtn.addEventListener('click', () => {
  const on = audio.toggle();
  updateSoundIcon();
  app.toast(on ? 'Sound effects enabled' : 'Sound effects muted');
});

// Restore saved rank
const savedRank = localStorage.getItem('torchlight_rank');
if (savedRank) bestRankEl.textContent = savedRank.split(' (')[0];

// Live Real Survivor Buff Theme Switcher
const BUFF_NAMES = {
  malolo: 'Malolo Buff (S36 Ghost Island)',
  tika: 'Tika Buff (Survivor 44)',
  sele: 'Sele Buff (S40 Winners at War)',
  dakal: 'Dakal Buff (S40 Winners at War)',
  soka: 'Soka Buff (Survivor 44)'
};

function applyBuffTheme(theme, announce = false) {
  const clean = BUFF_NAMES[theme] ? theme : 'malolo';
  if (clean === 'malolo') document.documentElement.removeAttribute('data-buff');
  else document.documentElement.setAttribute('data-buff', clean);
  localStorage.setItem('sp_buff_theme', clean);
  document.querySelectorAll('.buff-pick').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.buffTheme === clean);
  });
  if (announce) {
    audio.playDrum(130, 0.1);
    app.toast(`Wearing ${BUFF_NAMES[clean]}`);
  }
}

document.querySelectorAll('.buff-pick').forEach(btn => {
  btn.addEventListener('click', () => applyBuffTheme(btn.dataset.buffTheme, true));
});
applyBuffTheme(localStorage.getItem('sp_buff_theme') || 'malolo', false);

app.navigate('home');
