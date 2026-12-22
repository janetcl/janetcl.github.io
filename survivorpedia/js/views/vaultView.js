import { FUN_FACTS, RECORDS } from '../data/facts.js';
import { icon } from '../utils/icons.js';
import { audio } from '../utils/audio.js';

const CATEGORIES = ['All', 'Blindsides', 'Idols & Twists', 'Strategy', 'Records', 'Weird Lore', 'Bookmarked'];

export function renderVaultView(container, app) {
  let savedIds = JSON.parse(localStorage.getItem('torchlight_saved_facts') || '[]');
  const state = {
    category: 'All',
    randomIdx: Math.floor(Math.random() * FUN_FACTS.length)
  };

  function toggleSave(id) {
    if (savedIds.includes(id)) {
      savedIds = savedIds.filter(x => x !== id);
    } else {
      savedIds.push(id);
      audio.playChime();
    }
    localStorage.setItem('torchlight_saved_facts', JSON.stringify(savedIds));
    render();
  }

  function render() {
    const rand = FUN_FACTS[state.randomIdx];
    const filtered = FUN_FACTS.filter(f => {
      if (state.category === 'All') return true;
      if (state.category === 'Bookmarked') return savedIds.includes(f.id);
      return f.cat === state.category;
    });

    container.innerHTML = `
      <!-- Random Fact Generator Strip -->
      <section class="wiki-box">
        <div class="wiki-box-head">
          <h1 class="wiki-box-title">${icon('shuffle', 14)} Random Survivor Fact Generator</h1>
          <div style="display:flex;gap:0.45rem;">
            <button class="btn btn-xs" id="bookmark-rand">${icon(savedIds.includes(rand.id) ? 'bookmarkFilled' : 'bookmark', 12)} ${savedIds.includes(rand.id) ? 'Saved' : 'Save'}</button>
            <button class="btn btn-primary btn-xs" id="next-rand">${icon('shuffle', 12)} Next Random Fact</button>
          </div>
        </div>
        <div class="wiki-box-body">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.35rem;">
            <span class="fact-cat-badge">${rand.cat}</span>
            <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-3);">${rand.season}</span>
          </div>
          <h2 style="font-family:var(--font-wiki);font-size:1.25rem;margin:0 0 0.35rem;">${rand.title}</h2>
          <p style="margin:0;font-size:0.88rem;color:var(--text-2);">${rand.body}</p>
        </div>
      </section>

      <!-- Full Fun Facts Directory -->
      <section class="wiki-box">
        <div class="wiki-box-head">
          <h2 class="wiki-box-title">${icon('book', 14)} Survivor Lore &amp; Fun Facts (${filtered.length})</h2>
          <div class="pill-strip">
            ${CATEGORIES.map(c => `
              <button class="chip ${state.category === c ? 'active' : ''}" data-cat="${c}">
                ${c === 'Bookmarked' ? `Saved (${savedIds.length})` : c}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="wiki-box-body">
          ${filtered.length === 0 ? `
            <p style="text-align:center;color:var(--text-3);padding:1.5rem 0;">No bookmarked facts yet — click the bookmark button on any card to save it.</p>
          ` : `
            <div class="facts-grid">
              ${filtered.map(f => {
                const saved = savedIds.includes(f.id);
                return `
                  <article class="fact-tile">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span class="fact-cat-badge">${f.cat}</span>
                      <button class="btn btn-xs" data-save="${f.id}" title="${saved ? 'Remove bookmark' : 'Bookmark'}">
                        ${icon(saved ? 'bookmarkFilled' : 'bookmark', 12)}
                      </button>
                    </div>
                    <h3 style="font-size:0.94rem;font-weight:700;margin:0;color:var(--text);">${f.title}</h3>
                    <p style="font-size:0.82rem;color:var(--text-2);margin:0;flex:1;">${f.body}</p>
                    <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--text-3);padding-top:0.45rem;border-top:1px solid var(--border-light);">${f.season}</div>
                  </article>
                `;
              }).join('')}
            </div>
          `}
        </div>
      </section>

      <!-- All-Time Records Table -->
      <section class="wiki-box">
        <div class="wiki-box-head">
          <h2 class="wiki-box-title">${icon('trophy', 14)} All-Time US Survivor Statistical Records</h2>
        </div>
        <div class="wiki-box-body" style="padding:0;">
          <div class="data-table-wrap" style="border:none;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Record</th>
                  <th>Mark</th>
                  <th>Holder(s)</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                ${RECORDS.map(r => `
                  <tr style="cursor:default;">
                    <td><strong>${r.title}</strong></td>
                    <td><span class="vote-pill">${r.metric}</span></td>
                    <td><strong>${r.holder}</strong></td>
                    <td>${r.note}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `;

    container.querySelector('#next-rand')?.addEventListener('click', () => {
      state.randomIdx = (state.randomIdx + 1 + Math.floor(Math.random() * (FUN_FACTS.length - 1))) % FUN_FACTS.length;
      audio.playDrum(125, 0.1);
      render();
    });
    container.querySelector('#bookmark-rand')?.addEventListener('click', () => toggleSave(rand.id));
    container.querySelectorAll('[data-cat]').forEach(b => b.addEventListener('click', () => { state.category = b.dataset.cat; render(); }));
    container.querySelectorAll('[data-save]').forEach(b => b.addEventListener('click', () => toggleSave(b.dataset.save)));
  }

  render();
}
