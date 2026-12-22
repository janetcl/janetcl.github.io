import { SEASONS, WORLD_REGIONS } from '../data/seasons.js';
import { STRATEGY_LEGENDS } from '../data/facts.js';
import { getPlayerPhoto } from '../data/playerPhotos.js';
import { buildDotMapPoints, REGION_COORDS } from '../data/worldMap.js';
import { icon } from '../utils/icons.js';
import { audio } from '../utils/audio.js';

const DOT_MAP_CACHE = buildDotMapPoints(1000, 450);

const LABEL_OFFSETS = {
  'central-america': { dx: -16, dy: -16, anchor: 'end', short: 'Central America' },
  'south-america':   { dx: -16, dy: 26,  anchor: 'end', short: 'South America' },
  'africa':          { dx: 18,  dy: 4,   anchor: 'start', short: 'Africa' },
  'se-asia':         { dx: -18, dy: -12, anchor: 'end', short: 'SE Asia' },
  'micronesia':      { dx: 18,  dy: -16, anchor: 'start', short: 'Micronesia' },
  'australia':       { dx: -18, dy: 20,  anchor: 'end', short: 'Australia' },
  'fiji':            { dx: -18, dy: -18, anchor: 'end', short: 'Fiji' },
  'polynesia':       { dx: -8,  dy: -24, anchor: 'end', short: 'Polynesia' }
};

