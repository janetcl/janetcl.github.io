import { icon } from '../utils/icons.js';
import { audio } from '../utils/audio.js?v=2';

function playTone(freq, dur = 0.2) {
  if (typeof audio.playNote === 'function') audio.playNote(freq, dur);
  else audio.playChime();
}

const GAMES = [
  { id: 'connections', name: 'Survivor Connections', season: 'Daily-Style Puzzle', tag: 'Word Game', desc: 'Group 16 Survivor players, twists, and moments into 4 secret categories with up to 4 mistakes.' },
  { id: 'simmotion', name: 'Simmotion', season: 'S18, S31, S40, S44', tag: 'Reflex', desc: 'Catch steel spheres as the center diverter strictly alternates Left and Right, then drop them back into the top chute.' },
  { id: 'puzzle', name: 'Idol Mosaic Puzzle', season: 'Classic Immunity', tag: 'Puzzle', desc: 'Slide the sliced tiles of the Survivor Immunity Idol mosaic back into place. Every shuffle is guaranteed solvable.' },
  { id: 'fire', name: 'Final 4 Fire-Making', season: 'S35–S50 Endgame', tag: 'Timing', desc: 'Strike flint inside the glowing sweet spot to grow your flame and burn through the rope before your rival.' },
  { id: 'memory', name: 'Memory Totem', season: 'S6, S8, S31', tag: 'Memory', desc: 'Watch and listen as six backlit island medallions chime in sequence, then repeat the pattern back.' }
];

const CONNECTIONS_BOARDS = [
  {
    name: 'Board 1: Legends & Blindsides',
    groups: [
      { title: 'TWO-TIME & PERFECT WINNERS', color: '#fef08a', items: ['SANDRA', 'TONY', 'J.T.', 'COCHRAN'] },
      { title: 'VOTED OUT HOLDING AN IDOL (S46)', color: '#bbf7d0', items: ['HUNTER', 'TIFFANY', 'VENUS', 'Q'] },
      { title: 'BLACK WIDOW BRIGADE (MICRONESIA)', color: '#bae6fd', items: ['PARVATI', 'CIRIE', 'AMANDA', 'NATALIE B.'] },
      { title: '5× SINGLE-SEASON IMMUNITY WINNERS', color: '#e9d5ff', items: ['COLBY', 'OZZY', 'TERRY', 'TOM'] }
    ]
  },
  {
    name: 'Board 2: Twists & Strategy',
    groups: [
      { title: 'CLASSIC SURVIVOR TWISTS', color: '#fef08a', items: ['EXILE ISLAND', 'OUTCASTS', 'MUTINY', 'REDEMPTION'] },
      { title: 'NEW ERA ADVANTAGES', color: '#bbf7d0', items: ['BEWARE IDOL', 'SHOT IN DARK', 'KNOWLEDGE IS POWER', 'BIRDCAGE'] },
      { title: 'FAMOUS SURVIVOR BLUFFS & LIES', color: '#bae6fd', items: ['DEAD GRANDMA', 'FAKE STICK', 'SPY SHACK', 'TWO IDOLS'] },
      { title: 'UNANIMOUS JURY SWEEPS', color: '#e9d5ff', items: ['EARL', 'JEREMY', 'ADAM', 'J.T. (S18)'] }
    ]
  },
  {
    name: 'Board 3: Tribes & Locations',
    groups: [
      { title: 'BORNEO & EARLY TRIBES', color: '#fef08a', items: ['TAGI', 'PAGONG', 'DRAKE', 'KOROR'] },
      { title: 'NEW ERA STARTING TRIBES', color: '#bbf7d0', items: ['TIKA', 'REBA', 'YANU', 'GATA'] },
      { title: 'PRE-FIJI FILMING LOCATIONS', color: '#bae6fd', items: ['PALAU', 'SAMOA', 'GABON', 'TOCANTINS'] },
      { title: 'SURVIVOR 50 & WINNERS AT WAR', color: '#e9d5ff', items: ['AUBRY', 'FIRE TOKENS', '$2 MILLION', 'FAN VOTES'] }
    ]
  }
];

const TOTEM_SYMBOLS = [
  { id: 'torch', label: 'Torch', color: '#f97316', freq: 261.63, svg: '<path d="M12 2c.5 4-3 6-3 10a5 5 0 0 0 10 0c0-3-2-5-3-7-.5 1.5-1.5 2-2 2 1-2 0-4-2-5z"/><line x1="12" y1="17" x2="12" y2="22"/>' },
  { id: 'idol', label: 'Idol', color: '#eab308', freq: 293.66, svg: '<rect x="6" y="3" width="12" height="18" rx="3"/><circle cx="10" cy="9" r="1"/><circle cx="14" cy="9" r="1"/><path d="M9 14h6"/><path d="M9 17h6"/>' },
  { id: 'shark', label: 'Fin', color: '#38bdf8', freq: 329.63, svg: '<path d="M3 18c3-1 6-1 9 0s6 1 9 0"/><path d="M7 17c1-7 5-11 9-12-2 4-1 8 1 12"/>' },
  { id: 'palm', label: 'Palm', color: '#34d399', freq: 392.00, svg: '<path d="M12 21V9"/><path d="M12 9c-4-4-8-2-9 1"/><path d="M12 9c4-4 8-2 9 1"/><path d="M12 9c-3-5-1-7 0-7s3 2 0 7"/>' },
  { id: 'sun', label: 'Sun', color: '#fbbf24', freq: 440.00, svg: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>' },
  { id: 'wave', label: 'Reef', color: '#a78bfa', freq: 523.25, svg: '<path d="M2 10c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>' }
];

function getBest(key, fallback = '—') {
  return localStorage.getItem(`sp_best_${key}`) || fallback;
}
function setBest(key, val) {
  localStorage.setItem(`sp_best_${key}`, String(val));
}

function setupHiDPICanvas(canvas, logicalW, logicalH) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = logicalW * dpr;
  canvas.height = logicalH * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

export function renderChallengesView(container, app) {
  let activeGame = 'connections';
  let cleanupFn = null;

  function stopActive() {
    if (cleanupFn) { cleanupFn(); cleanupFn = null; }
  }

  function renderShell() {
    stopActive();
    const g = GAMES.find(x => x.id === activeGame);

    container.innerHTML = `
      <div class="wiki-welcome-bar">
        <div class="wiki-welcome-text">
          <h1>Survivor Challenges</h1>
          <p>Five browser minigames inspired by real Individual Immunity and Final 4 challenges.</p>
        </div>
        <div class="pill-strip">
          ${GAMES.map(item => `
            <button class="chip ${item.id === activeGame ? 'active' : ''}" data-pick-game="${item.id}">${item.name}</button>
          `).join('')}
        </div>
      </div>

      <div class="challenge-layout">
        <section class="wiki-box">
          <div class="wiki-box-head">
            <h2 class="wiki-box-title">${icon('trophy', 15)} ${g.name} <span style="font-weight:500;color:var(--text-3);">(${g.season})</span></h2>
            <span class="fact-cat-badge">${g.tag}</span>
          </div>
          <div class="wiki-box-body" id="challenge-stage"></div>
        </section>

        <aside>
          <section class="wiki-box">
            <div class="wiki-box-head"><h2 class="wiki-box-title">${icon('grid', 14)} All Challenges</h2></div>
            <div class="wiki-box-body" style="display:flex;flex-direction:column;gap:0.5rem;">
              ${GAMES.map(item => `
                <button class="challenge-nav-card ${item.id === activeGame ? 'active' : ''}" data-pick-game="${item.id}">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong>${item.name}</strong>
                    <span class="search-item-type">${item.tag}</span>
                  </div>
                  <div style="font-size:0.75rem;color:var(--text-3);margin-top:0.2rem;">${item.desc}</div>
                </button>
              `).join('')}
            </div>
          </section>

          <section class="wiki-box">
            <div class="wiki-box-head"><h2 class="wiki-box-title">${icon('award', 14)} Personal Bests</h2></div>
            <div class="wiki-box-body" style="padding:0.35rem 0.95rem;">
              <div class="kv-list">
                <div class="kv-row"><span class="kv-k">Connections Won</span><span class="kv-v" id="rec-connections">${getBest('connections', '0 boards')}</span></div>
                <div class="kv-row"><span class="kv-k">Simmotion</span><span class="kv-v" id="rec-simmotion">${getBest('simmotion', '0 catches')}</span></div>
                <div class="kv-row"><span class="kv-k">Idol Mosaic (3×3)</span><span class="kv-v" id="rec-puzzle3">${getBest('puzzle3', 'Not solved')}</span></div>
                <div class="kv-row"><span class="kv-k">Idol Mosaic (4×4)</span><span class="kv-v" id="rec-puzzle4">${getBest('puzzle4', 'Not solved')}</span></div>
                <div class="kv-row"><span class="kv-k">Fire-Making</span><span class="kv-v" id="rec-fire">${getBest('fire', 'No win yet')}</span></div>
                <div class="kv-row"><span class="kv-k">Memory Totem</span><span class="kv-v" id="rec-memory">${getBest('memory', 'Round 0')}</span></div>
              </div>
            </div>
          </section>
        </aside>
      </div>
    `;

    container.querySelectorAll('[data-pick-game]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeGame = btn.dataset.pickGame;
        playTone(392, 0.14);
        renderShell();
      });
    });

    const stage = container.querySelector('#challenge-stage');
    if (activeGame === 'connections') cleanupFn = mountConnections(stage, refreshRecords, app);
    else if (activeGame === 'simmotion') cleanupFn = mountSimmotion(stage, refreshRecords, app);
    else if (activeGame === 'puzzle') cleanupFn = mountSlidePuzzle(stage, refreshRecords, app);
    else if (activeGame === 'fire') cleanupFn = mountFireMaking(stage, refreshRecords, app);
    else if (activeGame === 'memory') cleanupFn = mountMemoryTotem(stage, refreshRecords, app);
  }

  function refreshRecords() {
    const map = {
      'rec-connections': getBest('connections', '0 boards'),
      'rec-simmotion': getBest('simmotion', '0 catches'),
      'rec-puzzle3': getBest('puzzle3', 'Not solved'),
      'rec-puzzle4': getBest('puzzle4', 'Not solved'),
      'rec-fire': getBest('fire', 'No win yet'),
      'rec-memory': getBest('memory', 'Round 0')
    };
    Object.entries(map).forEach(([id, txt]) => {
      const el = container.querySelector(`#${id}`);
      if (el) el.textContent = txt;
    });
  }

  renderShell();
  return () => stopActive();
}

