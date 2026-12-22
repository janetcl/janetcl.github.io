import { SEASONS, ERAS } from '../data/seasons.js';
import { SEASON_PALETTES } from '../data/palettes.js';
import { SEASON_LOGOS } from '../data/seasonLogos.js';
import { getPlayerPhoto } from '../data/playerPhotos.js';
import { FUN_FACTS } from '../data/facts.js';
import { icon } from '../utils/icons.js';

export function renderSeasonArticleView(container, app, seasonNum) {
  const s = SEASONS.find(x => x.num === seasonNum) || SEASONS[0];
  const pal = SEASON_PALETTES[s.num] || { c1: '#2471a3', c2: '#17202a', tribes: 'Classic Tribes' };
  const eraObj = ERAS.find(e => e.id === s.era);
  const prevSeason = SEASONS.find(x => x.num === s.num - 1);
  const nextSeason = SEASONS.find(x => x.num === s.num + 1);
  const winnerPhoto = getPlayerPhoto(s.winner);
  const seasonLogo = SEASON_LOGOS[String(s.num)];

  const matchingFacts = FUN_FACTS.filter(f =>
    f.season.includes(`S${s.num} `) ||
    f.season === `S${s.num}` ||
    f.season === `Survivor ${s.num}` ||
    f.season.toLowerCase().includes(s.title.toLowerCase())
  );

  const related = SEASONS.filter(x => x.era === s.era && x.num !== s.num).slice(0, 6);

  container.innerHTML = `
    <article class="wiki-article-shell">
      <div class="wiki-breadcrumb">
        <div>
          <button class="wiki-link" data-jump="home">Wiki Home</button> ›
          <span>Seasons</span> ›
          <strong>Season ${s.num}</strong>
        </div>
        <div style="display:flex;gap:0.45rem;">
          ${prevSeason ? `<button class="btn btn-xs" data-open-season="${prevSeason.num}">← S${prevSeason.num}: ${prevSeason.title}</button>` : ''}
          ${nextSeason ? `<button class="btn btn-xs" data-open-season="${nextSeason.num}">S${nextSeason.num}: ${nextSeason.title} →</button>` : ''}
        </div>
      </div>

      <h1 class="wiki-article-h1">Survivor: ${s.title}</h1>

      <div class="wiki-article-layout">
        <div class="wiki-article-body">
          <p>
            <strong><em>Survivor: ${s.title}</em></strong> is the <strong>${s.num}${ordinal(s.num)}</strong> season of US <em>Survivor</em>, broadcast in <strong>${s.year}</strong> and filmed in <strong>${s.location}</strong>. Over <strong>${s.days} days</strong>, ${s.cast} castaways competed for the title of Sole Survivor.
          </p>
          <p>
            At Final Tribal Council, <strong>${s.winner}</strong> beat <strong>${s.runnersUp}</strong> by a jury vote of <strong>${s.vote}</strong>.
          </p>

          <h2 class="wiki-h2">Format &amp; Signature Twists</h2>
          <p>${s.twist}</p>

          <h2 class="wiki-h2">Did You Know &amp; Behind the Scenes</h2>
          <ul class="dyk-list" style="margin-bottom:1rem;">
            <li>${s.funFact}</li>
            ${matchingFacts.map(f => `<li><strong>${f.title}:</strong> ${f.body}</li>`).join('')}
          </ul>

          <h2 class="wiki-h2">More Seasons in ${eraObj ? eraObj.label : 'This Era'}</h2>
          <div class="poster-grid" style="grid-template-columns:repeat(auto-fill,minmax(135px,1fr));">
            ${related.map(r => {
              const rp = SEASON_PALETTES[r.num] || { c1: '#334155', c2: '#0f172a' };
              const rPhoto = getPlayerPhoto(r.winner);
              return `
                <div class="season-poster" data-open-season="${r.num}" role="button" tabindex="0">
                  <div class="poster-photo-wrap" style="height:105px;">
                    ${rPhoto ? `<img src="${rPhoto}" alt="${r.winner}" class="poster-photo" loading="lazy" />` : ''}
                    <div class="poster-buff-bar" style="background:linear-gradient(90deg,${rp.c1},${rp.c2});"></div>
                    <span class="poster-num-pill">S${String(r.num).padStart(2, '0')}</span>
                    <div class="poster-photo-scrim"><div class="poster-title" style="font-size:0.78rem;">${r.title}</div></div>
                  </div>
                  <div class="poster-meta" style="padding:0.4rem 0.5rem;">
                    <div class="poster-winner" style="font-size:0.74rem;">${r.winner}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Classic Right-Hand Survivor Wiki Infobox with Official Logo & Winner Portrait -->
        <aside class="infobox" aria-label="Season summary infobox">
          <div class="infobox-logo-wrap" style="background:linear-gradient(135deg, ${pal.c1} 0%, ${pal.c2} 100%);">
            ${seasonLogo
              ? `<img src="${seasonLogo}" alt="Survivor: ${s.title} official logo" class="infobox-logo-img" />`
              : `<div class="infobox-banner-num">Season ${s.num} · ${s.year}</div><div class="infobox-banner-title">${s.title}</div>`}
          </div>
          ${winnerPhoto ? `
            <div class="infobox-portrait-wrap">
              <img src="${winnerPhoto}" alt="${s.winner}, Sole Survivor of ${s.title}" class="infobox-portrait" />
              <div class="infobox-caption">Sole Survivor: <strong>${s.winner}</strong></div>
            </div>
          ` : ''}
          <table class="infobox-table">
            <tbody>
              <tr><th>Sole Survivor</th><td><strong>${s.winner}</strong></td></tr>
              <tr><th>Runner-Up(s)</th><td>${s.runnersUp}</td></tr>
              <tr><th>Jury Vote</th><td><span class="vote-pill">${s.vote}</span></td></tr>
              <tr><th>Location</th><td>${s.location}</td></tr>
              <tr><th>Days</th><td>${s.days} days</td></tr>
              <tr><th>Castaways</th><td>${s.cast}</td></tr>
              <tr><th>Tribes</th><td>${pal.tribes}</td></tr>
              <tr><th>Era</th><td>${eraObj ? eraObj.label : s.era}</td></tr>
              <tr>
                <th>Tribe Colors</th>
                <td>
                  <span class="swatch-dot" style="width:16px;height:12px;background:${pal.c1};"></span>
                  <span class="swatch-dot" style="width:16px;height:12px;background:${pal.c2};"></span>
                </td>
              </tr>
              <tr>
                <th>Tags</th>
                <td>
                  <div style="display:flex;flex-wrap:wrap;gap:0.25rem;">
                    ${s.badges.map(b => `<span class="search-item-type">${b}</span>`).join('')}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <div style="padding:0.65rem 0.7rem;border-top:1px solid var(--border-light);display:flex;gap:0.45rem;">
            <button class="btn btn-xs" style="flex:1;" data-jump="trivia">${icon('flame', 12)} Trivia</button>
            <button class="btn btn-primary btn-xs" style="flex:1;" data-jump="play">${icon('compass', 12)} Simulate</button>
          </div>
        </aside>
      </div>
    </article>
  `;

  container.querySelectorAll('[data-open-season]').forEach(el => {
    el.addEventListener('click', () => app.openSeasonPage(Number(el.dataset.openSeason)));
  });
  container.querySelectorAll('[data-jump]').forEach(el => {
    el.addEventListener('click', () => app.navigate(el.dataset.jump));
  });
}

function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return s[(v - 20) % 10] || s[v] || s[0];
}
