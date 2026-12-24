// One interface over three sources:
// time() duration() play() pause() seek(t) rate(r) mute(bool) destroy()
import { beatTime } from './beats.js';
import { DEMO } from './demo.js';
import { drawScene } from './scene.js';

let ytApi;
function loadYouTube() {
  return (ytApi ||= new Promise((ok, no) => {
    if (window.YT?.Player) return ok();
    window.onYouTubeIframeAPIReady = ok;
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { ytApi = null; no(new Error('Could not reach YouTube.')); };
    document.head.append(s);
  }));
}
const YT_ERRORS = {
  2: 'That video link is not valid.', 5: 'This video cannot play here.', 100: 'This video is private or was removed.',
  101: 'The owner of this video does not allow it to play in other apps.', 150: 'The owner of this video does not allow it to play in other apps.',
  153: 'YouTube could not tell which site is asking. Open the app from its normal web address.',
};

export async function youtubePlayer(box, videoId) {
  await loadYouTube();
  const el = document.createElement('div');
  box.replaceChildren(el);
  const yt = await new Promise((ok, no) => {
    const p = new window.YT.Player(el, {
      width: '100%', height: '100%', videoId,
      playerVars: { playsinline: 1, rel: 0, origin: location.origin },
      events: { onReady: () => ok(p), onError: (e) => no(new Error(YT_ERRORS[e.data] || 'YouTube could not play this video.')) },
    });
  });
  return {
    kind: 'youtube', title: yt.getVideoData?.().title || 'YouTube routine',
    time: () => yt.getCurrentTime() || 0, duration: () => yt.getDuration() || 0,
    play: () => yt.playVideo(), pause: () => yt.pauseVideo(), seek: (t) => yt.seekTo(Math.max(0, t), true),
    rate: (r) => yt.setPlaybackRate(r), mute: (m) => (m ? yt.mute() : yt.unMute()), destroy: () => yt.destroy(),
  };
}

export async function filePlayer(box, file) {
  const v = document.createElement('video');
  v.playsInline = true; v.controls = true; v.preload = 'auto';
  const url = URL.createObjectURL(file);
  v.src = url;
  box.replaceChildren(v);
  await new Promise((ok, no) => { v.onloadedmetadata = ok; v.onerror = () => no(new Error('This browser cannot play that file. Try an MP4.')); });
  v.preservesPitch = true;
  return {
    kind: 'file', title: file.name.replace(/\.\w+$/, ''),
    time: () => v.currentTime, duration: () => v.duration,
    play: () => v.play().catch(() => {}), pause: () => v.pause(), seek: (t) => { v.currentTime = Math.max(0, t); },
    rate: (r) => { v.playbackRate = r; }, mute: (m) => { v.muted = m; },
    mirror: (on) => { v.style.transform = on ? 'scaleX(-1)' : ''; }, destroy: () => { v.pause(); URL.revokeObjectURL(url); },
  };
}

/** Built-in dancer and drum loop, so a lesson runs with no link, key or network. */
export function demoPlayer(box, counter) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'Animated demo dancer');
  box.replaceChildren(canvas);
  const end = beatTime(DEMO, DEMO.eights.length * 8) + 2;
  let base = 0, started = 0, playing = false, speed = 1, muted = false, nextHalf = 0, raf, part = 'full';
  const time = () => (playing ? Math.min(end, base + ((performance.now() - started) / 1000) * speed) : base);
  const rebase = () => { base = time(); started = performance.now(); nextHalf = Math.ceil(((base - DEMO.firstBeat) * DEMO.bpm) / 30 - 0.01); };
  const frame = () => {
    const t = time();
    drawScene(canvas, t, part);
    while (playing && counter.ctx) {
      const at = DEMO.firstBeat + (nextHalf * 30) / DEMO.bpm, wait = (at - t) / speed;
      if (wait > 0.12) break;
      if (!muted && wait > -0.05) drum(counter, nextHalf, counter.ctx.currentTime + Math.max(0, wait));
      nextHalf++;
    }
    raf = requestAnimationFrame(frame);
  };
  frame();
  return {
    kind: 'demo', title: DEMO.title, time, duration: () => end,
    play: () => { if (!playing) { started = performance.now(); playing = true; rebase(); } }, pause: () => { base = time(); playing = false; },
    seek: (t) => { base = Math.max(0, t); started = performance.now(); rebaseHalf(); }, rate: (r) => { rebase(); speed = r; },
    mute: (m) => { muted = m; }, focus: (p) => { part = p; }, destroy: () => cancelAnimationFrame(raf),
  };
  function rebaseHalf() { nextHalf = Math.ceil(((base - DEMO.firstBeat) * DEMO.bpm) / 30 - 0.01); }
}

const BASS = [55, 55, 65.4, 49];
function drum(c, half, at) {
  const beat = Math.floor(half / 2), on = half % 2 === 0;
  if (on) c.tone(150, at, 0.16, 0.5, 'sine', 45);
  else c.tone(7000, at, 0.03, 0.05);
  if (on && beat % 2) c.tone(420, at, 0.09, 0.14, 'triangle', 180);
  c.tone(BASS[((Math.floor(beat / 8) % 4) + 4) % 4] * (on ? 2 : 4), at, 0.14, 0.12, 'triangle');
}
