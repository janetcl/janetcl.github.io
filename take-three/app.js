(function () {
  'use strict';
  var A = window.TakeAudio, view = document.getElementById('view'), $ = function (id) { return document.getElementById(id); };
  var SLOTS = [
    { name: 'Natural', how: 'Like you\u2019re talking to a friend.' },
    { name: 'Bigger', how: 'Go a little overboard.' },
    { name: 'Quieter', how: 'Almost under your breath.' }
  ];
  // Other ways to do a take: pick one from the label, or shuffle.
  var MOODS = [
    ['Happy', 'You just got great news and you can\u2019t say what it is.'],
    ['Excited', 'You\u2019ve been waiting all day to tell someone this.'],
    ['Nervous', 'You\u2019re pretty sure you\u2019re about to get in trouble.'],
    ['Scared', 'You just heard something in the next room.'],
    ['Heartbroken', 'You were crying ten minutes ago.'],
    ['Trying not to cry', 'You\u2019re fine. You\u2019re totally fine.'],
    ['Trying not to laugh', 'You\u2019re in a very serious meeting.'],
    ['Annoyed', 'You\u2019ve explained this three times already.'],
    ['Furious, but polite', 'Your boss is standing right there.'],
    ['Sarcastic', 'Oh, sure. Great idea.'],
    ['Embarrassed', 'Everybody saw it happen.'],
    ['Proud', 'You made this yourself.'],
    ['Suspicious', 'Something about this person is off.'],
    ['Lying', 'None of this is true and you\u2019re bad at hiding it.'],
    ['Way too confident', 'You have no idea what you\u2019re talking about.'],
    ['Bored', 'It\u2019s the last ten minutes of your shift.'],
    ['Sleepy', 'It\u2019s 3 a.m. and someone woke you up.'],
    ['In a hurry', 'Your ride is outside, honking.'],
    ['Out of breath', 'You ran up four flights of stairs.'],
    ['Telling a secret', 'They\u2019re in the next room and might hear you.'],
    ['Talking to a baby', 'The baby loves you.'],
    ['In love', 'You\u2019d say anything to keep them on the phone.'],
    ['Villain', 'You\u2019ve already won and you have all day.'],
    ['Very old', 'You\u2019ve seen this a hundred times.']
  ].map(function (m) { return { name: m[0], how: m[1] }; });
  var TWISTERS = [
    'Unique New York, unique New York, you know you need unique New York.',
    'Red leather, yellow leather.',
    'Toy boat, toy boat, toy boat.',
    'Irish wristwatch, Swiss wristwatch.',
    'She sells seashells by the seashore.',
    'Rubber baby buggy bumpers.',
    'Peter Piper picked a peck of pickled peppers.',
    'How much wood would a woodchuck chuck if a woodchuck could chuck wood?',
    'A proper copper coffee pot.',
    'Betty Botter bought some butter, but she said the butter\u2019s bitter.',
    'Fuzzy Wuzzy was a bear. Fuzzy Wuzzy had no hair. Fuzzy Wuzzy wasn\u2019t fuzzy, was he?',
    'I saw Susie sitting in a shoeshine shop.',
    'Fred fed Ted bread, and Ted fed Fred bread.',
    'Six sticky skeletons.',
    'Truly rural, truly rural.',
    'Black background, brown background.',
    'Eleven benevolent elephants.',
    'The lips, the teeth, the tip of the tongue.',
    'Greek grapes, Greek grapes, Greek grapes.',
    'I scream, you scream, we all scream for ice cream.'
  ];
  var KINDS = { commercial: 'Commercial', narration: 'Narration', character: 'Character' };
  var PACKS = [
    ['plan', 'Four-week plan', 'Start here if you\u2019re new. A few short scripts each week.'],
    ['emotions', 'Emotions', 'Say the same line again and again with something different going on, plus a few scenes and some grunting.'],
    ['movies', 'Animated movies', 'Nervous toys, bossy geese and a grandma in a rocket.'],
    ['epic', 'Epic adventure', 'For people who\u2019ve watched Avatar too many times.'],
    ['games', 'Video games', 'Lots of short lines. Do the loud ones last.'],
    ['ads', 'Commercials', 'Pizza, monster trucks, a cereal pirate and a dog who got a haircut.'],
    ['stories', 'Audiobooks and more', 'Audiobooks, a podcast, a documentary and a museum tour.'],
    ['classics', 'Classics', 'From old books and plays. They\u2019re in the public domain, so you can post these.'],
    ['yours', 'Your scripts', 'Paste in whatever you want to read.']
  ];
  var tab = 'plan';
  var WEEKS = { 1: 'Your normal voice', 2: 'Being clear, being funny', 3: 'Slower and softer', 4: 'Characters' };

  // ---------- Saved state: notes and choices in localStorage, audio in IndexedDB ----------
  var KEY = 'take-three', state = { marks: {}, notes: {}, picks: {}, dirs: {}, custom: [], room: null, settings: {}, days: {} };
  try { Object.assign(state, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  var DEFAULTS = { mic: '', micId: '', count: 3, denoise: false, scroll: false, size: 1, hints: true, even: false, name: '' };
  function pref(k) { var v = (state.settings || {})[k]; return v === undefined ? DEFAULTS[k] : v; }
  function setPref(k, v) { state.settings = Object.assign({}, state.settings); state.settings[k] = v; save(); applyPrefs(); }
  function applyPrefs() { document.documentElement.style.setProperty('--read', pref('size')); document.documentElement.classList.toggle('no-hints', !pref('hints')); }
  applyPrefs();
  // The mic is remembered by name, because some browsers give it a new id on every visit.
  async function mics() {
    try { return (await navigator.mediaDevices.enumerateDevices()).filter(function (d) { return d.kind === 'audioinput' && d.label && d.deviceId !== 'default' && d.deviceId !== 'communications'; }); } catch (e) { return []; }
  }
  async function micId() {
    if (!pref('mic')) return '';
    var m = (await mics()).find(function (d) { return d.label === pref('mic'); });
    return m ? m.deviceId : pref('micId');
  }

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
  var ICONS = {
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1.05 5.9L12 16.9l-5.25 2.8 1.05-5.9L3.5 9.7l5.9-.8z"/>',
    down: '<path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M4.5 19.5h15"/>',
    redo: '<path d="M4.5 5v5h5M5 10a7.5 7.5 0 1 1-.4 4.5"/>',
    bin: '<path d="M4 6.5h16M9 6.5V4h6v2.5M6.5 6.5l.8 13h9.4l.8-13M10 10.5v5.5M14 10.5v5.5"/>',
    mix: '<path d="M3 7h3.5c4.5 0 6 10 10.5 10h4M3 17h3.5c1.7 0 2.9-1.4 4-3.2M13.5 10c1-1.7 2-3 3.5-3h4M18.5 4.5L21 7l-2.5 2.5M18.5 14.5L21 17l-2.5 2.5"/>',
    pen: '<path d="M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19z"/>',
    copy: '<path d="M8.5 8.5h11v11h-11zM15.5 8.5v-4h-11v11h4"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  function icon(n) { var s = h('span', { class: 'ico', 'aria-hidden': 'true' }); s.innerHTML = '<svg viewBox="0 0 24 24">' + ICONS[n] + '</svg>'; return s; }
  // A button that is only an icon; the label shows on hover and is read aloud.
  function iconBtn(n, label, fn, on) { return h('button', { class: 'icon' + (on ? ' is-on' : ''), type: 'button', title: label, 'aria-label': label, onclick: fn }, icon(n)); }
  function clock(s) { s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function all() { return window.SCRIPTS.concat(state.custom); }
  function find(id) { return all().find(function (s) { return s.id === id; }); }
  // What each take is going for: the script's own list, or the usual three with any swaps.
  function slotsOf(s) {
    if (s && s.slots) return s.slots;
    var d = (s && state.dirs[s.id]) || [];
    return SLOTS.map(function (u, i) { return moodNamed(d[i]) || u; });
  }
  function moodNamed(n) { return SLOTS.concat(MOODS).find(function (m) { return m.name === n; }); }
  // A recorded take keeps the direction it was recorded with.
  function takeName(s, key) { var i = +key.split(':')[1]; return (takes[key] && takes[key].as) || ((s && s.slots) || SLOTS)[i].name; }
  function takeCount(id) { return slotsOf(find(id)).filter(function (_, i) { return takes[id + ':' + i]; }).length; }
  function fmt(db) { return isFinite(db) ? Math.round(db) + ' dB' : 'silent'; }
  function slug(s) { return s.normalize('NFKD').toLowerCase().replace(/['\u2019.\u0300-\u036f]/g, '').normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, ''); }

  function levelAdvice(peak) {
    if (!(peak > -55)) return ['bad', 'Almost silent. Check that the right microphone is selected.'];
    if (peak > -1) return ['bad', 'Too loud, so it\u2019s probably distorted. Back away or turn the mic down.'];
    if (peak > -5) return ['warn', 'A little hot. Move back a few inches.'];
    if (peak >= -14) return ['good', 'Good level.'];
    if (peak >= -22) return ['warn', 'A bit quiet. Move closer.'];
    return ['bad', 'Too quiet. Move to about a hand-span from the mic.'];
  }
  function roomAdvice(rms) {
    if (!isFinite(rms)) return ['warn', 'No sound at all', 'Your mic might be muted. Try recording something to check.'];
    if (rms <= -60) return ['good', 'Very quiet', 'Quiet enough for audiobooks.'];
    if (rms <= -48) return ['good', 'Fine for practice', 'Turning off a fan or moving away from the fridge would help.'];
    return ['bad', 'Noisy', 'Close the window, turn off anything that hums, or try a closet full of clothes.'];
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
    try { s.mic = await A.openMic(function (p) { vu(p); }, { mic: await micId(), denoise: pref('denoise') }); } catch (e) { session = null; throw e; }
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

  function playBtn(key, onMove) {
    var btn = h('button', { class: 'play', type: 'button', 'aria-label': 'Play' });
    btn.addEventListener('click', function () {
      toggle(key, function (f, on) {
        btn.classList.toggle('is-on', on); btn.setAttribute('aria-label', on ? 'Stop' : 'Play');
        if (onMove) onMove(f, on);
      }).catch(function () { stopPlayback(); });
    });
    return btn;
  }
  function strip(key) {
    var t = takes[key], wave = h('span', { class: 'wave', 'aria-hidden': 'true' }), max = Math.max.apply(null, t.bars.concat(0.05));
    var bs = t.bars.map(function (b) { var i = h('i', { style: 'height:' + Math.max(6, Math.round(100 * b / max)) + '%' }); wave.append(i); return i; });
    var btn = playBtn(key, function (f, on) { bs.forEach(function (b, i) { b.classList.toggle('is-past', on && i / bs.length < f); }); });
    return h('div', { class: 'strip' }, btn, wave, h('span', { class: 'strip__t' }, clock(t.secs)));
  }

  async function takeFile(key, polished) {
    var s = find(key.split(':')[0]), buf = await getAudio(key);
    if (buf instanceof Blob) buf = await buf.arrayBuffer();
    if (polished) { var w = A.unwav(buf); buf = A.wav(A.polish(w.x, w.rate), w.rate); }
    if (buf instanceof Blob) buf = await buf.arrayBuffer();
    return { data: buf, name: [pref('name'), s ? s.title : 'take', takeName(s, key), polished ? 'leveled' : ''].map(slug).filter(Boolean).join('_') + '.wav' };
  }
  async function download(key, polished) { var f = await takeFile(key, polished); saveFile(new Blob([f.data], { type: 'audio/wav' }), f.name); }
  function saveFile(blob, name) {
    var url = URL.createObjectURL(blob), a = h('a', { href: url, download: name });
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
      var lines = p.trim().split('\n'); out.verse = lines.length > 1;
      lines.forEach(function (line, l) { line.split(/\s+/).filter(Boolean).forEach(function (w) {
        out.words.push({ i: n++, line: l, t: w.replace(/[*|]/g, ''), sug: (/\*/.test(w) ? 1 : 0) + (/\|/.test(w) ? 2 : 0) });
      }); });
      return out;
    });
  }
  function suggested(s) { var m = {}; tokenize(s.text).forEach(function (p) { p.words.forEach(function (w) { if (w.sug) m[w.i] = w.sug; }); }); return m; }

  // Who, where and how, typed at the top of the page like real audition copy.
  function specs(s) {
    return h('dl', { class: 'specs' }, [['Role', s.who], ['Scene', s.scene], ['Talking to', s.to], ['Direction', s.note]].filter(function (x) { return x[1]; }).map(function (x) { return h('div', null, h('dt', null, x[0]), h('dd', null, x[1])); }));
  }

  function page(s) {
    var editing = false, box = h('div', { class: 'sheet__text' });
    function marks() { return state.marks[s.id] || (state.marks[s.id] = suggested(s)); }
    function draw() {
      var ms = marks();
      box.replaceChildren.apply(box, tokenize(s.text).map(function (p) {
        var el = h('p');
        if (p.name) el.append(h('b', { class: 'who' }, p.name));
        if (p.cue) el.append(h('span', { class: 'cue' }, p.cue));
        var into = el, at = -1;
        p.words.forEach(function (w) {
          if (p.verse && w.line !== at) { at = w.line; into = h('span', { class: 'line' }); el.append(into); }
          var m = ms[w.i] || 0, word = editing
            ? h('button', { type: 'button', 'data-i': w.i, class: 'w' + (m & 1 ? ' key' : ''), 'aria-label': w.t + ['', ', key word', ', breath after', ', key word, breath after'][m] }, w.t)
            : (m & 1 ? h('span', { class: 'key' }, w.t) : w.t);
          into.append(word, m & 2 ? h('span', { class: 'breath', 'aria-hidden': 'true' }, ' / ') : ' ');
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
    var help = h('p', { class: 'sheet__help', hidden: true }, 'Tap a word: highlight, breath, both, clear.');
    var edit = h('button', { class: 'link', type: 'button', onclick: function () { editing = !editing; edit.lastChild.textContent = editing ? 'Done' : 'Mark up'; help.hidden = !editing; clear.hidden = !editing; draw(); } }, icon('pen'), 'Mark up');
    var clear = h('button', { class: 'link', type: 'button', hidden: true, onclick: function () { state.marks[s.id] = {}; save(); draw(); } }, 'Clear marks');
    draw();
    return h('article', { class: 'sheet' }, specs(s), h('div', { class: 'sheet__bar' }, h('span', null, '/ = breathe'), h('span', { class: 'sheet__tools' }, clear, edit)),
      help, box, s.source ? h('p', { class: 'sheet__src' }, 'From ' + s.source) : null);
  }

  // ---------- Views ----------
  function home() {
    var next = window.SCRIPTS.find(function (s) { return !takeCount(s.id); }) || window.SCRIPTS[0];
    var tabs = h('div', { class: 'tabs', role: 'group', 'aria-label': 'Script collections' }), list = h('div');
    function show() {
      tabs.replaceChildren.apply(tabs, PACKS.map(function (p) {
        return h('button', { type: 'button', 'aria-pressed': String(p[0] === tab), onclick: function () { tab = p[0]; show(); tabs.children[PACKS.indexOf(p)].focus(); } }, p[1]);
      }));
      var pack = PACKS.find(function (p) { return p[0] === tab; }), out = [h('p', { class: 'pack__about' }, pack[2])];
      if (tab === 'plan') Object.keys(WEEKS).forEach(function (w) { out.push(table(window.SCRIPTS.filter(function (s) { return s.week == w; }), 'Week ' + w + ': ' + WEEKS[w])); });
      else if (tab === 'yours') out.push(state.custom.length ? table(state.custom, 'Script') : null, h('a', { class: 'btn btn--ghost', href: '#/new' }, 'Add a script'));
      else out.push(table(window.SCRIPTS.filter(function (s) { return s.pack === tab; }), 'Script'));
      if (tab === 'movies' || tab === 'epic') out.push(h('p', { class: 'fine measure pack__tip' }, 'You can also type up a scene from something you love and ', h('a', { href: '#/new' }, 'add it here'), '. Just don\u2019t post the recording, since the script isn\u2019t yours.'));
      list.replaceChildren.apply(list, out.filter(Boolean));
    }
    show();
    return [h('div', { class: 'split' },
      h('div', { class: 'split__main' },
        h('h1', null, 'Practice voice acting'),
        h('p', { class: 'lead' }, 'Pick a script, read it out loud three times, and keep the take you like.'),
        h('section', { class: 'next' }, h('div', { class: 'next__page' },
          h('h2', null, next.title), h('p', { class: 'next__meta' }, next.type + ', ' + clock(next.secs)), copyOf(next.text.split('\n\n')[0]),
          h('a', { class: 'btn', href: '#/script/' + next.id }, Object.keys(takes).length ? 'Read this one next' : 'Start with this one'))),
        h('h2', { class: 'lib' }, 'All ' + window.SCRIPTS.length + ' scripts'), tabs, list),
      h('aside', { class: 'rail' }, roomBox(), weekBox(), latestBox(), twisterBox()))];
  }
  function table(scripts, title) {
    return h('section', { class: 'list' }, h('div', { class: 'list__head' }, h('h3', null, title), h('span', { 'aria-hidden': 'true' }, 'Length'), h('span', { 'aria-hidden': 'true' }, 'Takes')),
      h('ul', null, scripts.map(function (s) {
        var n = takeCount(s.id), of = slotsOf(s).length;
        return h('li', null, h('a', { class: 'item' + (n ? ' is-begun' : ''), href: '#/script/' + s.id },
          h('b', null, s.title), h('span', { class: 'item__type' }, s.type), h('span', { class: 'item__len' }, clock(s.secs)),
          h('span', { class: 'item__n' }, n + ' of ' + of, h('span', { class: 'sr' }, ' takes recorded'))));
      })));
  }
  // Script text with its highlights and breaths, for previews.
  function copyOf(text) {
    return h('div', { class: 'sheet__text' }, tokenize(text).map(function (p) {
      var el = h('p');
      if (p.name) el.append(h('b', { class: 'who' }, p.name));
      if (p.cue) el.append(h('span', { class: 'cue' }, p.cue));
      p.words.forEach(function (w) { el.append(w.sug & 1 ? h('span', { class: 'key' }, w.t) : w.t, w.sug & 2 ? h('span', { class: 'breath', 'aria-hidden': 'true' }, ' / ') : ' '); });
      return el;
    }));
  }

  // ---------- Right-hand column ----------
  function box(title) { return h('section', { class: 'box' }, h('h2', null, title), [].slice.call(arguments, 1).flat().filter(Boolean)); }
  function roomBox() {
    var meter = h('div', { class: 'vu', 'aria-hidden': 'true' }), set = makeVu(meter); for (var i = 0; i < 30; i++) set(0.02);
    return box('Room check', meter, roomCheck());
  }
  function dayKey(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function weekBox() {
    var kept = {}, today = new Date(), monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (today.getDay() + 6) % 7), total = 0;
    Object.keys(takes).forEach(function (k) { if (takes[k].at) { var d = dayKey(new Date(takes[k].at)); kept[d] = (kept[d] || 0) + 1; } });
    var days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(function (name, i) {
      var d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i), key = dayKey(d), n = Math.max((state.days || {})[key] || 0, kept[key] || 0); total += n;
      return h('li', { class: (key === dayKey(today) ? 'is-today' : '') + (n ? ' has' : ''), 'aria-label': name + ', ' + n + (n === 1 ? ' take' : ' takes') }, h('span', null, name), h('b', null, d > today ? '' : String(n)));
    });
    return box('Takes this week', h('ol', { class: 'days' }, days), h('p', { class: 'fine' }, total ? total + (total === 1 ? ' take' : ' takes') + ' so far.' : 'None yet.'));
  }
  function latestBox() {
    var keys = Object.keys(takes).filter(function (k) { return find(k.split(':')[0]); }).sort(function (a, b) { return (takes[b].at || 0) - (takes[a].at || 0); }).slice(0, 3);
    return keys.length ? box('Latest takes', h('ul', { class: 'latest' }, keys.map(function (key) {
      var s = find(key.split(':')[0]);
      return h('li', null, playBtn(key), h('div', null, h('a', { href: '#/script/' + s.id }, s.title), h('p', null, takeName(s, key) + ', ' + clock(takes[key].secs))));
    })), h('a', { href: '#/takes' }, 'See all takes')) : null;
  }
  function twister() {
    var last = -1, line = h('p', { class: 'twist__line', role: 'status' });
    function next() { var i; do i = Math.floor(Math.random() * TWISTERS.length); while (i === last); last = i; line.textContent = TWISTERS[i]; }
    next(); return { line: line, next: next };
  }
  function twisterBox() { var t = twister(); return box('Say it three times fast', t.line, h('button', { class: 'link', type: 'button', onclick: t.next }, 'Another one')); }
  function moreBox(s) {
    var pool = s.pack ? window.SCRIPTS.filter(function (x) { return x.pack === s.pack; }) : s.week ? window.SCRIPTS.filter(function (x) { return x.week; }) : window.SCRIPTS;
    var at = pool.indexOf(s), pick = [1, 2, 3].map(function (d) { return pool[(at + d) % pool.length]; });
    return h('section', { class: 'more' }, table(pick, 'More like this'));
  }

  function roomCheck() {
    var out = h('p', { class: 'room__out' }), btn = h('button', { class: 'btn btn--ghost', type: 'button' }, 'Check my room');
    function show() {
      if (!state.room) { out.textContent = 'Too noisy to record? Stay quiet for five seconds.'; return; }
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
    var slots; tab = s.pack || (s.week ? 'plan' : 'yours');
    var err = h('p', { class: 'error', role: 'alert', hidden: true }), rows = h('ol', { class: 'takes' }), sheet = page(s), follow = pref('scroll');
    var shuffle = h('button', { class: 'link', type: 'button', onclick: function () {
      var used = slots.map(function (x, i) { return takes[s.id + ':' + i] ? takeName(s, s.id + ':' + i) : x.name; });
      var pool = MOODS.filter(function (m) { return used.indexOf(m.name) < 0; });
      state.dirs[s.id] = slots.map(function (x, i) { return takes[s.id + ':' + i] ? x.name : pool.splice(Math.floor(Math.random() * pool.length), 1)[0].name; });
      save(); draw();
    } }, icon('mix'), 'Shuffle moods'), usual = iconBtn('redo', 'Back to natural, bigger, quieter', function () { delete state.dirs[s.id]; save(); draw(); shuffle.focus(); });
    function draw() {
      slots = slotsOf(s); rows.replaceChildren.apply(rows, slots.map(row));
      shuffle.hidden = !!s.slots || slots.every(function (x, i) { return takes[s.id + ':' + i]; });
      usual.hidden = !!s.slots || !state.dirs[s.id];
    }
    function picker(slot, i) {
      if (s.slots) return h('b', { class: 'mood' }, slot.name);
      var sel = h('select', { class: 'mood mood--pick', 'aria-label': 'How to do take ' + (i + 1) }, [['The usual', SLOTS], ['Something else', MOODS]].map(function (g) {
        return h('optgroup', { label: g[0] }, g[1].map(function (m) { return h('option', { value: m.name, selected: m.name === slot.name }, m.name); }));
      }));
      sel.addEventListener('change', function () { var d = slots.map(function (x) { return x.name; }); d[i] = sel.value; state.dirs[s.id] = d; save(); draw(); rows.children[i].querySelector('select').focus(); });
      return sel;
    }
    function row(slot, i) {
      var key = s.id + ':' + i, t = takes[key], picked = state.picks[s.slot] === key;
      var rec = t ? iconBtn('redo', 'Record again: ' + takeName(s, key), function () { go(i); }) : h('button', { class: 'btn btn--rec', type: 'button', 'aria-label': 'Record: ' + slot.name, onclick: function () { go(i); } }, 'Record');
      if (!t) return h('li', { class: 'take' }, h('div', { class: 'take__head' }, h('div', null, picker(slot, i), h('p', null, slot.how)), rec));
      var a = levelAdvice(t.peak == null ? -Infinity : t.peak);
      return h('li', { class: 'take is-done' },
        h('div', { class: 'take__head' }, h('b', { class: 'mood' }, takeName(s, key)), picked ? h('span', { class: 'tag' }, KINDS[s.slot] + ' sample') : null),
        strip(key),
        h('div', { class: 'take__do' }, h('p', { class: 'take__level ' + a[0] }, a[1]), h('span', null,
          iconBtn('star', picked ? 'Remove from samples' : 'Use as my ' + KINDS[s.slot].toLowerCase() + ' sample', function () { if (picked) delete state.picks[s.slot]; else state.picks[s.slot] = key; save(); draw(); rows.children[i].querySelector('.icon').focus(); }, picked),
          iconBtn('down', 'Download', function () { download(key, pref('even')); }), rec,
          iconBtn('bin', 'Delete', async function () { if (confirm('Delete this take? You can\u2019t get it back.')) { stopPlayback(); await dropTake(key); draw(); } }))));
    }
    async function go(i) {
      var key = s.id + ':' + i, as = moodNamed(takes[key] && takeName(s, key)) || slots[i]; err.hidden = true;
      if (takes[key] && !confirm('Record over your \u201c' + as.name + '\u201d take? The old one will be replaced.')) return;
      sheet.scrollIntoView({ block: 'start' });
      try {
        var top = scrollY, r = await record({ count: pref('count'), of: s.secs, tip: as.name + ': ' + as.how, onTime: function (t) {
          if (!follow) return;
          var room = Math.max(0, sheet.getBoundingClientRect().bottom + scrollY - innerHeight + 130 - top), f = Math.max(0, Math.min(1, (t / s.secs - 0.12) / 0.8));
          scrollTo({ top: top + room * f, behavior: 'instant' });
        } });
        if (!r) return;
        var m = A.measure(r.x);
        await putTake(key, { secs: r.x.length / r.rate, peak: isFinite(m.peak) ? m.peak : null, rms: isFinite(m.rms) ? m.rms : null, bars: A.bars(r.x, 56), as: as.name, at: Date.now() }, A.wav(r.x, r.rate));
        if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
        var today = dayKey(new Date()); state.days = Object.assign({}, state.days); state.days[today] = (state.days[today] || 0) + 1; save();
        countUp(); draw(); rows.children[i].scrollIntoView({ block: 'nearest' }); rows.children[i].querySelector('.play').focus();
      } catch (e) {
        err.textContent = /Quota/.test(e && e.name) ? 'This device is out of space for recordings. Download and delete some takes, then try again.' : micProblem(e);
        err.hidden = false; err.scrollIntoView({ block: 'center' });
      }
    }
    draw();
    var note = h('textarea', { id: 'note', rows: 3, placeholder: 'Anything to try next time' }); note.value = state.notes[s.id] || '';
    note.addEventListener('input', function () { state.notes[s.id] = note.value; save(); });
    var auto = h('input', { type: 'checkbox', checked: follow, onchange: function () { follow = this.checked; } });
    return [
      h('a', { class: 'back', href: '#/' }, 'All scripts'),
      h('div', { class: 'title' }, h('h1', { class: 'h1--sm' }, s.title), h('p', null, [s.type, s.level, 'about ' + clock(s.secs)].filter(Boolean).join(' \u00b7 '))),
      h('div', { class: 'studio' },
        h('div', { class: 'studio__left' }, sheet, s.secs > 40 ? h('label', { class: 'check' }, auto, 'Scroll while I record') : null),
        h('div', { class: 'studio__right' },
          h('div', { class: 'takes__head' }, h('h2', { class: 'h2--sm' }, 'Takes'), h('span', null, usual, shuffle)), err, rows,
          h('label', { class: 'label', for: 'note' }, 'Notes'), note,
          String(s.id).charAt(0) === 'c' ? h('button', { class: 'link', type: 'button', onclick: async function () {
            if (!confirm('Delete this script and its takes?')) return;
            for (var i = 0; i < 3; i++) if (takes[s.id + ':' + i]) await dropTake(s.id + ':' + i);
            state.custom = state.custom.filter(function (c) { return c.id !== s.id; }); delete state.marks[s.id]; delete state.notes[s.id]; delete state.dirs[s.id]; save(); location.hash = '#/';
          } }, icon('bin'), 'Delete script') : null, moreBox(s)))
    ];
  }

  function newView() {
    var title = h('input', { id: 'nt', required: true, maxlength: 80 }), text = h('textarea', { id: 'nx', rows: 10, required: true }), to = h('input', { id: 'nw', maxlength: 160 }), who = h('input', { id: 'nc', maxlength: 160 }), scene = h('input', { id: 'ns', maxlength: 240 });
    var pre = h('div', { class: 'sheet sheet--pre' });
    function preview() {
      var body = text.value.replace(/\r/g, '').replace(/[*|]/g, '').trim().replace(/\n\s*\n+/g, '\n\n');
      pre.replaceChildren(specs({ who: who.value.trim(), scene: scene.value.trim(), to: to.value.trim() }), body ? copyOf(body) : h('p', { class: 'sheet__src' }, 'Your script shows up here as you type.'));
    }
    [text, who, scene, to].forEach(function (x) { x.addEventListener('input', preview); }); preview();
    var kind = h('select', { id: 'nk' }, Object.keys(KINDS).map(function (k) { return h('option', { value: k }, KINDS[k]); }));
    return [h('a', { class: 'back', href: '#/' }, 'All scripts'), h('h1', { class: 'h1--sm' }, 'Add a script'),
      h('div', { class: 'split split--even' }, h('form', { class: 'form', onsubmit: function (e) {
        e.preventDefault();
        var body = text.value.replace(/\r/g, '').replace(/[*|]/g, '').trim().replace(/\n\s*\n+/g, '\n\n'); if (!body || !title.value.trim()) return;
        var s = { id: 'c' + Date.now(), title: title.value.trim(), type: KINDS[kind.value], slot: kind.value, who: who.value.trim(), scene: scene.value.trim(), to: to.value.trim() || 'Someone you know', note: '', secs: Math.max(5, Math.round(body.split(/\s+/).length / 150 * 12) * 5), text: body };
        state.custom.push(s); save(); location.hash = '#/script/' + s.id;
      } },
        h('label', { class: 'label', for: 'nt' }, 'Title'), title, h('label', { class: 'label', for: 'nk' }, 'Kind'), kind,
        h('label', { class: 'label', for: 'nc' }, 'Who are you? (optional)'), who, h('label', { class: 'label', for: 'ns' }, 'What\u2019s going on? (optional)'), scene,
        h('label', { class: 'label', for: 'nw' }, 'Who are you talking to? (optional)'), to,
        h('label', { class: 'label', for: 'nx' }, 'Script'), text,
        h('p', { class: 'fine' }, 'If it\u2019s from an ad, a show or a movie, keep the recording to yourself.'),
        h('button', { class: 'btn', type: 'submit' }, 'Save script')), h('aside', { class: 'rail', 'aria-label': 'Preview' }, pre))];
  }

  var STEPS = [
    ['Loosen up', 'Roll your shoulders, rub your jaw and fake a couple of yawns.'],
    ['Lip trills', 'Blow through your lips like a horse, going from low to high and back.'],
    ['Hum and open', 'Hum for a bit, then go \u201cmah, may, mee, moh, moo.\u201d'],
    ['Tongue twisters', 'Use the ones below. Get it right slowly, then speed up.'],
    ['Talk to someone', 'Tell an imaginary friend about your day. Try to sound like that when you record.']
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
    var tw = twister(), more = h('button', { class: 'btn btn--ghost', type: 'button', onclick: tw.next }, 'Another one');
    return [h('h1', { class: 'h1--sm' }, 'Five-minute warm-up'), h('p', { class: 'lead' }, 'One minute each. Stop if your throat hurts.'),
      h('div', { class: 'warm' }, h('div', { class: 'warm__clock' }, big, h('div', { class: 'row' }, btn, skip), live), h('ol', { class: 'warm__steps' }, lis)),
      h('section', { class: 'twist' }, h('h2', null, 'Tongue twisters'), h('div', { class: 'twist__card' }, tw.line, more),
        h('ul', { class: 'twist__all' }, null, TWISTERS.map(function (x) { return h('li', null, x); })))];
  }

  function samplesView() {
    var notes = { commercial: 'An ad where you sound like yourself.', narration: 'A story or an explainer.', character: 'Anybody but you.' };
    return [h('h1', { class: 'h1--sm' }, 'Your samples'),
      h('p', { class: 'lead' }, 'Star one take of each kind to send people.'),
      h('ul', { class: 'samples' }, Object.keys(KINDS).map(function (k) {
        var key = state.picks[k], s = key && takes[key] && find(key.split(':')[0]);
        if (!s) return h('li', { class: 'sample is-empty' }, h('h2', { class: 'h2--sm' }, KINDS[k]), h('p', null, notes[k]), h('a', { href: '#/script/' + window.SCRIPTS.find(function (x) { return x.slot === k; }).id }, 'Record one'));
        return h('li', { class: 'sample' }, h('h2', { class: 'h2--sm' }, KINDS[k]), h('p', null, h('a', { href: '#/script/' + s.id }, s.title), ', ' + takeName(s, key).toLowerCase() + ' take'), strip(key),
          h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: function () { download(key, true); } }, icon('down'), 'Download'), h('button', { class: 'link', type: 'button', onclick: function () { download(key, false); } }, 'Unedited')));
      })),
      h('section', { class: 'send' }, h('h2', null, 'Places to send them'), h('ul', { class: 'links' },
        h('li', null, h('a', { href: 'https://www.castingcall.club', target: '_blank', rel: 'noopener' }, 'Casting Call Club'), ' Fan projects and indie games, mostly unpaid.'),
        h('li', null, h('a', { href: 'https://wiki.librivox.org/index.php/Newbie_Guide_to_Recording', target: '_blank', rel: 'noopener' }, 'LibriVox'), ' Free audiobooks read by volunteers. They\u2019ll check a one-minute test for you.'))),
      h('p', { class: 'fine measure' }, 'Downloads have the volume evened out. Recordings only live in this browser, so save the ones you like.')];
  }

  function guideView() {
    var L = function (href, t) { return h('a', { href: href, target: '_blank', rel: 'noopener' }, t); };
    var copy = h('button', { class: 'btn', type: 'button', onclick: async function () {
      try { var r = await fetch('coach-prompt.txt'); if (!r.ok) throw 0; await navigator.clipboard.writeText(await r.text()); copy.lastChild.textContent = 'Copied'; } catch (e) { copy.lastChild.textContent = 'Couldn\u2019t copy. Open it below.'; }
      setTimeout(function () { copy.lastChild.textContent = 'Copy the prompt'; }, 2500);
    } }, icon('copy'), 'Copy the prompt');
    var body;
    return [h('h1', { class: 'h1--sm' }, 'How to set up'), h('p', { class: 'lead' }, 'Your phone or laptop mic is fine. Find a quiet room with soft stuff in it.'),
      h('div', { class: 'split' }, body = h('div', { class: 'guide' },
        h('section', null, h('h2', null, 'Your room and mic'), h('ol', { class: 'nums' },
          h('li', null, h('b', null, 'Go in the closet.'), ' Clothes soak up echo. A bed or couch works too.'),
          h('li', null, h('b', null, 'Turn off noisy things.'), ' Then try the ', h('a', { href: '#/' }, 'room check'), '.'),
          h('li', null, h('b', null, 'Put the mic about a hand away.'), ' A little to the side, so you\u2019re not breathing on it.'),
          h('li', null, h('b', null, 'Check the needle.'), ' Your loudest words should hit the green part.'),
          h('li', null, h('b', null, 'Listen back on headphones.'), ' Echo? Add blankets. Popping Ps? Move the mic to the side.'))),
        h('section', null, h('h2', null, 'Before you record'), h('p', null, 'Know who you\u2019re talking to and what just happened. If a take sounds flat, start there.'),
          h('p', null, 'Half an hour a day is plenty. Take days off.')),
        h('section', null, h('h2', null, 'If you want to do cartoons and movies'),
          h('ol', { class: 'nums' },
            h('li', null, 'Play a scene with your eyes closed. Listen for the breaths.'),
            h('li', null, 'Move around. If the character is climbing, reach.'),
            h('li', null, 'Think about what\u2019s happening to them. Trying to sound sad sounds fake.'),
            h('li', null, 'Base voices on people you know.')),
          h('p', null, 'Most people get in through classes, an animation demo and small projects.'),
          h('p', null, 'Dee Bradley Baker, who did Appa and Momo in ', h('i', null, 'Avatar: The Last Airbender'), ', has a free site. It\u2019s linked below.')),
        h('section', null, h('h2', null, 'Use an AI coach'), h('p', null, 'Paste this into Claude for practice sessions and new scripts. It can\u2019t hear you, so ask a real person too.'),
          h('div', { class: 'row' }, copy, h('a', { href: 'coach-prompt.txt' }, 'Read it first'))),
        h('section', null, h('h2', null, 'Good places to learn'), h('ul', { class: 'links' },
          h('li', null, L('https://iwanttobeavoiceactor.com/starting-from-zero/', 'Dee Bradley Baker\u2019s site'), ' Start here.'),
          h('li', null, L('https://wiki.librivox.org/index.php/Newbie_Guide_to_Recording', 'LibriVox'), ' Send a one-minute test and volunteers tell you how it sounds.'),
          h('li', null, L('https://edgestudio.com/free-voice-over-scripts', 'Edge Studio scripts'), ' Free, for practice only.'),
          h('li', null, L('https://www.castingcall.club', 'Casting Call Club'), ' Fan projects and indie games, mostly unpaid.'),
          h('li', null, L('https://support.audacityteam.org/audio-editing/audiobook-mastering', 'Audacity\u2019s mastering guide'), ' For editing.'))),
        h('section', null, h('h2', null, 'Scams and contracts'), h('ul', { class: 'links' },
          h('li', null, 'Don\u2019t pay for a demo until a coach who isn\u2019t selling one says you\u2019re ready.'),
          h('li', null, 'Overpaid and asked for some back? It\u2019s a scam. ', L('https://navavoices.org/vo-scams-red-flags/', 'More scams, from NAVA')),
          h('li', null, 'Check contracts for \u201csynthesization\u201d or \u201cdigital double.\u201d NAVA has a ', L('https://navavoices.org/synth-ai/', 'free AI rider'), ' you can add.')))),
        h('aside', { class: 'rail' }, box('On this page', h('ul', { class: 'toc' }, [].map.call(body.querySelectorAll('h2'), function (x) {
          return h('li', null, h('button', { class: 'link', type: 'button', onclick: function () { x.tabIndex = -1; x.scrollIntoView({ block: 'start' }); x.focus({ preventScroll: true }); } }, x.textContent));
        }))), roomBox()))];
  }

  // ---------- Every take in one list ----------
  function takesView() {
    var list = h('ul', { class: 'takes takes--all' });
    function draw() {
      var keys = Object.keys(takes).filter(function (k) { return find(k.split(':')[0]); }).sort(function (a, b) { return (takes[b].at || 0) - (takes[a].at || 0); });
      countUp();
      if (!keys.length) { list.replaceChildren(h('li', { class: 'empty' }, h('p', null, 'Nothing here yet.'), h('a', { class: 'btn', href: '#/' }, 'Pick a script'))); return; }
      list.replaceChildren.apply(list, keys.map(function (key) {
        var s = find(key.split(':')[0]), picked = state.picks[s.slot] === key;
        return h('li', { class: 'take' },
          h('div', { class: 'take__head' }, h('div', null, h('a', { class: 'mood', href: '#/script/' + s.id }, s.title), h('p', null, takeName(s, key))), takes[key].at ? h('time', { class: 'fine' }, new Date(takes[key].at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })) : null),
          strip(key),
          h('div', { class: 'take__do' }, h('p', { class: 'take__level fine' }, picked ? KINDS[s.slot] + ' sample' : ''), h('span', null,
            iconBtn('star', picked ? 'Remove from samples' : 'Use as my ' + KINDS[s.slot].toLowerCase() + ' sample', function () { if (picked) delete state.picks[s.slot]; else state.picks[s.slot] = key; save(); draw(); }, picked),
            iconBtn('down', 'Download', function () { download(key, pref('even')); }),
            iconBtn('bin', 'Delete', async function () { if (confirm('Delete this take? You can\u2019t get it back.')) { stopPlayback(); await dropTake(key); draw(); } }))));
      }));
    }
    draw();
    return [h('h1', { class: 'h1--sm' }, 'My takes'), list];
  }

  // ---------- Settings ----------
  function settingsView() {
    function item(label, hint, control, id) { return h('div', { class: 'set' }, h('div', null, h('label', { for: id }, label), hint ? h('p', { id: id + '-h' }, hint) : null), control); }
    function flip(k, label, hint) { return item(label, hint, h('input', { type: 'checkbox', role: 'switch', class: 'switch', id: 's-' + k, 'aria-describedby': hint ? 's-' + k + '-h' : null, checked: pref(k), onchange: function () { setPref(k, this.checked); } }), 's-' + k); }
    function choose(k, label, opts) {
      return item(label, '', h('select', { id: 's-' + k, onchange: function () { setPref(k, +this.value); } }, opts.map(function (o) { return h('option', { value: o[0], selected: o[0] === pref(k) }, o[1]); })), 's-' + k);
    }
    var mic = h('select', { id: 's-mic', onchange: function () { setPref('micId', this.selectedOptions[0].dataset.id || ''); setPref('mic', this.value); } }), find = h('button', { class: 'link', type: 'button' }, 'Show my mics'), micErr = h('p', { class: 'error', role: 'alert', hidden: true });
    async function list() {
      var named = await mics();
      mic.replaceChildren.apply(mic, [h('option', { value: '' }, 'Default mic')].concat(named.map(function (d) { return h('option', { value: d.label, 'data-id': d.deviceId, selected: d.label === pref('mic') }, d.label); })));
      if (pref('mic') && !named.some(function (d) { return d.label === pref('mic'); })) mic.append(h('option', { value: pref('mic'), 'data-id': pref('micId'), selected: true }, pref('mic') + (named.length ? ' (unplugged)' : '')));
      find.hidden = named.length > 0;
    }
    // Browsers hide mic names until you allow the mic once.
    find.addEventListener('click', async function () {
      micErr.hidden = true;
      try { (await A.openMic(function () {})).close(); await list(); mic.focus(); } catch (e) { micErr.textContent = micProblem(e); micErr.hidden = false; }
    });
    list();
    var name = h('input', { id: 's-name', maxlength: 60, autocomplete: 'name', placeholder: 'Your name', oninput: function () { setPref('name', this.value.trim()); } }); name.value = pref('name');
    var used = h('p', { class: 'fine' }), zip = h('button', { class: 'btn btn--ghost', type: 'button' }, icon('down'), 'Download all'), wipe = h('button', { class: 'btn btn--ghost btn--danger', type: 'button' }, icon('bin'), 'Delete all');
    async function usage() {
      var keys = Object.keys(takes), bytes = 0;
      zip.disabled = wipe.disabled = !keys.length;
      for (var i = 0; i < keys.length; i++) { var b = await getAudio(keys[i]); if (b) bytes += b.byteLength || b.size || 0; }
      used.textContent = keys.length ? keys.length + (keys.length === 1 ? ' take, ' : ' takes, ') + (bytes / 1048576).toFixed(1) + ' MB. They\u2019re only in this browser.' : 'No takes yet.';
    }
    zip.addEventListener('click', async function () {
      zip.disabled = true; zip.lastChild.textContent = 'Packing\u2026';
      try {
        var files = [], seen = {}, keys = Object.keys(takes);
        for (var i = 0; i < keys.length; i++) {
          var f = await takeFile(keys[i], pref('even')), base = f.name.slice(0, -4), n = seen[base] = (seen[base] || 0) + 1;
          files.push({ name: base + (n > 1 ? '_' + n : '') + '.wav', data: new Uint8Array(f.data) });
        }
        saveFile(new Blob(A.zip(files), { type: 'application/zip' }), 'take-three.zip');
        zip.lastChild.textContent = 'Download all';
      } catch (e) { zip.lastChild.textContent = 'Didn\u2019t work. Try again'; }
      zip.disabled = false;
    });
    wipe.addEventListener('click', async function () {
      if (!confirm('Delete every take? You can\u2019t get them back.')) return;
      stopPlayback(); await tx('readwrite', function (m, a) { m.clear(); a.clear(); }); takes = {}; state.picks = {}; save(); countUp(); usage();
    });
    usage();
    return [h('h1', { class: 'h1--sm' }, 'Settings'), h('div', { class: 'split' }, h('div', { class: 'sets' },
      h('section', null, h('h2', { class: 'h2--sm' }, 'Recording'),
        h('div', { class: 'set' }, h('div', null, h('label', { for: 's-mic' }, 'Microphone'), find), mic), micErr,
        choose('count', 'Countdown', [[0, 'None'], [3, '3'], [5, '5'], [10, '10']]),
        flip('scroll', 'Scroll the script while I record'),
        flip('denoise', 'Cut background noise', 'Helps in a loud room. Can make your voice sound a bit thin.')),
      h('section', null, h('h2', { class: 'h2--sm' }, 'Reading'),
        choose('size', 'Script text', [[0.85, 'Small'], [1, 'Normal'], [1.2, 'Large'], [1.45, 'Huge']]),
        flip('hints', 'Show highlights and breaths', 'Turn off to read it cold.')),
      h('section', null, h('h2', { class: 'h2--sm' }, 'Downloads'),
        item('Name on files', 'Casting people usually want your name in there.', name, 's-name'),
        flip('even', 'Even out the volume', 'Samples always give you both.')),
      h('section', null, h('h2', { class: 'h2--sm' }, 'Your recordings'), used, h('div', { class: 'row' }, zip, wipe))),
      h('aside', { class: 'rail' }, h('section', { class: 'box' }, h('h2', null, 'How scripts will look'), h('div', { class: 'sheet sheet--pre' }, copyOf(window.SCRIPTS[0].text.split('\n\n').slice(-2).join('\n\n')))), roomBox()))];
  }
  function countUp() {
    var n = new Set(Object.keys(takes).map(function (k) { return k.split(':')[0]; }).filter(find)).size;
    $('count').textContent = n ? n + ' of ' + all().length + ' scripts recorded' : '';
  }

  function missing() { return [h('h1', { class: 'h1--sm' }, 'Can\u2019t find that script'), h('p', { class: 'lead' }, 'If you added it yourself, it\u2019s only in the browser you used.'), h('a', { class: 'btn', href: '#/' }, 'See all scripts')]; }

  function route(first) {
    if (session) { if (session.end) session.end(false); else session.done = true; }
    stopPlayback(); clearInterval(warmTimer);
    var p = location.hash.replace(/^#\/?/, '').split('/'), name = p[0];
    var out = name === 'script' ? scriptView(p[1]) : name === 'new' ? newView() : name === 'warmup' ? warmView() : name === 'samples' ? samplesView() : name === 'guide' ? guideView() : name === 'takes' ? takesView() : name === 'settings' ? settingsView() : home();
    view.replaceChildren.apply(view, out.flat().filter(Boolean));
    countUp();
    document.querySelectorAll('.side nav a').forEach(function (a) { var on = a.getAttribute('href') === '#/' + (['warmup', 'samples', 'guide', 'takes', 'settings'].indexOf(name) >= 0 ? name : ''); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var t = view.querySelector('h1'); document.title = (name && t ? t.textContent + ' · ' : '') + 'Take Three' + (name ? '' : ' · practice voice acting');
    if (first !== true) { scrollTo({ top: 0, behavior: 'instant' }); view.focus({ preventScroll: true }); }
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('beforeunload', function (e) { if (session) e.preventDefault(); });
  loadTakes().catch(function () {}).then(function () { route(true); });
})();