/* ============================================================================
   0. SURVIVOR CONNECTIONS — NYT-Style 4x4 Category Word Puzzle
   ============================================================================ */
function mountConnections(stage, refreshRecords, app) {
  let boardIdx = 0;
  let remaining = [];
  let solved = [];
  let selected = [];
  let mistakes = 4;
  let statusMsg = 'Pick 4 tiles that share a Survivor connection.';

  function shuffleArr(arr) {
    const c = [...arr];
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  }

  function loadBoard(idx) {
    boardIdx = idx;
    const b = CONNECTIONS_BOARDS[boardIdx];
    remaining = shuffleArr(b.groups.flatMap((g, gi) => g.items.map(text => ({ text, gi }))));
    solved = [];
    selected = [];
    mistakes = 4;
    statusMsg = 'Select 4 tiles that belong in the same Survivor group.';
    render();
  }

  function toggleTile(text) {
    if (mistakes <= 0 || solved.length === 4) return;
    if (selected.includes(text)) {
      selected = selected.filter(x => x !== text);
    } else if (selected.length < 4) {
      selected.push(text);
      playTone(392 + selected.length * 30, 0.08);
    }
    render();
  }

  function submitGuess() {
    if (selected.length !== 4) return;
    const b = CONNECTIONS_BOARDS[boardIdx];
    const pickedObjs = remaining.filter(x => selected.includes(x.text));
    const counts = {};
    pickedObjs.forEach(x => { counts[x.gi] = (counts[x.gi] || 0) + 1; });
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];

    if (top[1] === 4) {
      const gi = Number(top[0]);
      solved.push(b.groups[gi]);
      remaining = remaining.filter(x => x.gi !== gi);
      selected = [];
      playTone(587.33, 0.25);
      if (solved.length === 4) {
        statusMsg = 'Board cleared! Individual Immunity is yours!';
        audio.playIdol();
        const prev = parseInt(getBest('connections', '0'), 10) || 0;
        setBest('connections', `${prev + 1} ${prev + 1 === 1 ? 'board' : 'boards'}`);
        refreshRecords();
      } else {
        statusMsg = `Nailed it: ${b.groups[gi].title}!`;
      }
    } else {
      mistakes -= 1;
      audio.playSnuff();
      if (mistakes <= 0) {
        statusMsg = 'Out of torches! Revealing the remaining groups.';
        b.groups.forEach(g => { if (!solved.includes(g)) solved.push(g); });
        remaining = [];
        selected = [];
      } else {
        statusMsg = top[1] === 3 ? 'So close — one away!' : 'Not a match — try another combo.';
      }
    }
    render();
  }

  function render() {
    const finished = solved.length === 4;
    stage.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.8rem;">
        <div class="pill-strip">
          ${CONNECTIONS_BOARDS.map((b, i) => `
            <button class="chip ${i === boardIdx ? 'active' : ''}" data-cboard="${i}">Board ${i + 1}</button>
          `).join('')}
        </div>
        <div style="font-size:0.8rem;font-weight:600;color:var(--text-2);display:flex;align-items:center;gap:0.4rem;">
          <span>Torches left:</span>
          <span style="display:inline-flex;gap:3px;color:var(--accent);">
            ${[0, 1, 2, 3].map(i => `<span style="opacity:${i < mistakes ? 1 : 0.2};">${icon('flame', 15)}</span>`).join('')}
          </span>
        </div>
      </div>

      <p style="margin:0 0 0.75rem;font-size:0.83rem;font-weight:600;color:var(--text-2);">${statusMsg}</p>

      <div style="display:flex;flex-direction:column;gap:0.5rem;margin-bottom:0.6rem;">
        ${solved.map(g => `
          <div class="conn-solved" style="background:${g.color};">
            <strong>${g.title}</strong>
            <span>${g.items.join(' · ')}</span>
          </div>
        `).join('')}
      </div>

      ${remaining.length > 0 ? `
        <div class="conn-grid">
          ${remaining.map(item => `
            <button class="conn-tile ${selected.includes(item.text) ? 'selected' : ''}" data-ctile="${item.text}">
              ${item.text}
            </button>
          `).join('')}
        </div>
      ` : ''}

      <div style="display:flex;gap:0.5rem;margin-top:0.85rem;flex-wrap:wrap;justify-content:center;">
        ${finished ? `
          <button class="btn btn-primary" id="conn-next">Play Next Board →</button>
          <button class="btn" id="conn-replay">Replay This Board</button>
        ` : `
          <button class="btn" id="conn-shuf">Shuffle</button>
          <button class="btn" id="conn-clear" ${selected.length === 0 ? 'disabled' : ''}>Deselect All</button>
          <button class="btn btn-primary" id="conn-submit" ${selected.length !== 4 ? 'disabled' : ''}>Submit (${selected.length}/4)</button>
        `}
      </div>
    `;

    stage.querySelectorAll('[data-cboard]').forEach(b => b.addEventListener('click', () => loadBoard(Number(b.dataset.cboard))));
    stage.querySelectorAll('[data-ctile]').forEach(b => b.addEventListener('click', () => toggleTile(b.dataset.ctile)));
    stage.querySelector('#conn-shuf')?.addEventListener('click', () => { remaining = shuffleArr(remaining); render(); });
    stage.querySelector('#conn-clear')?.addEventListener('click', () => { selected = []; render(); });
    stage.querySelector('#conn-submit')?.addEventListener('click', submitGuess);
    stage.querySelector('#conn-replay')?.addEventListener('click', () => loadBoard(boardIdx));
    stage.querySelector('#conn-next')?.addEventListener('click', () => loadBoard((boardIdx + 1) % CONNECTIONS_BOARDS.length));
  }

  loadBoard(0);
  return () => {};
}

/* ============================================================================
   1. SIMMOTION — Authentic Catch & Re-Drop Kinetic Sculpture Canvas
   ============================================================================ */
function mountSimmotion(stage, refreshRecords, app) {
  const W = 680, H = 400;
  const MAX_HOLD_SEC = 3.5;

  stage.innerHTML = `
    <div class="hud-strip" style="margin-bottom:0.75rem;">
      <div class="hud-item"><div class="hud-lbl">Drops Completed</div><div class="hud-num" id="simm-catches">0</div></div>
      <div class="hud-item"><div class="hud-lbl">Balls Active</div><div class="hud-num" id="simm-balls">1</div></div>
      <div class="hud-item"><div class="hud-lbl">In Hands</div><div class="hud-num" id="simm-held">0</div></div>
      <div class="hud-item"><div class="hud-lbl">Time</div><div class="hud-num" id="simm-time">0.0s</div></div>
    </div>

    <div class="simm-stage-wrap">
      <canvas id="simm-canvas" style="width:100%;height:auto;display:block;cursor:pointer;"></canvas>
      <div id="simm-overlay" class="game-overlay">
        <div class="game-overlay-card">
          <div class="game-overlay-title" id="simm-ov-title">Simmotion</div>
          <p class="game-overlay-sub" id="simm-ov-sub">
            1. Catch spheres exiting Left (<strong>A / ←</strong>) or Right (<strong>D / →</strong>).<br/>
            2. Drop held spheres back into the top chute (<strong>W / ↑ / Space</strong>) within 3.5s — keep them in motion!
          </p>
          <button class="btn btn-primary" id="simm-start" style="padding:0.55rem 1.35rem;">Drop Ball #1</button>
        </div>
      </div>
    </div>

    <div class="simm-controls simm-controls-3">
      <button class="pedal-btn pedal-left" id="simm-left">
        <span class="pedal-key">A / ←</span>
        <span class="pedal-label">Catch Left</span>
      </button>
      <button class="pedal-btn pedal-drop" id="simm-drop">
        <span class="pedal-label" id="simm-drop-lbl">Drop Top Chute</span>
        <span class="pedal-key">W / Space</span>
      </button>
      <button class="pedal-btn pedal-right" id="simm-right">
        <span class="pedal-key">D / →</span>
        <span class="pedal-label">Catch Right</span>
      </button>
    </div>
  `;

  const canvas = stage.querySelector('#simm-canvas');
  const ctx = setupHiDPICanvas(canvas, W, H);
  const catchesEl = stage.querySelector('#simm-catches');
  const ballsEl = stage.querySelector('#simm-balls');
  const heldEl = stage.querySelector('#simm-held');
  const timeEl = stage.querySelector('#simm-time');
  const dropBtn = stage.querySelector('#simm-drop');
  const dropLbl = stage.querySelector('#simm-drop-lbl');
  const overlayEl = stage.querySelector('#simm-overlay');
  const ovTitleEl = stage.querySelector('#simm-ov-title');
  const ovSubEl = stage.querySelector('#simm-ov-sub');
  const startBtn = stage.querySelector('#simm-start');

  let running = false;
  let rafId = null;
  let lastTs = 0;
  let elapsed = 0;
  let dropsCompleted = 0;
  let totalBalls = 1;
  let nextExitSide = 'left'; // Mechanical Simmotion diverter strictly alternates L -> R -> L -> R
  let diverterAngle = -0.65;
  let balls = [];       // Active balls on the track
  let held = { left: null, right: null }; // { holdTime, speed } per hand
  let tosses = [];      // Animated balls arcing from hand -> top hopper
  let rings = [];
  let sparks = [];
  let nextBallTime = 11;
  let pulseLeft = 0;
  let pulseRight = 0;
  let pulseTop = 0;
  let idleTime = 0;

  function getPoint(p, side) {
    const cx = W / 2;
    if (p <= 0.5) {
      const t = p / 0.5;
      const env = Math.sin(t * Math.PI);
      const x = cx + Math.sin(t * Math.PI * 3) * (62 * env + 12 * (1 - t));
      const y = 44 + t * 152;
      return { x, y };
    }
    const t = (p - 0.5) / 0.5;
    const dir = side === 'left' ? -1 : 1;
    const x0 = cx, y0 = 196;
    const x1 = cx + dir * 95, y1 = 212;
    const x2 = cx + dir * 185, y2 = 258;
    const x3 = cx + dir * 218, y3 = 344;
    const u = 1 - t;
    const x = u*u*u*x0 + 3*u*u*t*x1 + 3*u*t*t*x2 + t*t*t*x3;
    const y = u*u*u*y0 + 3*u*u*t*y1 + 3*u*t*t*y2 + t*t*t*y3;
    return { x, y };
  }

  function updateHeldHUD() {
    const count = (held.left ? 1 : 0) + (held.right ? 1 : 0);
    heldEl.textContent = String(count);
    dropBtn.classList.toggle('ready', count > 0);
    dropLbl.textContent = count > 0 ? `Drop Back In (${count})` : 'Drop Top Chute';
  }

  function spawnTrackBall(speedOverride = null) {
    balls.push({
      progress: 0,
      side: null, // Assigned mechanically when hitting the alternating diverter at progress 0.5
      speed: speedOverride || (0.21 + Math.min(0.09, totalBalls * 0.015)),
      trail: []
    });
  }

  function start() {
    running = true;
    elapsed = 0;
    dropsCompleted = 0;
    totalBalls = 1;
    nextExitSide = 'left';
    diverterAngle = -0.65;
    balls = [];
    held = { left: null, right: null };
    tosses = [];
    rings = [];
    sparks = [];
    nextBallTime = 11;
    spawnTrackBall(0.21);
    catchesEl.textContent = '0';
    ballsEl.textContent = '1';
    updateHeldHUD();
    overlayEl.classList.add('hidden');
    playTone(329.63, 0.22);
    lastTs = performance.now();
  }

  function tryCatch(side) {
    if (!running) return;
    if (side === 'left') pulseLeft = 1;
    else pulseRight = 1;

    // Can't catch with a full hand!
    if (held[side]) {
      playTone(145, 0.09);
      app.toast(`${side === 'left' ? 'Left' : 'Right'} hand is full — drop it back in the top chute!`);
      return;
    }

    const idx = balls.findIndex(b => b.side === side && b.progress >= 0.72 && b.progress <= 0.99);
    if (idx !== -1) {
      const b = balls[idx];
      const pt = getPoint(b.progress, b.side);
      balls.splice(idx, 1);
      held[side] = { holdTime: 0, speed: Math.min(0.37, b.speed + 0.004) };
      rings.push({ x: pt.x, y: pt.y, r: 16, life: 1, color: side === 'left' ? '#38bdf8' : '#2dd4bf' });
      for (let i = 0; i < 10; i++) {
        const a = (Math.PI * 2 * i) / 10 + Math.random() * 0.25;
        const spd = 40 + Math.random() * 75;
        sparks.push({ x: pt.x, y: pt.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, life: 0.45, color: '#fde68a' });
      }
      updateHeldHUD();
      playTone(side === 'left' ? 440 : 493.88, 0.16);
    } else {
      playTone(155, 0.08);
    }
  }

  function tryDropTop() {
    if (!running) return;
    // Drop whichever hand has been holding a ball longest
    const candidates = ['left', 'right'].filter(s => held[s]);
    if (candidates.length === 0) {
      playTone(150, 0.07);
      return;
    }
    candidates.sort((a, b) => held[b].holdTime - held[a].holdTime);
    const side = candidates[0];
    const item = held[side];
    held[side] = null;
    pulseTop = 1;
    updateHeldHUD();

    const startPt = side === 'left' ? { x: 86, y: 318 } : { x: W - 86, y: 318 };
    tosses.push({
      t: 0,
      x0: startPt.x, y0: startPt.y,
      cx: side === 'left' ? 140 : W - 140, cy: 62,
      x1: W / 2, y1: 44,
      speed: item.speed
    });
    playTone(587.33, 0.16);
  }

  function endGame(reasonTitle, reasonSub) {
    running = false;
    audio.playSnuff();
    const prevBest = parseInt(getBest('simmotion', '0'), 10) || 0;
    const isRecord = dropsCompleted > prevBest;
    if (isRecord) {
      setBest('simmotion', `${dropsCompleted} drops (${elapsed.toFixed(1)}s)`);
      refreshRecords();
    }
    ovTitleEl.textContent = isRecord ? `New Best: ${dropsCompleted} Drops!` : reasonTitle;
    ovSubEl.innerHTML = `${reasonSub} Final score: <strong>${dropsCompleted} drops</strong> in <strong>${elapsed.toFixed(1)}s</strong> (${totalBalls} active ${totalBalls === 1 ? 'ball' : 'balls'}).`;
    startBtn.textContent = 'Play Again';
    overlayEl.classList.remove('hidden');
  }

  function drawHandDock(side, item) {
    const x = side === 'left' ? 86 : W - 86;
    const y = 318;
    const color = side === 'left' ? '#38bdf8' : '#2dd4bf';

    // Dock base ring
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.fill();
    ctx.strokeStyle = item ? '#f59e0b' : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 2;
    ctx.stroke();

    if (item) {
      // Countdown hold arc (must drop back in before 3.5s expires!)
      const remain = Math.max(0, 1 - item.holdTime / MAX_HOLD_SEC);
      ctx.beginPath();
      ctx.arc(x, y, 26, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * remain);
      ctx.strokeStyle = remain < 0.35 ? '#ef4444' : '#fbbf24';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Held chrome sphere
      const sph = ctx.createRadialGradient(x - 3, y - 3, 1, x, y, 10);
      sph.addColorStop(0, '#ffffff');
      sph.addColorStop(0.45, '#fde047');
      sph.addColorStop(1, '#92400e');
      ctx.beginPath();
      ctx.arc(x, y, 9.5, 0, Math.PI * 2);
      ctx.fillStyle = sph;
      ctx.fill();
    }

    ctx.fillStyle = item ? '#fde68a' : '#64748b';
    ctx.font = '600 9.5px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(item ? 'DROP [W]' : (side === 'left' ? 'L HAND' : 'R HAND'), x, y + 40);
  }

  function draw(t) {
    const bg = ctx.createRadialGradient(W / 2, 160, 20, W / 2, 200, 420);
    bg.addColorStop(0, '#1e293b');
    bg.addColorStop(0.55, '#111827');
    bg.addColorStop(1, '#090d16');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(148, 163, 184, 0.09)';
    for (let gx = 28; gx < W; gx += 32) {
      for (let gy = 24; gy < H; gy += 32) ctx.fillRect(gx, gy, 1.5, 1.5);
    }

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.07)';
    ctx.lineWidth = 1;
    [95, 165, 235].forEach(rad => {
      ctx.beginPath(); ctx.arc(W / 2, 196, rad, 0, Math.PI * 2); ctx.stroke();
    });

    const drawCurveRail = (samples, getPt, colorMain, colorGlow) => {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = colorGlow;
      ctx.lineWidth = 14;
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const pt = getPt(i / samples);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
      ctx.strokeStyle = '#0b1120';
      ctx.lineWidth = 8;
      ctx.stroke();
      ctx.strokeStyle = colorMain;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    };

    drawCurveRail(36, u => getPoint(0.5 + u * 0.5, 'left'), 'rgba(56, 189, 248, 0.78)', 'rgba(56, 189, 248, 0.16)');
    drawCurveRail(36, u => getPoint(0.5 + u * 0.5, 'right'), 'rgba(45, 212, 191, 0.78)', 'rgba(45, 212, 191, 0.16)');
    drawCurveRail(48, u => getPoint(u * 0.5, 'left'), 'rgba(226, 232, 240, 0.75)', 'rgba(226, 232, 240, 0.14)');

    // Top Drop-In Hopper (pulses warmly whenever a ball is waiting in your hand!)
    const hasHeld = Boolean(held.left || held.right);
    const hopR = 16 + pulseTop * 5 + (hasHeld ? Math.sin(t * 7) * 2.5 : 0);
    if (hasHeld || pulseTop > 0.05) {
      const hg = ctx.createRadialGradient(W / 2, 44, 4, W / 2, 44, hopR + 18);
      hg.addColorStop(0, 'rgba(251, 191, 36, 0.55)');
      hg.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = hg;
      ctx.beginPath(); ctx.arc(W / 2, 44, hopR + 18, 0, Math.PI * 2); ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(W / 2, 44, hopR, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.strokeStyle = hasHeld ? '#fde047' : '#f59e0b';
    ctx.lineWidth = hasHeld ? 3 : 2.2;
    ctx.stroke();

    ctx.fillStyle = hasHeld ? '#fde047' : '#94a3b8';
    ctx.font = '700 9.5px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(hasHeld ? 'DROP HERE [W / SPACE]' : 'TOP CHUTE', W / 2, 19);

    // Central Mechanical Diverter Gate (flips Left <-> Right on every ball!)
    const hubGlow = ctx.createRadialGradient(W / 2, 196, 2, W / 2, 196, 28);
    hubGlow.addColorStop(0, 'rgba(245, 158, 11, 0.42)');
    hubGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = hubGlow;
    ctx.beginPath(); ctx.arc(W / 2, 196, 28, 0, Math.PI * 2); ctx.fill();

    ctx.save();
    ctx.translate(W / 2, 196);
    ctx.rotate(diverterAngle);
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(0, 18);
    ctx.stroke();
    ctx.restore();

    ctx.beginPath(); ctx.arc(W / 2, 196, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#f59e0b'; ctx.fill();
    ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 1.8; ctx.stroke();

    ctx.fillStyle = nextExitSide === 'left' ? '#38bdf8' : '#2dd4bf';
    ctx.font = '700 9px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`NEXT: ${nextExitSide.toUpperCase()}`, W / 2, 232);

    // Catch Zone Rings
    const drawCatchNode = (side, pulse, color, label) => {
      const pt = getPoint(0.86, side);
      const r = 24 + pulse * 7;
      const halo = ctx.createRadialGradient(pt.x, pt.y, 6, pt.x, pt.y, r + 18);
      halo.addColorStop(0, pulse > 0.05 ? 'rgba(253, 224, 71, 0.5)' : (side === 'left' ? 'rgba(56, 189, 248, 0.25)' : 'rgba(45, 212, 191, 0.25)'));
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, r + 18, 0, Math.PI * 2); ctx.fill();

      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(side === 'left' ? t * 0.6 : -t * 0.6);
      ctx.strokeStyle = pulse > 0.05 ? '#fde047' : color;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 6]);
      ctx.beginPath(); ctx.arc(0, 0, r + 4, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 20, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(9, 13, 22, 0.55)';
      ctx.fill();
      ctx.strokeStyle = pulse > 0.05 ? '#fef08a' : color;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 10px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label, pt.x, H - 12);
    };

    drawCatchNode('left', pulseLeft, '#38bdf8', 'CATCH [A]');
    drawCatchNode('right', pulseRight, '#2dd4bf', 'CATCH [D]');

    // Hand Docks (showing held spheres & countdown ring)
    drawHandDock('left', held.left);
    drawHandDock('right', held.right);

    // Expanding shockwave rings
    rings.forEach(rg => {
      ctx.save();
      ctx.globalAlpha = rg.life * 0.85;
      ctx.strokeStyle = rg.color;
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    });

    // Balls currently arcing back up to the top chute!
    tosses.forEach(ts => {
      const u = 1 - ts.t;
      const x = u*u*ts.x0 + 2*u*ts.t*ts.cx + ts.t*ts.t*ts.x1;
      const y = u*u*ts.y0 + 2*u*ts.t*ts.cy + ts.t*ts.t*ts.y1;
      const sph = ctx.createRadialGradient(x - 3, y - 3, 1, x, y, 10);
      sph.addColorStop(0, '#ffffff');
      sph.addColorStop(0.45, '#fde047');
      sph.addColorStop(1, '#b45309');
      ctx.beginPath(); ctx.arc(x, y, 9.5, 0, Math.PI * 2);
      ctx.fillStyle = sph; ctx.fill();
    });

    // Active Balls on the Spiral Track
    balls.forEach(b => {
      const inZone = b.progress >= 0.72;
      const accent = inZone ? '#fde047' : (b.side === 'left' && b.progress > 0.5 ? '#38bdf8' : b.side === 'right' && b.progress > 0.5 ? '#2dd4bf' : '#e2e8f0');
      b.trail.forEach((tp, idx) => {
        const frac = (idx + 1) / b.trail.length;
        ctx.beginPath();
        ctx.arc(tp.x, tp.y, 3 + frac * 5.5, 0, Math.PI * 2);
        ctx.fillStyle = inZone ? `rgba(253, 224, 71, ${frac * 0.28})` : `rgba(226, 232, 240, ${frac * 0.16})`;
        ctx.fill();
      });
      const pt = getPoint(Math.min(1, b.progress), b.side || 'left');
      const bloom = ctx.createRadialGradient(pt.x, pt.y, 2, pt.x, pt.y, 22);
      bloom.addColorStop(0, inZone ? 'rgba(253, 224, 71, 0.65)' : 'rgba(226, 232, 240, 0.35)');
      bloom.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = bloom;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 22, 0, Math.PI * 2); ctx.fill();

      const sph = ctx.createRadialGradient(pt.x - 3.5, pt.y - 3.5, 1, pt.x, pt.y, 10.5);
      sph.addColorStop(0, '#ffffff');
      sph.addColorStop(0.45, accent);
      sph.addColorStop(1, '#1e293b');
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 10, 0, Math.PI * 2);
      ctx.fillStyle = sph; ctx.fill();
    });

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    sparks.forEach(s => {
      ctx.globalAlpha = Math.max(0, s.life * 2);
      ctx.fillStyle = s.color;
      ctx.beginPath(); ctx.arc(s.x, s.y, 2.5, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
    lastTs = ts;
    idleTime += dt;
    if (pulseLeft > 0) pulseLeft = Math.max(0, pulseLeft - dt * 4.5);
    if (pulseRight > 0) pulseRight = Math.max(0, pulseRight - dt * 4.5);
    if (pulseTop > 0) pulseTop = Math.max(0, pulseTop - dt * 4.5);

    if (running) {
      elapsed += dt;
      timeEl.textContent = `${elapsed.toFixed(1)}s`;

      // Add a new ball every 11s up to 4 simultaneous balls
      if (elapsed >= nextBallTime && totalBalls < 4) {
        totalBalls += 1;
        ballsEl.textContent = String(totalBalls);
        spawnTrackBall();
        nextBallTime += 11;
        playTone(659.25, 0.24);
        app.toast(`Ball #${totalBalls} dropped into the chute!`);
      }

      // Check held-ball motion timers (Jeff's "keep it moving" rule!)
      for (const side of ['left', 'right']) {
        if (held[side]) {
          held[side].holdTime += dt;
          if (held[side].holdTime >= MAX_HOLD_SEC) {
            endGame('Motion Stopped!', `You held a ball in your ${side} hand for over ${MAX_HOLD_SEC}s without dropping it back into the chute.`);
            break;
          }
        }
      }

      // Advance balls arcing back to the top hopper
      tosses = tosses.filter(tsObj => {
        tsObj.t += dt * 3.4;
        if (tsObj.t >= 1) {
          dropsCompleted += 1;
          catchesEl.textContent = String(dropsCompleted);
          rings.push({ x: W / 2, y: 44, r: 14, life: 0.9, color: '#fbbf24' });
          spawnTrackBall(tsObj.speed);
          return false;
        }
        return true;
      });

      // Advance track balls — center diverter strictly alternates Left -> Right -> Left -> Right
      const targetAngle = nextExitSide === 'left' ? -0.65 : 0.65;
      diverterAngle += (targetAngle - diverterAngle) * Math.min(1, dt * 16);

      for (const b of balls) {
        const prevProgress = b.progress;
        b.progress += b.speed * dt;
        if (prevProgress < 0.5 && b.progress >= 0.5 && !b.side) {
          b.side = nextExitSide;
          nextExitSide = nextExitSide === 'left' ? 'right' : 'left';
          playTone(220, 0.05);
        }
        const pt = getPoint(Math.min(1, b.progress), b.side || 'left');
        b.trail.push(pt);
        if (b.trail.length > 12) b.trail.shift();
        if (b.progress > 1.0) {
          endGame(`Ball Dropped (${(b.side || 'left').toUpperCase()})`, `A ball rolled past the ${b.side || 'left'} catch ring and hit the sand.`);
          break;
        }
      }
    }

    rings = rings.filter(r => { r.r += 75 * dt; r.life -= dt * 2.2; return r.life > 0; });
    sparks = sparks.filter(s => { s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt; return s.life > 0; });

    draw(idleTime);
    rafId = requestAnimationFrame(loop);
  }

  const onKey = e => {
    if (e.key === 'a' || e.key === 'A' || e.key === 'ArrowLeft') { e.preventDefault(); tryCatch('left'); }
    if (e.key === 'd' || e.key === 'D' || e.key === 'ArrowRight') { e.preventDefault(); tryCatch('right'); }
    if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp' || e.code === 'Space') {
      if (running) { e.preventDefault(); tryDropTop(); }
    }
  };

  // Allow clicking directly on the top hopper on the canvas to drop a held ball!
  canvas.addEventListener('click', e => {
    if (!running) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const y = ((e.clientY - rect.top) / rect.height) * H;
    if (y < 140) tryDropTop();
    else if (x < W / 2) tryCatch('left');
    else tryCatch('right');
  });

  document.addEventListener('keydown', onKey);
  startBtn.addEventListener('click', start);
  stage.querySelector('#simm-left').addEventListener('click', () => tryCatch('left'));
  stage.querySelector('#simm-right').addEventListener('click', () => tryCatch('right'));
  dropBtn.addEventListener('click', tryDropTop);

  lastTs = performance.now();
  rafId = requestAnimationFrame(loop);

  return () => {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    document.removeEventListener('keydown', onKey);
  };
}

