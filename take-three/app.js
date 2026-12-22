(function () {
  'use strict';
  var A = window.TakeAudio, view = document.getElementById('view'), $ = function (id) { return document.getElementById(id); };
  var SLOTS = [
    { name: 'Natural', how: 'The way you\u2019d say it to a friend.' },
    { name: 'Bigger', how: 'More than feels comfortable.' },
    { name: 'Quieter', how: 'So small it feels like too little.' }
  ];
  var KINDS = { commercial: 'Commercial', narration: 'Narration', character: 'Character' };
  var PACKS = [
    ['plan', 'Four-week plan', 'Start here. Three to five short scripts a week.'],
    ['emotions', 'Emotions', 'The same words in different situations, so the feeling comes from what\u2019s happening.'],
    ['movies', 'Animated movies', 'Original scenes for the kinds of characters you meet in a family film.'],
    ['epic', 'Epic adventure', 'Young heroes, rivals and mentors, for anyone who grew up on fantasy series.'],
    ['ads', 'Commercials', 'Four very different sells, from cartoon pirate to a whisper.'],
    ['yours', 'Your scripts', 'Paste in anything you want to practice.']
  ];
  var tab = 'plan';
  var WEEKS = { 1: 'Sounding like yourself', 2: 'Clarity and timing', 3: 'Emotion and pace', 4: 'Character' };

  // ---------- Saved state: notes and choices in localStorage, audio in IndexedDB ----------
  var KEY = 'take-three', state = { marks: {}, notes: {}, picks: {}, custom: [], room: null };
  try { Object.assign(state, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  var takes = {}, dbp = null;
  function db() {
    return dbp || (dbp = new Promise(function (res, rej) {
      var r = indexedDB.open('take-three', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('meta'); r.result.createObjectStore('audio'); };
      r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); };
    }));
  }
  async function tx(mode, fn) {
    var d = await db();
    return new Promise(function (res, rej) {
      var t = d.transaction(['meta', 'audio'], mode), out = fn(t.objectStore('meta'), t.objectStore('audio'));
      t.oncomplete = function () { res(out && 'result' in out ? out.result : undefined); };
      t.onerror = t.onabort = function () { rej(t.error); };
    });
  }
  async function loadTakes() {
    var keys = await tx('readonly', function (m) { return m.getAllKeys(); }), vals = await tx('readonly', function (m) { return m.getAll(); });
    keys.forEach(function (k, i) { takes[k] = vals[i]; });
  }
  async function putTake(key, meta, audio) { await tx('readwrite', function (m, a) { m.put(meta, key); a.put(audio, key); }); takes[key] = meta; }
  async function dropTake(key) {
    await tx('readwrite', function (m, a) { m.delete(key); a.delete(key); }); delete takes[key];
    Object.keys(state.picks).forEach(function (k) { if (state.picks[k] === key) delete state.picks[k]; }); save();
  }
  function getAudio(key) { return tx('readonly', function (m, a) { return a.get(key); }); }

  // ---------- Small helpers ----------
  function h(tag, props) {
    var el = document.createElement(tag), p = props || {};
    Object.keys(p).forEach(function (k) {
      if (p[k] == null || p[k] === false) return;
      if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), p[k]);
      else if (k === 'class') el.className = p[k];
      else el.setAttribute(k, p[k] === true ? '' : p[k]);
    });
    for (var i = 2; i < arguments.length; i++) [].concat(arguments[i]).forEach(function (c) { if (c != null && c !== false) el.append(c); });
    return el;
  }
  function clock(s) { s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function all() { return window.SCRIPTS.concat(state.custom); }
  function find(id) { return all().find(function (s) { return s.id === id; }); }
  function slotsOf(s) { return (s && s.slots) || SLOTS; }
  function takeCount(id) { return slotsOf(find(id)).filter(function (_, i) { return takes[id + ':' + i]; }).length; }
  function fmt(db) { return isFinite(db) ? Math.round(db) + ' dB' : 'silent'; }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

  function levelAdvice(peak) {
    if (!(peak > -55)) return ['bad', 'Almost silent. Check that the right microphone is selected.'];
    if (peak > -1) return ['bad', 'Too loud, so it\u2019s probably distorted. Back away or turn the mic down.'];
    if (peak > -5) return ['warn', 'A little hot. Move back a few inches.'];
    if (peak >= -14) return ['good', 'Good level.'];
    if (peak >= -22) return ['warn', 'A bit quiet. Move closer.'];
    return ['bad', 'Too quiet. Move to about a hand-span from the mic.'];
  }
  function roomAdvice(rms) {
    if (!isFinite(rms)) return ['warn', 'Pure silence', 'Your mic may be muted, or your browser is removing the background sound. Record a take to check it can hear you.'];
    if (rms <= -60) return ['good', 'Very quiet', 'This meets the noise limit audiobook platforms ask for.'];
    if (rms <= -48) return ['good', 'Fine for practice', 'To get quieter, turn off fans and move away from the fridge or window.'];
    return ['bad', 'Noisy', 'Try a closet full of clothes, close the window, and switch off anything that hums.'];
  }

  // ---------- VU meter ----------
  function makeVu(host) {
    var ticks = '', labels = '', marks = [[-40, '40'], [-30, '30'], [-20, '20'], [-12, '12'], [-6, '6'], [0, '0']];
    marks.forEach(function (m) {
      var a = angle(m[0]) * Math.PI / 180, s = Math.sin(a), c = -Math.cos(a), hot = m[0] > -6;
      ticks += '<line x1="' + (100 + 74 * s) + '" y1="' + (104 + 74 * c) + '" x2="' + (100 + 82 * s) + '" y2="' + (104 + 82 * c) + '" stroke="' + (hot ? '#B3122E' : '#2A1218') + '" stroke-width="2"/>';
      labels += '<text x="' + (100 + 92 * s) + '" y="' + (107 + 92 * c) + '" fill="' + (hot ? '#B3122E' : '#2A1218') + '">' + m[1] + '</text>';
    });
    function arc(r, from, to) { var p = function (d) { var a = angle(d) * Math.PI / 180; return (100 + r * Math.sin(a)) + ' ' + (104 - r * Math.cos(a)); }; return 'M' + p(from) + 'A' + r + ' ' + r + ' 0 0 1 ' + p(to); }
    host.innerHTML = '<svg viewBox="0 0 200 112"><rect width="200" height="112" rx="10" fill="#F9E7BF"/><path d="' + arc(74, -40, -6) + '" fill="none" stroke="#2A1218" stroke-width="2"/><path d="' + arc(74, -12, -6) + '" fill="none" stroke="#2F7D53" stroke-width="6"/><path d="' + arc(74, -6, 0) + '" fill="none" stroke="#B3122E" stroke-width="6"/>' + ticks + '<g font-size="11" font-weight="600" text-anchor="middle">' + labels + '</g><line class="needle" x1="100" y1="104" x2="100" y2="28" stroke="#2A1218" stroke-width="2.5" stroke-linecap="round"/><circle cx="100" cy="104" r="9" fill="#2A1218"/></svg>';
    var needle = host.querySelector('.needle'), cur = -40;
    set(-40);
    function set(d) { needle.setAttribute('transform', 'rotate(' + angle(d) + ' 100 104)'); }
    return function (peak) { var d = Math.max(-40, Math.min(0, A.db20(peak))); cur = d > cur ? cur + (d - cur) * 0.6 : cur + (d - cur) * 0.12; set(cur); };
  }
  function angle(d) { return -48 + 96 * (Math.max(-40, Math.min(0, d)) + 40) / 40; }

  // ---------- Recording ----------
  var session = null, vu = makeVu($('vu'));
  function micProblem(e) {
    if (e && e.message === 'unsupported') return 'This browser can\u2019t record here. Open the page in a current version of Chrome, Safari, Firefox or Edge.';
    if (e && e.name === 'NotAllowedError') return 'The microphone is blocked. Allow it in your browser\u2019s site settings, then try again.';
    if (e && e.name === 'NotFoundError') return 'No microphone found. Plug one in, then try again.';
    return 'The microphone wouldn\u2019t open. Close other apps that might be using it, then try again.';
  }
  // Resolves with {x, rate}, or null if discarded. opts: {count, limit, tip, scroll}
  async function record(opts) {
    if (session) return null;
    stopPlayback();
    var s = session = { done: false }, finish, result = new Promise(function (r) { finish = r; }), timer = null, begun = 0;
    try { s.mic = await A.openMic(function (p) { vu(p); }); } catch (e) { session = null; throw e; }
    if (s.done) { s.mic.close(); session = null; return null; }
    s.end = function (keep) {
      if (s.done) return;
      s.done = true; clearInterval(timer); clearTimeout(timer);
      var x = s.mic.close(), rate = s.mic.rate, ok = keep && begun && x.length > rate * 0.3;
      session = null; $('booth').hidden = true; document.body.classList.remove('is-recording');
      finish(ok ? { x: x, rate: rate } : null);
    };
    s.mic.onEnded(function () { s.end(true); });
    $('booth').hidden = false; $('tip').textContent = opts.tip; $('time').textContent = '';
    $('stop').disabled = true; $('cancel').focus();
    var n = opts.count;
    (function tick() {
      if (s.done) return;
      if (n > 0) { $('onair').textContent = 'In ' + n; n--; timer = setTimeout(tick, 800); return; }
      s.mic.start(); begun = Date.now();
      document.body.classList.add('is-recording');
      $('onair').textContent = 'On air'; $('stop').disabled = false; $('stop').focus();
      timer = setInterval(function () {
        var t = (Date.now() - begun) / 1000;
        $('time').textContent = clock(Math.floor(t)) + (opts.of ? ' / ' + clock(opts.of) : '');
        if (opts.onTime) opts.onTime(t);
        if (t >= (opts.limit || 300)) s.end(true);
      }, 100);
    })();
    return result;
  }
  $('stop').addEventListener('click', function () { if (session) session.end(true); });
  $('cancel').addEventListener('click', function () { if (session) session.end(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && session && session.end) session.end(false); });

  // ---------- Playback ----------
  var player = new Audio(), playing = null;
  function stopPlayback() {
    player.pause();
    if (playing) { URL.revokeObjectURL(playing.url); playing.ui(0, false); playing = null; }
  }
  async function toggle(key, ui) {
    var same = playing && playing.key === key;
    stopPlayback();
    if (same) return;
    var buf = await getAudio(key);
    if (!buf) return;
    var url = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
    playing = { key: key, ui: ui, url: url };
    player.src = url;
    await player.play();
    ui(0, true);
    (function frame() {
      if (!playing || playing.url !== url) return;
      ui(player.currentTime / (player.duration || 1), true);
      requestAnimationFrame(frame);
    })();
  }
  player.addEventListener('ended', stopPlayback);

  function strip(key) {
    var t = takes[key], wave = h('span', { class: 'wave', 'aria-hidden': 'true' }), max = Math.max.apply(null, t.bars.concat(0.05));
    var bs = t.bars.map(function (b) { var i = h('i', { style: 'height:' + Math.max(6, Math.round(100 * b / max)) + '%' }); wave.append(i); return i; });
    var btn = h('button', { class: 'play', type: 'button', 'aria-label': 'Play' });
    btn.addEventListener('click', function () {
      toggle(key, function (f, on) {
        btn.classList.toggle('is-on', on); btn.setAttribute('aria-label', on ? 'Stop' : 'Play');
        bs.forEach(function (b, i) { b.classList.toggle('is-past', on && i / bs.length < f); });
      }).catch(function () { stopPlayback(); });
    });
    return h('div', { class: 'strip' }, btn, wave, h('span', { class: 'strip__t' }, clock(t.secs)));
  }

  async function download(key, polished) {
    var s = find(key.split(':')[0]), slot = +key.split(':')[1], buf = await getAudio(key);
    if (polished) { var w = A.unwav(buf); buf = A.wav(A.polish(w.x, w.rate), w.rate); }
    var url = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
    var a = h('a', { href: url, download: slug(s ? s.title : 'take') + '_' + slotsOf(s)[slot].name.toLowerCase() + (polished ? '_leveled' : '') + '.wav' });
    document.body.append(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
  }

  // ---------- Script text: words you can mark ----------
  // Mark values: 1 = key word, 2 = breath after, 3 = both.
  function tokenize(text) {
    var n = 0;
    return text.split('\n\n').map(function (p) {
      var out = { cue: '', name: '', words: [] }, m;
      if ((m = p.match(/^\(([^)]*)\)\s*/))) { out.cue = m[1]; p = p.slice(m[0].length); }
      if ((m = p.match(/^([A-Z]{2,}):\s*/))) { out.name = m[1]; p = p.slice(m[0].length); }
      p.split(/\s+/).filter(Boolean).forEach(function (w) {
        out.words.push({ i: n++, t: w.replace(/[*|]/g, ''), sug: (/\*/.test(w) ? 1 : 0) + (/\|/.test(w) ? 2 : 0) });
      });
      return out;
    });
  }
  function suggested(s) { var m = {}; tokenize(s.text).forEach(function (p) { p.words.forEach(function (w) { if (w.sug) m[w.i] = w.sug; }); }); return m; }

  function page(s) {
    var editing = false, box = h('div', { class: 'sheet__text' });
    function marks() { return state.marks[s.id] || (state.marks[s.id] = suggested(s)); }
    function draw() {
      var ms = marks();
      box.replaceChildren.apply(box, tokenize(s.text).map(function (p) {
        var el = h('p');
        if (p.name) el.append(h('b', { class: 'who' }, p.name));
        if (p.cue) el.append(h('span', { class: 'cue' }, p.cue));
        p.words.forEach(function (w) {
          var m = ms[w.i] || 0, word = editing
            ? h('button', { type: 'button', 'data-i': w.i, class: 'w' + (m & 1 ? ' key' : ''), 'aria-label': w.t + ['', ', key word', ', breath after', ', key word, breath after'][m] }, w.t)
            : (m & 1 ? h('span', { class: 'key' }, w.t) : w.t);
          el.append(word, m & 2 ? h('span', { class: 'breath', 'aria-hidden': 'true' }, ' / ') : ' ');
        });
        return el;
      }));
      box.classList.toggle('is-editing', editing);
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-i]'); if (!b) return;
      var ms = marks(), i = b.dataset.i; ms[i] = ((ms[i] || 0) + 1) % 4; if (!ms[i]) delete ms[i];
      save(); draw(); box.querySelector('[data-i="' + i + '"]').focus();
    });
    var help = h('p', { class: 'sheet__help', hidden: true }, 'Tap a word to step through: highlight, breath after it, both, clear.');
    var edit = h('button', { class: 'link', type: 'button', onclick: function () { editing = !editing; edit.textContent = editing ? 'Done marking' : 'Mark up script'; help.hidden = !editing; clear.hidden = !editing; draw(); } }, 'Mark up script');
    var clear = h('button', { class: 'link', type: 'button', hidden: true, onclick: function () { state.marks[s.id] = {}; save(); draw(); } }, 'Clear marks');
    draw();
    return h('article', { class: 'sheet' },
      h('div', { class: 'sheet__bar' }, h('span', null, 'Highlight = key word, / = breath'), h('span', { class: 'sheet__tools' }, clear, edit)),
      help, box, s.source ? h('p', { class: 'sheet__src' }, 'From ' + s.source) : null);
  }

  // ---------- Views ----------
  function home() {
    var next = window.SCRIPTS.find(function (s) { return !takeCount(s.id); }) || window.SCRIPTS[0], started = Object.keys(takes).length;
    var meter = h('div', { class: 'vu vu--hero', 'aria-hidden': 'true' }); var set = makeVu(meter); for (var i = 0; i < 30; i++) set(0.36);
    var tabs = h('div', { class: 'tabs', role: 'group', 'aria-label': 'Script collections' }), list = h('div');
    function show() {
      tabs.replaceChildren.apply(tabs, PACKS.map(function (p) {
        return h('button', { type: 'button', 'aria-pressed': String(p[0] === tab), onclick: function () { tab = p[0]; show(); tabs.children[PACKS.indexOf(p)].focus(); } }, p[1]);
      }));
      var pack = PACKS.find(function (p) { return p[0] === tab; }), out = [h('p', { class: 'pack__about' }, pack[2])];
      if (tab === 'plan') Object.keys(WEEKS).forEach(function (w) {
        out.push(h('section', { class: 'week' }, h('h3', null, 'Week ' + w, h('span', null, WEEKS[w])),
          h('ul', { class: 'cards' }, window.SCRIPTS.filter(function (s) { return s.week == w; }).map(card))));
      });
      else if (tab === 'yours') out.push(h('ul', { class: 'cards' }, state.custom.map(card), h('li', null, h('a', { class: 'card card--add', href: '#/new' }, 'Add a script'))));
      else out.push(h('ul', { class: 'cards' }, window.SCRIPTS.filter(function (s) { return s.pack === tab; }).map(card)));
      if (tab === 'movies' || tab === 'epic') out.push(h('p', { class: 'fine measure pack__tip' }, 'Want to work on a scene from a film or show you love? ', h('a', { href: '#/new' }, 'Add it as your own script'), ' and keep the recording private. Try the character your way, not as an impression. ', h('a', { href: '#/guide' }, 'How animated films use voices')));
      list.replaceChildren.apply(list, out);
    }
    show();
    return [
      h('section', { class: 'hero' },
        h('div', { class: 'hero__text' },
          h('h1', null, 'Say it three ways. Keep the best one.'),
          h('p', { class: 'lead' }, 'A voice acting booth for total beginners. Pick a script, record three takes, and finish the month with samples you can share.'),
          h('div', { class: 'row' }, h('a', { class: 'btn', href: '#/script/' + next.id }, (started ? 'Next up: ' : 'Start with ') + next.title), h('a', { class: 'btn btn--ghost', href: '#/guide' }, 'Set up your space'))),
        h('div', { class: 'console' }, meter, roomCheck())),
      h('h2', null, 'Scripts'), tabs, list
    ];
  }
  function card(s) {
    var n = takeCount(s.id), sl = slotsOf(s);
    return h('li', null, h('a', { class: 'card', href: '#/script/' + s.id },
      h('b', null, s.title), h('span', null, s.type + ', ' + clock(s.secs)),
      h('span', { class: 'lamps', 'aria-label': n + ' of ' + sl.length + ' takes recorded' }, sl.map(function (_, i) { return h('i', { class: takes[s.id + ':' + i] ? 'on' : null }); }))));
  }

  function roomCheck() {
    var out = h('p', { class: 'room__out' }), btn = h('button', { class: 'btn btn--ghost', type: 'button' }, 'Check my room');
    function show() {
      if (!state.room) { out.textContent = 'Five seconds of silence tells you if your space is quiet enough.'; return; }
      var r = state.room.rms == null ? -Infinity : state.room.rms, a = roomAdvice(r);
      out.replaceChildren(h('b', { class: a[0] }, a[1] + ' (' + fmt(r) + ')'), ' ' + a[2]); btn.textContent = 'Check again';
    }
    btn.addEventListener('click', async function () {
      btn.disabled = true;
      try {
        var r = await record({ count: 2, limit: 5, tip: 'Stay silent for five seconds.' });
        if (r) { var v = A.measure(r.x.subarray(Math.floor(r.rate * 0.5))).rms; state.room = { rms: isFinite(v) ? v : null }; save(); }
        show();
      } catch (e) { out.replaceChildren(h('b', { class: 'bad' }, micProblem(e))); }
      btn.disabled = false;
    });
    show();
    return h('div', { class: 'room' }, out, btn);
  }

  function scriptView(id) {
    var s = find(id); if (!s) return missing();
    var slots = slotsOf(s); tab = s.pack || (s.week ? 'plan' : 'yours');
    var err = h('p', { class: 'error', role: 'alert', hidden: true }), rows = h('ol', { class: 'takes' }), sheet = page(s), follow = false;
    function draw() { rows.replaceChildren.apply(rows, slots.map(row)); }
    function row(slot, i) {
      var key = s.id + ':' + i, t = takes[key], picked = state.picks[s.slot] === key;
      var rec = h('button', { class: t ? 'link' : 'btn btn--rec', type: 'button', 'aria-label': (t ? 'Record again: ' : 'Record: ') + slot.name, onclick: function () { go(i); } }, t ? 'Record again' : 'Record');
      if (!t) return h('li', { class: 'take' }, h('div', { class: 'take__head' }, h('div', null, h('b', null, slot.name), h('p', null, slot.how)), rec));
      var a = levelAdvice(t.peak == null ? -Infinity : t.peak);
      return h('li', { class: 'take is-done' },
        h('div', { class: 'take__head' }, h('b', null, slot.name), picked ? h('span', { class: 'tag' }, KINDS[s.slot] + ' sample') : null),
        strip(key),
        h('p', { class: 'take__level' }, h('b', { class: a[0] }, 'Peak ' + fmt(t.peak == null ? -Infinity : t.peak) + '.'), ' ' + a[1]),
        h('div', { class: 'take__do' },
          h('button', { class: 'link', type: 'button', onclick: function () { if (picked) delete state.picks[s.slot]; else state.picks[s.slot] = key; save(); draw(); } }, picked ? 'Remove from samples' : 'Use as my ' + KINDS[s.slot].toLowerCase() + ' sample'),
          h('button', { class: 'link', type: 'button', onclick: function () { download(key, false); } }, 'Download'), rec,
          h('button', { class: 'link', type: 'button', onclick: async function () { if (confirm('Delete this take? You can\u2019t get it back.')) { stopPlayback(); await dropTake(key); draw(); } } }, 'Delete')));
    }
    async function go(i) {
      var key = s.id + ':' + i; err.hidden = true;
      if (takes[key] && !confirm('Record over your \u201c' + slots[i].name + '\u201d take? The old one will be replaced.')) return;
      sheet.scrollIntoView({ block: 'start' });
      try {
        var top = scrollY, r = await record({ count: 3, of: s.secs, tip: slots[i].name + ': ' + slots[i].how, onTime: function (t) {
          if (!follow) return;
          var room = Math.max(0, sheet.getBoundingClientRect().bottom + scrollY - innerHeight + 130 - top), f = Math.max(0, Math.min(1, (t / s.secs - 0.12) / 0.8));
          scrollTo({ top: top + room * f, behavior: 'instant' });
        } });
        if (!r) return;
        var m = A.measure(r.x);
        await putTake(key, { secs: r.x.length / r.rate, peak: isFinite(m.peak) ? m.peak : null, rms: isFinite(m.rms) ? m.rms : null, bars: A.bars(r.x, 56), at: Date.now() }, A.wav(r.x, r.rate));
        if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
        draw(); rows.children[i].scrollIntoView({ block: 'nearest' }); rows.children[i].querySelector('.play').focus();
      } catch (e) {
        err.textContent = /Quota/.test(e && e.name) ? 'This device is out of space for recordings. Download and delete some takes, then try again.' : micProblem(e);
        err.hidden = false; err.scrollIntoView({ block: 'center' });
      }
    }
    draw();
    var note = h('textarea', { id: 'note', rows: 3, placeholder: 'One thing to fix next time' }); note.value = state.notes[s.id] || '';
    note.addEventListener('input', function () { state.notes[s.id] = note.value; save(); });
    var auto = h('input', { type: 'checkbox', onchange: function () { follow = this.checked; } });
    return [
      h('a', { class: 'back', href: '#/' }, 'All scripts'),
      h('div', { class: 'title' }, h('h1', { class: 'h1--sm' }, s.title), h('p', null, [s.type, s.level, 'about ' + clock(s.secs)].filter(Boolean).join(' \u00b7 '))),
      h('div', { class: 'studio' },
        h('div', { class: 'studio__left' }, sheet, s.secs > 40 ? h('label', { class: 'check' }, auto, 'Scroll the script for me while I record') : null),
        h('div', { class: 'studio__right' },
          h('dl', { class: 'direct' }, h('dt', null, 'You\u2019re talking to'), h('dd', null, s.to || 'Decide on one real person before you start.'), h('dt', null, 'Direction'), h('dd', null, s.note || 'What do you want from them, and what just happened?')),
          h('h2', { class: 'h2--sm' }, 'Your takes'), err, rows,
          h('label', { class: 'label', for: 'note' }, 'Notes'), note,
          String(s.id).charAt(0) === 'c' ? h('button', { class: 'link', type: 'button', onclick: async function () {
            if (!confirm('Delete this script and its takes?')) return;
            for (var i = 0; i < 3; i++) if (takes[s.id + ':' + i]) await dropTake(s.id + ':' + i);
            state.custom = state.custom.filter(function (c) { return c.id !== s.id; }); delete state.marks[s.id]; delete state.notes[s.id]; save(); location.hash = '#/';
          } }, 'Delete this script') : null))
    ];
  }

  function newView() {
    var title = h('input', { id: 'nt', required: true, maxlength: 80 }), text = h('textarea', { id: 'nx', rows: 10, required: true }), to = h('input', { id: 'nw', maxlength: 160 });
    var kind = h('select', { id: 'nk' }, Object.keys(KINDS).map(function (k) { return h('option', { value: k }, KINDS[k]); }));
    return [h('a', { class: 'back', href: '#/' }, 'All scripts'), h('h1', { class: 'h1--sm' }, 'Add a script'),
      h('form', { class: 'form', onsubmit: function (e) {
        e.preventDefault();
        var body = text.value.replace(/\r/g, '').replace(/[*|]/g, '').trim().replace(/\n\s*\n+/g, '\n\n'); if (!body || !title.value.trim()) return;
        var s = { id: 'c' + Date.now(), title: title.value.trim(), type: KINDS[kind.value], slot: kind.value, to: to.value.trim(), note: '', secs: Math.max(5, Math.round(body.split(/\s+/).length / 150 * 12) * 5), text: body };
        state.custom.push(s); save(); location.hash = '#/script/' + s.id;
      } },
        h('label', { class: 'label', for: 'nt' }, 'Title'), title, h('label', { class: 'label', for: 'nk' }, 'Kind'), kind,
        h('label', { class: 'label', for: 'nw' }, 'Who are you talking to?'), to,
        h('label', { class: 'label', for: 'nx' }, 'Script'), text,
        h('p', { class: 'fine' }, 'Transcribing an ad you like is great practice. Keep those recordings private, since the script belongs to someone else.'),
        h('button', { class: 'btn', type: 'submit' }, 'Save script'))];
  }

  var STEPS = [
    ['Loosen up', 'Roll your shoulders. Massage your jaw. Yawn on purpose, twice.'],
    ['Lip trills', 'Blow air through loose lips like a horse. Slide from low to high and back down.'],
    ['Hum and open', 'Hum gently, then open into \u201cmah, may, mee, moh, moo.\u201d'],
    ['Tongue twisters', '\u201cUnique New York.\u201d \u201cRed leather, yellow leather.\u201d Slow and exact before fast.'],
    ['Talk to someone', 'Tell an imaginary friend about your day, out loud. That\u2019s the voice to bring to the mic.']
  ];
  var warmTimer = null;
  function warmView() {
    var at = -1, left = 0, big = h('p', { class: 'warm__n' }, '5:00'), btn = h('button', { class: 'btn', type: 'button' }, 'Start'), skip = h('button', { class: 'btn btn--ghost', type: 'button', hidden: true }, 'Next step'), live = h('p', { class: 'sr', role: 'status' });
    var lis = STEPS.map(function (s) { return h('li', null, h('b', null, s[0]), h('span', null, s[1])); });
    function step(i) {
      clearInterval(warmTimer); at = i; left = 60;
      lis.forEach(function (l, k) { l.className = k === i ? 'is-now' : k < i ? 'is-past' : ''; });
      if (i >= STEPS.length) { big.textContent = 'Ready'; btn.hidden = false; btn.textContent = 'Go again'; skip.hidden = true; live.textContent = 'Warm-up finished'; return; }
      live.textContent = STEPS[i][0]; big.textContent = '1:00'; btn.hidden = true; skip.hidden = false;
      warmTimer = setInterval(function () { left--; big.textContent = clock(left); if (left <= 0) step(at + 1); }, 1000);
    }
    btn.addEventListener('click', function () { step(0); skip.focus(); }); skip.addEventListener('click', function () { step(at + 1); if (at >= STEPS.length) btn.focus(); });
    return [h('h1', { class: 'h1--sm' }, 'Five-minute warm-up'), h('p', { class: 'lead' }, 'A minute each. Stop if anything hurts, and save shouting and growling for the end of a session.'),
      h('div', { class: 'warm' }, h('div', { class: 'warm__clock' }, big, h('div', { class: 'row' }, btn, skip), live), h('ol', { class: 'warm__steps' }, lis))];
  }

  function samplesView() {
    var notes = { commercial: 'Natural, like you\u2019re talking to one person.', narration: 'Clear and easy to follow.', character: 'Someone who isn\u2019t you.' };
    return [h('h1', { class: 'h1--sm' }, 'Your samples'),
      h('p', { class: 'lead' }, 'Three short pieces are enough for volunteer and beginner projects. Put your strongest first, and call them samples, not a demo.'),
      h('ul', { class: 'samples' }, Object.keys(KINDS).map(function (k) {
        var key = state.picks[k], s = key && takes[key] && find(key.split(':')[0]);
        if (!s) return h('li', { class: 'sample is-empty' }, h('h2', { class: 'h2--sm' }, KINDS[k]), h('p', null, notes[k]), h('a', { href: '#/script/' + window.SCRIPTS.find(function (x) { return x.slot === k; }).id }, 'Record one'));
        return h('li', { class: 'sample' }, h('h2', { class: 'h2--sm' }, KINDS[k]), h('p', null, h('a', { href: '#/script/' + s.id }, s.title), ', ' + slotsOf(s)[+key.split(':')[1]].name.toLowerCase() + ' take'), strip(key),
          h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: function () { download(key, true); } }, 'Download leveled'), h('button', { class: 'link', type: 'button', onclick: function () { download(key, false); } }, 'Original')));
      })),
      h('p', { class: 'fine measure' }, '\u201cLeveled\u201d removes low rumble, sets the average loudness to about -20 dB and holds peaks under -3 dB. It can\u2019t remove echo or background noise. Recordings live only in this browser, and clearing its data deletes them, so download anything you want to keep.')];
  }

  function guideView() {
    var L = function (href, t) { return h('a', { href: href, target: '_blank', rel: 'noopener' }, t); };
    var copy = h('button', { class: 'btn', type: 'button', onclick: async function () {
      try { var r = await fetch('coach-prompt.txt'); if (!r.ok) throw 0; await navigator.clipboard.writeText(await r.text()); copy.textContent = 'Copied'; } catch (e) { copy.textContent = 'Couldn\u2019t copy. Open it below.'; }
      setTimeout(function () { copy.textContent = 'Copy the prompt'; }, 2500);
    } }, 'Copy the prompt');
    return [h('h1', { class: 'h1--sm' }, 'Start from zero'), h('p', { class: 'lead' }, 'Use the microphone you have. A soft, quiet room does more for your sound than an expensive mic.'),
      h('div', { class: 'guide' },
        h('section', null, h('h2', null, 'Set up in ten minutes'), h('ol', { class: 'nums' },
          h('li', null, h('b', null, 'Find the softest spot.'), ' A closet full of clothes is ideal. Or face a bed or sofa with a blanket behind you.'),
          h('li', null, h('b', null, 'Turn off what hums.'), ' Fans, heating, notifications. Then run the ', h('a', { href: '#/' }, 'room check'), '.'),
          h('li', null, h('b', null, 'Place the mic.'), ' Mouth height, a hand-span away, a little to one side so your breath misses it.'),
          h('li', null, h('b', null, 'Watch the needle.'), ' Your loudest words should land in the green.'),
          h('li', null, h('b', null, 'Listen on headphones.'), ' Echo means add soft things. Popping on P and B means angle the mic further away.'))),
        h('section', null, h('h2', null, 'Before every read'), h('p', null, 'Who am I talking to? What do I want from them? What just happened? A read that sounds flat has usually skipped one of these.'),
          h('p', null, 'Then practice about 30 minutes a day, five days a week. Take the other two off.')),
        h('section', null, h('h2', null, 'If you dream of animated films'),
          h('p', null, 'Voice acting for animation is acting first. These four habits build it:'),
          h('ol', { class: 'nums' },
            h('li', null, h('b', null, 'Watch with your eyes closed.'), ' Play one scene and listen for where the character breathes, speeds up and changes their mind.'),
            h('li', null, h('b', null, 'Move while you record.'), ' If the character is climbing, reach. The body changes the voice.'),
            h('li', null, h('b', null, 'Play the situation.'), ' \u201cSad\u201d sounds fake. \u201cHe missed the recital\u201d doesn\u2019t. The Emotions scripts train exactly this.'),
            h('li', null, h('b', null, 'Build voices from people.'), ' Start with how someone thinks and moves. Pitch comes last.')),
          h('p', null, 'Studios often record temporary \u201cscratch\u201d voices while a film is being made, sometimes with their own staff. Groups of voice actors, called loop groups, fill in the crowds and background. Most people reach that work through classes, an animation demo and smaller projects first.'),
          h('p', null, 'A good person to learn from: Dee Bradley Baker, who voiced Appa and Momo in ', h('i', null, 'Avatar: The Last Airbender'), ', runs the free site linked below.')),
        h('section', null, h('h2', null, 'Get a coach'), h('p', null, 'Paste this prompt into a Claude project or another assistant. It runs sessions, writes new scripts and comedy bits, and helps fix your sound. It works from what you tell it, so it won\u2019t replace a real listener.'),
          h('div', { class: 'row' }, copy, h('a', { href: 'coach-prompt.txt' }, 'Read it first'))),
        h('section', null, h('h2', null, 'Learn from people who do this'), h('ul', { class: 'links' },
          h('li', null, L('https://iwanttobeavoiceactor.com/starting-from-zero/', 'Dee Bradley Baker\u2019s site'), ' Free, frank advice from a working voice actor.'),
          h('li', null, L('https://wiki.librivox.org/index.php/Newbie_Guide_to_Recording', 'LibriVox'), ' Send a one-minute test and volunteers will check your sound. Then record public-domain books.'),
          h('li', null, L('https://edgestudio.com/free-voice-over-scripts', 'Edge Studio scripts'), ' A big free library for practice. Edge advises against using them word for word on a demo.'),
          h('li', null, L('https://www.castingcall.club', 'Casting Call Club'), ' Fan and indie projects that welcome beginners. Many are unpaid.'),
          h('li', null, L('https://support.audacityteam.org/audio-editing/audiobook-mastering', 'Audacity\u2019s mastering guide'), ' For when you want to edit your own audio.'))),
        h('section', null, h('h2', null, 'Protect your money and your voice'), h('ul', { class: 'links' },
          h('li', null, 'Wait on a paid demo until a coach who isn\u2019t selling it says you\u2019re ready.'),
          h('li', null, 'A client who overpays and asks for some back is running a scam. ', L('https://navavoices.org/vo-scams-red-flags/', 'See more warning signs from NAVA'), ', the voice actors\u2019 association.'),
          h('li', null, 'Check contracts for AI terms such as \u201csynthesization\u201d or \u201cdigital double.\u201d NAVA has a ', L('https://navavoices.org/synth-ai/', 'free AI rider'), '.'))))];
  }
  function missing() { return [h('h1', { class: 'h1--sm' }, 'That script isn\u2019t here'), h('p', { class: 'lead' }, 'Scripts you add are saved only in the browser you added them in.'), h('a', { class: 'btn', href: '#/' }, 'See all scripts')]; }

  function route(first) {
    if (session) { if (session.end) session.end(false); else session.done = true; }
    stopPlayback(); clearInterval(warmTimer);
    var p = location.hash.replace(/^#\/?/, '').split('/'), name = p[0];
    var out = name === 'script' ? scriptView(p[1]) : name === 'new' ? newView() : name === 'warmup' ? warmView() : name === 'samples' ? samplesView() : name === 'guide' ? guideView() : home();
    view.replaceChildren.apply(view, out.flat().filter(Boolean));
    document.querySelectorAll('.top nav a').forEach(function (a) { var on = a.getAttribute('href') === '#/' + (['warmup', 'samples', 'guide'].indexOf(name) >= 0 ? name : ''); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var t = view.querySelector('h1'); document.title = (name && t ? t.textContent + ' · ' : '') + 'Take Three' + (name ? '' : ' · a voice acting practice booth');
    if (first !== true) { scrollTo({ top: 0, behavior: 'instant' }); view.focus({ preventScroll: true }); }
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('beforeunload', function (e) { if (session) e.preventDefault(); });
  loadTakes().catch(function () {}).then(function () { route(true); });
})();
