// Steps through a second, hidden copy of the video and collects the dancer's track.
const FPS = 15, HEIGHT = 480, LONGEST = 240;

export class Watcher {
  /** onProgress(share 0-1), onError(message). The track grows in place. */
  constructor(file, { onProgress, onError }) {
    this.track = Object.assign([], { coveredTo: 0 });
    this.url = URL.createObjectURL(file);
    this.run(onProgress).catch((e) => { if (!this.stopped) { this.failed = true; onError(e.message); } }).finally(() => this.stop());
  }
  stop() { if (this.stopped) return; this.stopped = true; this.worker?.terminate(); this.video?.removeAttribute('src'); URL.revokeObjectURL(this.url); }
  ask(message, transfer = []) {
    return new Promise((ok, no) => {
      this.worker.onmessage = ({ data }) => (data.error ? no(new Error(data.error)) : ok(data));
      this.worker.onerror = () => no(new Error('Body tracking could not start.'));
      this.worker.postMessage(message, transfer);
    });
  }
  async run(onProgress) {
    const v = (this.video = Object.assign(document.createElement('video'), { muted: true, playsInline: true, preload: 'auto', src: this.url }));
    await new Promise((ok, no) => { v.onloadeddata = ok; v.onerror = () => no(new Error('The video could not be read.')); });
    await v.play().then(() => v.pause()).catch(() => {}); // iPhones draw nothing until a video has played
    this.worker = new Worker(new URL('./watch-worker.js', import.meta.url), { type: 'module' });
    await this.ask({ start: true });
    const aspect = v.videoWidth / v.videoHeight, end = Math.min(v.duration, LONGEST);
    const c = Object.assign(document.createElement('canvas'), { height: HEIGHT, width: Math.round(HEIGHT * aspect) }), g = c.getContext('2d');
    for (let i = 0; i / FPS < end && !this.stopped; i++) {
      const t = i / FPS;
      await new Promise((ok) => { const go = () => { clearTimeout(late); v.onseeked = null; ok(); }; const late = setTimeout(go, 1500); v.onseeked = go; v.currentTime = t; });
      g.drawImage(v, 0, 0, c.width, c.height);
      const frame = await createImageBitmap(c);
      const { p, w } = await this.ask({ frame, t, aspect }, [frame]);
      if (p) this.track.push({ t, p, w });
      this.track.coveredTo = t;
      if (i % 6 === 0) onProgress(t / end);
    }
    if (this.stopped) return;
    this.track.coveredTo = Infinity;
    if (this.track.length < 12) throw new Error('No dancer was found in this video.');
    onProgress(1);
  }
}