export function renderVizView(container, app) {
  const state = {
    heatMetric: 'margin',
    selectedRegion: null,
    selectedLegend: STRATEGY_LEGENDS[0].id
  };

  function getCellStyle(s) {
    if (state.heatMetric === 'margin') {
      if (s.margin === 0) return { bg: '#7c3aed', sub: 'TIE' };
      if (s.margin === 1) return { bg: '#dc2626', sub: s.vote };
      if (s.margin <= 3) return { bg: '#d97706', sub: s.vote };
      if (s.margin <= 6) return { bg: '#0f766e', sub: s.vote };
      return { bg: '#15803d', sub: s.vote };
    }
    if (state.heatMetric === 'days') {
      if (s.days === 42) return { bg: '#b45309', sub: '42d' };
      if (s.days === 39) return { bg: '#1d4ed8', sub: '39d' };
      return { bg: '#15803d', sub: '26d' };
    }
    if (state.heatMetric === 'location') {
      return s.region === 'fiji'
        ? { bg: '#0f766e', sub: 'Fiji' }
        : { bg: '#475569', sub: s.location.split(',')[0].slice(0, 7) };
    }
    if (s.cast >= 24) return { bg: '#7c3aed', sub: `${s.cast}p` };
    if (s.cast >= 20) return { bg: '#0369a1', sub: `${s.cast}p` };
    if (s.cast >= 18) return { bg: '#0f766e', sub: `${s.cast}p` };
    return { bg: '#64748b', sub: `${s.cast}p` };
  }

  function renderLegend() {
    if (state.heatMetric === 'margin') {
      return `
        <span><span class="swatch-dot" style="background:#7c3aed;"></span>FTC Tie</span>
        <span><span class="swatch-dot" style="background:#dc2626;"></span>1-Vote Nail-Biter</span>
        <span><span class="swatch-dot" style="background:#d97706;"></span>Close (2–3v)</span>
        <span><span class="swatch-dot" style="background:#0f766e;"></span>Decisive (4–6v)</span>
        <span><span class="swatch-dot" style="background:#15803d;"></span>Blowout / Sweep (7+v)</span>
      `;
    }
    if (state.heatMetric === 'days') {
      return `
        <span><span class="swatch-dot" style="background:#b45309;"></span>42 Days (Outback)</span>
        <span><span class="swatch-dot" style="background:#1d4ed8;"></span>39 Days (Classic)</span>
        <span><span class="swatch-dot" style="background:#15803d;"></span>26 Days (New Era)</span>
      `;
    }
    if (state.heatMetric === 'location') {
      return `
        <span><span class="swatch-dot" style="background:#0f766e;"></span>Fiji (19 Seasons)</span>
        <span><span class="swatch-dot" style="background:#475569;"></span>Worldwide Locations (31 Seasons)</span>
      `;
    }
    return `
      <span><span class="swatch-dot" style="background:#64748b;"></span>16 Castaways</span>
      <span><span class="swatch-dot" style="background:#0f766e;"></span>18–19 Castaways</span>
      <span><span class="swatch-dot" style="background:#0369a1;"></span>20 Castaways</span>
      <span><span class="swatch-dot" style="background:#7c3aed;"></span>24 Castaways (S50)</span>
    `;
  }

  function renderDotMap() {
    const counts = {};
    SEASONS.forEach(s => { counts[s.region] = (counts[s.region] || 0) + 1; });

    const pins = WORLD_REGIONS.map(r => {
      const pt = REGION_COORDS[r.id];
      const lbl = LABEL_OFFSETS[r.id];
      const count = counts[r.id] || 0;
      const sel = state.selectedRegion === r.id;
      const rad = Math.min(16, 8.5 + Math.sqrt(count) * 1.75);
      const lx = pt.x + lbl.dx;
      const ly = pt.y + lbl.dy;
      return `
        <g style="cursor:pointer;" data-region="${r.id}" tabindex="0" role="button" aria-label="${r.name}: ${count} ${count === 1 ? 'season' : 'seasons'}">
          <line x1="${pt.x}" y1="${pt.y}" x2="${lx}" y2="${ly - 3}" stroke="${sel ? '#ffffff' : 'rgba(255,255,255,0.35)'}" stroke-width="1" />
          <circle cx="${pt.x}" cy="${pt.y}" r="${rad}" fill="${sel ? '#ffffff' : '#e85d24'}" stroke="#17202a" stroke-width="2" />
          <text x="${pt.x}" y="${pt.y + 3.5}" text-anchor="middle" fill="${sel ? '#17202a' : '#ffffff'}" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">${count}</text>
          <text x="${lx}" y="${ly}" text-anchor="${lbl.anchor}" fill="${sel ? '#ffffff' : '#cbd5e1'}" font-family="Inter, sans-serif" font-size="11" font-weight="${sel ? '700' : '500'}">${lbl.short}</text>
        </g>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 1000 450" style="width:100%;height:auto;display:block;">
        <g fill="rgba(148,163,184,0.38)">${DOT_MAP_CACHE}</g>
        ${pins}
      </svg>
    `;
  }

  function renderLegendMatrix() {
    const padL = 56, padR = 44, padT = 38, padB = 46;
    const W = 580, H = 390;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;
    const toX = val => padL + ((val - 45) / (103 - 45)) * innerW;
    const toY = val => padT + innerH - ((val - 20) / (105 - 20)) * innerH;
    const midX = toX(75);
    const midY = toY(62);

    // Subtle scatter offsets for the 2 closest points (Kim & Tony) so circular photo tokens stay cleanly separated
    const nudge = {
      tony: { dx: 12, dy: 8 },
      kim: { dx: -10, dy: -12 },
      parvati: { dx: 10, dy: 4 },
      rob: { dx: -8, dy: -4 }
    };

    const defs = STRATEGY_LEGENDS.map(l => {
      const off = nudge[l.id] || { dx: 0, dy: 0 };
      const cx = toX(l.outwit) + off.dx;
      const cy = toY(l.outplay) + off.dy;
      const r = l.id === state.selectedLegend ? 20 : 15;
      return `<clipPath id="clip-${l.id}"><circle cx="${cx}" cy="${cy}" r="${r}" /></clipPath>`;
    }).join('');

    // Draw selected legend last so their circular photo sits on top
    const ordered = [...STRATEGY_LEGENDS].sort((a, b) => (a.id === state.selectedLegend ? 1 : b.id === state.selectedLegend ? -1 : 0));

    const tokens = ordered.map(l => {
      const off = nudge[l.id] || { dx: 0, dy: 0 };
      const cx = toX(l.outwit) + off.dx;
      const cy = toY(l.outplay) + off.dy;
      const sel = l.id === state.selectedLegend;
      const r = sel ? 20 : 15;
      const photo = getPlayerPhoto(l.name);
      return `
        <g style="cursor:pointer;" data-legend="${l.id}" tabindex="0" role="button" aria-label="${l.name}">
          ${sel ? `<circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="none" stroke="${l.color}" stroke-width="2.2" />` : ''}
          <circle cx="${cx}" cy="${cy}" r="${r + 1}" fill="${l.color}" />
          ${photo
            ? `<image href="${photo}" x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" preserveAspectRatio="xMidYMin slice" clip-path="url(#clip-${l.id})" />`
            : `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${l.color}" />`}
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#ffffff" stroke-width="${sel ? 2.5 : 1.8}" />
          <title>${l.name} — Outwit ${l.outwit}, Outplay ${l.outplay}</title>
        </g>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
        <defs>${defs}</defs>
        <rect x="${padL}" y="${padT}" width="${innerW}" height="${innerH}" fill="#fffdf9" stroke="#e3d6c3" rx="6" />
        <line x1="${midX}" y1="${padT}" x2="${midX}" y2="${padT + innerH}" stroke="#d6cbb8" stroke-dasharray="4 4" />
        <line x1="${padL}" y1="${midY}" x2="${padL + innerW}" y2="${midY}" stroke="#d6cbb8" stroke-dasharray="4 4" />
        <text x="${padL + 8}" y="${padT - 10}" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">CHALLENGE TITANS</text>
        <text x="${padL + innerW}" y="${padT - 10}" text-anchor="end" fill="#c2410c" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">TRIPLE THREATS</text>
        <text x="${padL + innerW - 8}" y="${padT + innerH - 8}" text-anchor="end" fill="#0f766e" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">SOCIAL ASSASSINS</text>
        <text x="${padL + innerW / 2}" y="${H - 12}" text-anchor="middle" fill="#4b5563" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">OUTWIT (STRATEGY) →</text>
        <text x="16" y="${padT + innerH / 2}" text-anchor="middle" transform="rotate(-90 16 ${padT + innerH / 2})" fill="#4b5563" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">OUTPLAY (IMMUNITIES &amp; IDOLS) →</text>
        ${tokens}
      </svg>
    `;
  }

  function render() {
    const regionObj = WORLD_REGIONS.find(r => r.id === state.selectedRegion);
    const regionSeasons = state.selectedRegion ? SEASONS.filter(s => s.region === state.selectedRegion) : [];
    const legend = STRATEGY_LEGENDS.find(l => l.id === state.selectedLegend) || STRATEGY_LEGENDS[0];
    const legendPhoto = getPlayerPhoto(legend.name);

    const regionRanking = WORLD_REGIONS
      .map(r => ({ ...r, count: SEASONS.filter(s => s.region === r.id).length }))
      .sort((a, b) => b.count - a.count);

    container.innerHTML = `
      <!-- 50-Season Interactive Heatmap Matrix -->
      <section class="wiki-box">
        <div class="wiki-box-head">
          <h1 class="wiki-box-title">${icon('grid', 15)} 50-Season Visual Heatmap (Click any season)</h1>
          <div class="pill-strip">
            <button class="chip ${state.heatMetric === 'margin' ? 'active' : ''}" data-hm="margin">Jury Vote Margin</button>
            <button class="chip ${state.heatMetric === 'days' ? 'active' : ''}" data-hm="days">Game Length</button>
            <button class="chip ${state.heatMetric === 'location' ? 'active' : ''}" data-hm="location">Fiji vs. Worldwide</button>
            <button class="chip ${state.heatMetric === 'cast' ? 'active' : ''}" data-hm="cast">Cast Size</button>
          </div>
        </div>
        <div class="wiki-box-body">
          <div style="display:flex;flex-wrap:wrap;gap:0.9rem;font-size:0.75rem;color:var(--text-2);margin-bottom:0.75rem;">
            ${renderLegend()}
          </div>
          <div class="heatmap-strip">
            ${SEASONS.map(s => {
              const st = getCellStyle(s);
              return `
                <button class="heat-cell" style="background:${st.bg};" data-open-season="${s.num}" title="S${s.num} ${s.title} (${s.year}) — Winner: ${s.winner} (${s.vote})">
                  <strong>S${s.num}</strong>
                  <span>${st.sub}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- Outwit vs. Outplay Legend Photo Matrix -->
      <section class="wiki-box">
        <div class="wiki-box-head">
          <h2 class="wiki-box-title">${icon('trophy', 14)} Outwit vs. Outplay — Click Any Player Photo</h2>
        </div>
        <div class="wiki-box-body">
          <div class="viz-2col" style="align-items:center;">
            <div>${renderLegendMatrix()}</div>
            <div style="border:1px solid var(--border);border-radius:8px;padding:1rem;background:var(--surface-2);">
              <div style="display:flex;align-items:center;gap:0.85rem;margin-bottom:0.75rem;">
                ${legendPhoto ? `<img src="${legendPhoto}" alt="${legend.name}" style="width:74px;height:74px;border-radius:50%;object-fit:cover;object-position:center 15%;border:3px solid ${legend.color};flex-shrink:0;" />` : ''}
                <div>
                  <div style="font-family:var(--font-mono);font-size:0.68rem;color:${legend.color};text-transform:uppercase;font-weight:700;">${legend.archetype}</div>
                  <h3 style="font-family:var(--font-wiki);font-size:1.35rem;margin:0.1rem 0 0.15rem;">${legend.name}</h3>
                  <div style="font-size:0.75rem;color:var(--text-3);">Seasons: ${legend.seasons} · ${legend.wins > 0 ? `${legend.wins}× Winner` : 'Uncrowned Icon'}</div>
                </div>
              </div>
              <p style="font-size:0.84rem;color:var(--text-2);margin:0 0 0.85rem;">${legend.quote}</p>

              <div class="bar-item">
                <span>Outwit</span>
                <div class="bar-track"><div class="bar-fill" style="width:${legend.outwit}%;background:var(--accent);"></div></div>
                <span style="font-family:var(--font-mono);text-align:right;">${legend.outwit}</span>
              </div>
              <div class="bar-item">
                <span>Outplay</span>
                <div class="bar-track"><div class="bar-fill" style="width:${legend.outplay}%;background:var(--teal);"></div></div>
                <span style="font-family:var(--font-mono);text-align:right;">${legend.outplay}</span>
              </div>
              <div class="bar-item">
                <span>Outlast</span>
                <div class="bar-track"><div class="bar-fill" style="width:${legend.outlast}%;background:var(--link);"></div></div>
                <span style="font-family:var(--font-mono);text-align:right;">${legend.outlast}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- World Map + Filming Regions Breakdown -->
      <div class="viz-2col">
        <section class="wiki-box">
          <div class="wiki-box-head">
            <h2 class="wiki-box-title">${icon('mapPin', 14)} Global Filming Locations Map</h2>
            ${regionObj ? `<button class="btn btn-xs" id="clear-reg">Reset</button>` : ''}
          </div>
          <div class="wiki-box-body">
            <div class="dot-map-box">${renderDotMap()}</div>
            <div style="margin-top:0.65rem;font-size:0.8rem;color:var(--text-2);">
              ${regionObj
                ? `<strong>${regionObj.name} (${regionSeasons.length} seasons):</strong> ${regionSeasons.map(s => `<button class="wiki-link" data-open-season="${s.num}">S${s.num} ${s.title}</button>`).join(', ')}`
                : 'Click any orange pin to list and jump straight to the seasons filmed in that region.'}
            </div>
          </div>
        </section>

        <section class="wiki-box">
          <div class="wiki-box-head">
            <h2 class="wiki-box-title">${icon('table', 14)} Seasons by Filming Region</h2>
          </div>
          <div class="wiki-box-body">
            ${regionRanking.map(r => `
              <div class="bar-item" style="cursor:pointer;" data-region="${r.id}">
                <span style="font-weight:600;color:var(--text);">${r.name.split(' (')[0]}</span>
                <div class="bar-track"><div class="bar-fill" style="width:${(r.count / 19) * 100}%;background:${state.selectedRegion === r.id ? 'var(--accent)' : 'var(--teal)'};"></div></div>
                <span style="font-family:var(--font-mono);text-align:right;font-weight:700;">${r.count}</span>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    `;

    container.querySelectorAll('[data-hm]').forEach(b => b.addEventListener('click', () => { state.heatMetric = b.dataset.hm; render(); }));
    container.querySelectorAll('[data-open-season]').forEach(el => el.addEventListener('click', () => app.openSeasonPage(Number(el.dataset.openSeason))));
    container.querySelectorAll('[data-region]').forEach(el => el.addEventListener('click', () => {
      state.selectedRegion = state.selectedRegion === el.dataset.region ? null : el.dataset.region;
      audio.playDrum(115, 0.12);
      render();
    }));
    container.querySelector('#clear-reg')?.addEventListener('click', () => { state.selectedRegion = null; render(); });
    container.querySelectorAll('[data-legend]').forEach(el => el.addEventListener('click', () => {
      state.selectedLegend = el.dataset.legend;
      audio.playDrum(130, 0.1);
      render();
    }));
  }

  render();
}