/* ============================================================================
   2. IDOL MOSAIC PUZZLE — Real Photographic Sliding Puzzle (assets/idol-artifact.jpg)
   ============================================================================ */
function mountSlidePuzzle(stage, refreshRecords, app) {
  let size = 3;
  let tiles = [];
  let moves = 0;
  let seconds = 0;
  let timerId = null;
  let solved = false;
  let showNumbers = true;

  function shuffleBoard(n) {
    const arr = [...Array(n * n - 1).keys()].map(i => i + 1).concat(0);
    let empty = n * n - 1, prev = -1;
    const steps = n === 3 ? 65 : 140;
    for (let i = 0; i < steps; i++) {
      const r = Math.floor(empty / n), c = empty % n;
      const nb = [];
      if (r > 0) nb.push(empty - n);
      if (r < n - 1) nb.push(empty + n);
      if (c > 0) nb.push(empty - 1);
      if (c < n - 1) nb.push(empty + 1);
      const valid = nb.filter(x => x !== prev);
      const pick = valid[Math.floor(Math.random() * valid.length)];
      [arr[empty], arr[pick]] = [arr[pick], arr[empty]];
      prev = empty; empty = pick;
    }
    return arr;
  }

  function isSolved(arr) {
    for (let i = 0; i < arr.length - 1; i++) if (arr[i] !== i + 1) return false;
    return arr[arr.length - 1] === 0;
  }

  function start(n = size) {
    size = n; tiles = shuffleBoard(size); moves = 0; seconds = 0; solved = false;
    if (timerId) clearInterval(timerId);
    timerId = setInterval(() => {
      if (!solved) {
        seconds += 1;
        const el = stage.querySelector('#puz-time');
        if (el) el.textContent = `${seconds}s`;
      }
    }, 1000);
    render();
  }

  function clickTile(idx) {
    if (solved) return;
    const empty = tiles.indexOf(0);
    const r1 = Math.floor(idx / size), c1 = idx % size;
    const r2 = Math.floor(empty / size), c2 = empty % size;
    if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;

    [tiles[idx], tiles[empty]] = [tiles[empty], tiles[idx]];
    moves += 1;
    playTone(329.63 + (tiles[empty] % 5) * 35, 0.08);

    if (isSolved(tiles)) {
      solved = true; clearInterval(timerId); audio.playIdol();
      const key = size === 3 ? 'puzzle3' : 'puzzle4';
      const prevSec = parseInt(getBest(key, ''), 10);
      if (isNaN(prevSec) || seconds < prevSec) {
        setBest(key, `${seconds}s (${moves} moves)`);
        refreshRecords();
      }
      app.toast(`Immunity won! Idol mosaic solved in ${seconds}s.`);
    }
    render();
  }

  function render() {
    stage.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.85rem;">
        <div class="pill-strip">
          <button class="chip ${size === 3 ? 'active' : ''}" id="puz-3">3×3 Quick</button>
          <button class="chip ${size === 4 ? 'active' : ''}" id="puz-4">4×4 Classic</button>
          <button class="chip ${showNumbers ? 'active' : ''}" id="puz-nums">Tile Numbers</button>
        </div>
        <div style="font-family:var(--font-mono);font-size:0.8rem;display:flex;gap:0.85rem;align-items:center;">
          <span>Moves: <strong>${moves}</strong></span>
          <span>Time: <strong id="puz-time">${seconds}s</strong></span>
          <button class="btn btn-xs" id="puz-reset">Reshuffle</button>
        </div>
      </div>

      ${solved ? `<div style="padding:0.7rem 0.9rem;background:#dcfce7;border:1px solid var(--green);border-radius:5px;margin-bottom:0.85rem;font-weight:600;color:#14532d;">Solved in ${seconds}s and ${moves} moves — Immunity is yours!</div>` : ''}

      <div class="mosaic-wrap">
        <div class="mosaic-board" style="grid-template-columns:repeat(${size}, 1fr);">
          ${tiles.map((val, idx) => {
            if (val === 0) return `<div class="mosaic-tile empty"></div>`;
            const origRow = Math.floor((val - 1) / size);
            const origCol = (val - 1) % size;
            const posX = (origCol / (size - 1)) * 100;
            const posY = (origRow / (size - 1)) * 100;
            const inPlace = val === idx + 1;
            return `
              <button
                class="mosaic-tile ${inPlace ? 'correct' : ''}"
                data-tile="${idx}"
                style="background-image:url('assets/idol-artifact.jpg');background-size:${size * 100}% ${size * 100}%;background-position:${posX}% ${posY}%;"
              >
                ${showNumbers ? `<span class="mosaic-num">${val}</span>` : ''}
              </button>
            `;
          }).join('')}
        </div>

        <div class="mosaic-ref">
          <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--text-3);margin-bottom:0.35rem;text-transform:uppercase;">Target Mosaic</div>
          <img src="assets/idol-artifact.jpg" alt="Target Survivor Idol Mosaic" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:5px;border:1px solid var(--border);display:block;" />
          <p style="font-size:0.74rem;color:var(--text-3);margin:0.45rem 0 0;">Click any tile next to the open slot to slide it into order (1–${size * size - 1}).</p>
        </div>
      </div>
    `;

    stage.querySelector('#puz-3').addEventListener('click', () => start(3));
    stage.querySelector('#puz-4').addEventListener('click', () => start(4));
    stage.querySelector('#puz-nums').addEventListener('click', () => { showNumbers = !showNumbers; render(); });
    stage.querySelector('#puz-reset').addEventListener('click', () => start(size));
    stage.querySelectorAll('[data-tile]').forEach(btn => btn.addEventListener('click', () => clickTile(Number(btn.dataset.tile))));
  }

  start(3);
  return () => { if (timerId) clearInterval(timerId); };
}

/* ============================================================================
   3. FINAL 4 FIRE-MAKING — Atmospheric Tribal Council Photo + Additive Flame Canvas
   ============================================================================ */
function mountFireMaking(stage, refreshRecords, app) {
  const W = 680, H = 330;
  let running = false;
  let rafId = null;
  let lastTs = 0;
  let elapsed = 0;
  let cursor = 0.5;
  let dir = 1;
  let playerFlame = 0;
  let oppFlame = 0;
  let embers = [];
  let winner = null;

  const bgImg = new Image();
  bgImg.src = 'assets/tribal-council.jpg';

  stage.innerHTML = `
    <p style="margin:0 0 0.7rem;font-size:0.83rem;color:var(--text-2);" id="fire-note">
      Press Start, then hit <strong>Strike Flint / Feed Flame (Space)</strong> as the marker crosses the glowing center sweet spot to burn your rope before Carson.
    </p>
    <div class="simm-stage-wrap" style="margin-bottom:0.75rem;">
      <canvas id="fire-canvas" style="width:100%;height:auto;display:block;"></canvas>
    </div>
    <div class="timing-track">
      <div class="timing-zone"></div>
      <div class="timing-cursor" id="fm-cursor" style="left:50%;"></div>
    </div>
    <div style="display:flex;gap:0.6rem;margin-top:0.75rem;align-items:center;flex-wrap:wrap;">
      <button class="btn btn-primary" id="fm-start">Start Fire-Making</button>
      <button class="btn btn-blue" id="fm-hit" style="flex:1;padding:0.65rem;" disabled>Strike Flint / Feed Flame (Space)</button>
      <span style="font-family:var(--font-mono);font-size:0.84rem;min-width:50px;text-align:right;" id="fm-timer">0.0s</span>
    </div>
  `;

  const canvas = stage.querySelector('#fire-canvas');
  const ctx = setupHiDPICanvas(canvas, W, H);
  const noteEl = stage.querySelector('#fire-note');
  const cursorEl = stage.querySelector('#fm-cursor');
  const timerEl = stage.querySelector('#fm-timer');
  const startBtn = stage.querySelector('#fm-start');
  const hitBtn = stage.querySelector('#fm-hit');

  function emitEmbers(cx, cy, count = 16, spread = 95) {
    for (let i = 0; i < count; i++) {
      embers.push({
        x: cx + (Math.random() - 0.5) * 24,
        y: cy,
        vx: (Math.random() - 0.5) * spread,
        vy: -55 - Math.random() * 115,
        r: 1.5 + Math.random() * 2.2,
        life: 0.45 + Math.random() * 0.55,
        color: Math.random() < 0.45 ? '#fef08a' : '#fb923c'
      });
    }
  }

  function start() {
    running = true; elapsed = 0; cursor = 0.1; dir = 1;
    playerFlame = 8; oppFlame = 8; embers = []; winner = null;
    hitBtn.disabled = false;
    startBtn.textContent = 'Restart';
    noteEl.textContent = 'Hit Space or click the blue button inside the glowing amber zone!';
    playTone(293.66, 0.2);
    lastTs = performance.now();
  }

  function strike() {
    if (!running) return;
    const dist = Math.abs(cursor - 0.5);
    if (dist <= 0.088) {
      playerFlame = Math.min(100, playerFlame + 15);
      emitEmbers(190, 260, 26, 130);
      noteEl.textContent = 'Direct flint spark! Flame surged +15%.';
      playTone(523.25, 0.18);
    } else if (dist <= 0.185) {
      playerFlame = Math.min(100, playerFlame + 7);
      emitEmbers(190, 260, 12, 80);
      noteEl.textContent = 'Caught a spark (+7%). Aim dead center for big surges.';
      playTone(392, 0.12);
    } else {
      playerFlame = Math.max(2, playerFlame - 5);
      noteEl.textContent = 'Missed the sweet spot — flame dipped (-5%).';
      audio.playSnuff();
    }
    if (playerFlame >= 100) finish(true);
  }

  function finish(won) {
    running = false; hitBtn.disabled = true; winner = won ? 'player' : 'opp';
    if (won) {
      audio.playIdol();
      noteEl.textContent = `SNAP! Your flame burned through the rope in ${elapsed.toFixed(1)}s — Final 3!`;
      const prev = parseFloat(getBest('fire', '999')) || 999;
      if (elapsed < prev) { setBest('fire', `${elapsed.toFixed(1)}s win`); refreshRecords(); }
      app.toast(`Fire-Making win in ${elapsed.toFixed(1)}s!`);
    } else {
      audio.playSnuff();
      noteEl.textContent = `Carson burned through the rope at ${elapsed.toFixed(1)}s. Hit Restart to try again!`;
    }
  }

  function drawVolumetricFlame(cx, level, label, isSnapped, t, accent) {
    const baseY = 272;
    const ropeY = 74;

    // Overhead rope line (subtle clean steel anchors & glowing braided rope)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 105, ropeY - 10); ctx.lineTo(cx - 105, baseY + 10);
    ctx.moveTo(cx + 105, ropeY - 10); ctx.lineTo(cx + 105, baseY + 10);
    ctx.stroke();

    ctx.strokeStyle = level >= 78 ? '#fca5a5' : 'rgba(245, 222, 179, 0.85)';
    ctx.lineWidth = 3;
    if (isSnapped) {
      ctx.beginPath();
      ctx.moveTo(cx - 105, ropeY); ctx.quadraticCurveTo(cx - 60, ropeY + 26, cx - 32, ropeY + 48);
      ctx.moveTo(cx + 105, ropeY); ctx.quadraticCurveTo(cx + 60, ropeY + 26, cx + 32, ropeY + 48);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(cx - 105, ropeY); ctx.lineTo(cx + 105, ropeY);
      ctx.stroke();
    }

    // Additive layered glowing fire plumes
    if (level > 1) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const maxH = baseY - ropeY + 8;
      const fh = Math.max(18, (level / 100) * maxH);
      const fw = 22 + (level / 100) * 34;

      // Ambient warm radial glow
      const halo = ctx.createRadialGradient(cx, baseY - fh * 0.35, 6, cx, baseY - fh * 0.35, fh * 0.95 + 36);
      halo.addColorStop(0, 'rgba(249, 115, 22, 0.42)');
      halo.addColorStop(0.55, 'rgba(234, 88, 12, 0.14)');
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(cx, baseY - fh * 0.35, fh * 0.95 + 36, 0, Math.PI * 2); ctx.fill();

      // 3 overlapping animated organic flame tongues
      [
        { ox: -fw * 0.28, w: fw * 0.65, h: fh * 0.78, ph: 0.4, c0: 'rgba(194,65,12,0.85)', c1: 'rgba(249,115,22,0.1)' },
        { ox: fw * 0.25, w: fw * 0.62, h: fh * 0.74, ph: 2.1, c0: 'rgba(234,88,12,0.85)', c1: 'rgba(251,191,36,0.1)' },
        { ox: 0, w: fw * 0.8, h: fh, ph: 1.2, c0: 'rgba(251,146,60,0.92)', c1: 'rgba(254,240,138,0.15)' }
      ].forEach(fl => {
        const sway = Math.sin(t * 10 + fl.ph + cx) * (6 + level * 0.06);
        const g = ctx.createLinearGradient(cx + fl.ox, baseY, cx + fl.ox, baseY - fl.h);
        g.addColorStop(0, fl.c0);
        g.addColorStop(0.6, 'rgba(251, 191, 36, 0.7)');
        g.addColorStop(1, fl.c1);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(cx + fl.ox - fl.w, baseY);
        ctx.bezierCurveTo(cx + fl.ox - fl.w * 0.9, baseY - fl.h * 0.45, cx + fl.ox - fl.w * 0.2 + sway, baseY - fl.h * 0.8, cx + fl.ox + sway, baseY - fl.h);
        ctx.bezierCurveTo(cx + fl.ox + fl.w * 0.2 + sway, baseY - fl.h * 0.8, cx + fl.ox + fl.w * 0.9, baseY - fl.h * 0.45, cx + fl.ox + fl.w, baseY);
        ctx.closePath();
        ctx.fill();
      });

      // White-hot inner ember core
      const coreG = ctx.createRadialGradient(cx, baseY - 12, 2, cx, baseY - 16, fw * 0.65);
      coreG.addColorStop(0, 'rgba(255, 251, 235, 0.95)');
      coreG.addColorStop(0.5, 'rgba(253, 224, 71, 0.55)');
      coreG.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = coreG;
      ctx.beginPath(); ctx.ellipse(cx, baseY - 10, fw * 0.65, Math.min(48, fh * 0.45), 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Sleek telemetry pill at bottom
    ctx.fillStyle = 'rgba(9, 13, 22, 0.82)';
    ctx.beginPath();
    ctx.roundRect(cx - 72, 290, 144, 24, 12);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.font = '700 10.5px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${label} · ${Math.round(level)}%`, cx, 305.5);
  }

  function draw(t) {
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, W, H);

    // Rich dark Tribal Council photography backdrop
    if (bgImg.complete && bgImg.naturalWidth > 0) {
      ctx.save();
      ctx.globalAlpha = 0.28;
      ctx.drawImage(bgImg, 0, 0, W, H);
      ctx.restore();
    }

    // Vignette gradient
    const vig = ctx.createLinearGradient(0, 0, 0, H);
    vig.addColorStop(0, 'rgba(9, 13, 22, 0.72)');
    vig.addColorStop(0.55, 'rgba(9, 13, 22, 0.45)');
    vig.addColorStop(1, 'rgba(9, 13, 22, 0.92)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    drawVolumetricFlame(190, playerFlame, 'YOU', winner === 'player', t, '#fde047');
    drawVolumetricFlame(490, oppFlame, 'CARSON', winner === 'opp', t, '#5eead4');

    // Additive sparks
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    embers.forEach(e => {
      ctx.globalAlpha = Math.max(0, e.life * 1.4);
      ctx.fillStyle = e.color;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
    lastTs = ts;
    if (running) {
      elapsed += dt;
      timerEl.textContent = `${elapsed.toFixed(1)}s`;
      const speed = 1.15 + (playerFlame / 100) * 0.65;
      cursor += dir * speed * dt;
      if (cursor >= 0.96) { cursor = 0.96; dir = -1; }
      if (cursor <= 0.04) { cursor = 0.04; dir = 1; }
      cursorEl.style.left = `${cursor * 100}%`;

      oppFlame = Math.min(100, oppFlame + (5.1 + Math.random() * 2.2) * dt);
      if (Math.random() < 0.35 && playerFlame > 10) emitEmbers(190, 260 - playerFlame * 1.1, 1, 45);
      if (Math.random() < 0.35 && oppFlame > 10) emitEmbers(490, 260 - oppFlame * 1.1, 1, 45);
      if (oppFlame >= 100) finish(false);
    }

    embers = embers.filter(e => { e.x += e.vx * dt; e.y += e.vy * dt; e.life -= dt; return e.life > 0; });
    draw(ts / 1000);
    rafId = requestAnimationFrame(loop);
  }

  const onKey = e => {
    if (e.code === 'Space' && running) { e.preventDefault(); strike(); }
  };
  document.addEventListener('keydown', onKey);
  startBtn.addEventListener('click', start);
  hitBtn.addEventListener('click', strike);

  lastTs = performance.now();
  rafId = requestAnimationFrame(loop);
  return () => {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    document.removeEventListener('keydown', onKey);
  };
}

/* ============================================================================
   4. MEMORY TOTEM — Backlit Medallions with Pentatonic Chime Notes
   ============================================================================ */
function mountMemoryTotem(stage, refreshRecords, app) {
  let sequence = [];
  let userStep = 0;
  let round = 0;
  let locked = true;
  let timeouts = [];

  function clearAllTimers() { timeouts.forEach(t => clearTimeout(t)); timeouts = []; }
  function start() { clearAllTimers(); sequence = []; round = 0; nextRound(); }

  function nextRound() {
    round += 1; userStep = 0; locked = true;
    sequence.push(Math.floor(Math.random() * TOTEM_SYMBOLS.length));
    setStatus(`Round ${round} — Watch & listen (${sequence.length} ${sequence.length === 1 ? 'symbol' : 'symbols'})…`);
    const roundEl = stage.querySelector('#mem-round');
    if (roundEl) roundEl.textContent = String(round);

    const stepMs = Math.max(410, 700 - round * 28);
    sequence.forEach((symIdx, i) => {
      timeouts.push(setTimeout(() => flashSymbol(symIdx, stepMs * 0.65), 420 + i * stepMs));
    });
    timeouts.push(setTimeout(() => {
      locked = false;
      setStatus(`Your turn — repeat all ${sequence.length} ${sequence.length === 1 ? 'symbol' : 'symbols'} in order.`);
    }, 420 + sequence.length * stepMs + 100));
  }

  function flashSymbol(idx, dur = 360) {
    const btn = stage.querySelector(`[data-sym="${idx}"]`);
    if (!btn) return;
    btn.classList.add('lit');
    playTone(TOTEM_SYMBOLS[idx].freq, 0.28);
    timeouts.push(setTimeout(() => btn.classList.remove('lit'), dur));
  }

  function setStatus(txt) {
    const el = stage.querySelector('#mem-status');
    if (el) el.textContent = txt;
  }

  function pickSymbol(idx) {
    if (locked) return;
    flashSymbol(idx, 240);
    if (idx !== sequence[userStep]) {
      locked = true; audio.playSnuff();
      const cleared = round - 1;
      setStatus(`Wrong totem — you cleared ${cleared} ${cleared === 1 ? 'round' : 'rounds'}.`);
      const prev = parseInt((getBest('memory', 'Round 0').match(/\d+/) || ['0'])[0], 10);
      if (cleared > prev) {
        setBest('memory', `Round ${cleared}`);
        refreshRecords();
        app.toast(`New Memory Totem record: Round ${cleared}!`);
      }
      return;
    }
    userStep += 1;
    if (userStep >= sequence.length) {
      locked = true; audio.playChime();
      setStatus(`Round ${round} cleared!`);
      const prev = parseInt((getBest('memory', 'Round 0').match(/\d+/) || ['0'])[0], 10);
      if (round > prev) { setBest('memory', `Round ${round}`); refreshRecords(); }
      timeouts.push(setTimeout(nextRound, 820));
    }
  }

  stage.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.85rem;">
      <div id="mem-status" style="font-size:0.84rem;font-weight:600;color:var(--text);">Press Start to watch the first medallion sequence.</div>
      <div style="display:flex;gap:0.6rem;align-items:center;">
        <span style="font-family:var(--font-mono);font-size:0.8rem;">Round: <strong id="mem-round">0</strong></span>
        <button class="btn btn-primary btn-xs" id="mem-start">Start Challenge</button>
      </div>
    </div>
    <div class="totem-board">
      <div class="totem-grid">
        ${TOTEM_SYMBOLS.map((s, idx) => `
          <button class="totem-btn" data-sym="${idx}" style="--sym-color:${s.color};">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${s.svg}</svg>
            <span>${s.label}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;

  stage.querySelector('#mem-start').addEventListener('click', start);
  stage.querySelectorAll('[data-sym]').forEach(btn => btn.addEventListener('click', () => pickSymbol(Number(btn.dataset.sym))));

  return () => clearAllTimers();
}
