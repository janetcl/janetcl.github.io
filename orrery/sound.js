// Generative Web Audio soundscape ("Music of the Spheres") — opt-in, zero assets.
class Soundscape {
  constructor() {
    this.ctx = null;
    this.on = false;
    this.master = null;
    this.filter = null;
    this.oscs = [];
    this.gains = [];
    this.noiseGain = null;
    this.lastChime = 0;
  }
  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = (this.ctx = new AC());
    const master = (this.master = ctx.createGain());
    master.gain.value = 0;
    master.connect(ctx.destination);

    // Warm resonant lowpass for the ambient bed
    const filter = (this.filter = ctx.createBiquadFilter());
    filter.type = "lowpass";
    filter.frequency.value = 340;
    filter.Q.value = 1.4;
    filter.connect(master);

    // Three harmonic voices (root, fifth, octave shimmer) in D Lydian/pentatonic
    const freqs = [73.42, 110.0, 146.83, 220.0];
    const types = ["sine", "triangle", "sine", "sine"];
    const vols = [0.16, 0.06, 0.055, 0.025];
    freqs.forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = types[i];
      o.frequency.value = f;
      o.detune.value = (i - 1.5) * 4.5;
      g.gain.value = vols[i];
      o.connect(g);
      g.connect(filter);
      o.start();
      this.oscs.push(o);
      this.gains.push(g);
    });

    // Gentle LFO breathing on filter cutoff
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.07;
    lfoGain.gain.value = 55;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
  }
  toggle() {
    this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === "suspended") this.ctx.resume();
    this.on = !this.on;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(this.on ? 0.42 : 0, now + 0.55);
    if (this.on) this.chime(0.65, 0.14);
    return this.on;
  }
  // Smoothly adapt ambient pitch & timbre to camera scale and active mode
  update(eyeD, skyMode, sandbox, rate) {
    if (!this.on || !this.ctx) return;
    const now = this.ctx.currentTime;
    // Map log10(eyeD) from [-10, 2.5] -> [0, 1]
    const zoomT = Math.max(0, Math.min(1, (Math.log10(Math.max(eyeD, 1e-10)) + 8) / 10.5));
    const baseFreq = skyMode ? 82.41 : sandbox ? 65.41 : 73.42 * (1.16 - 0.3 * zoomT);
    const ratios = skyMode ? [1, 1.5, 2.25, 3.0] : sandbox ? [1, 1.498, 2.0, 2.5] : [1, 1.5, 2.0, 3.0];
    this.oscs.forEach((o, i) => {
      o.frequency.setTargetAtTime(baseFreq * ratios[i], now, 0.45);
    });
    const speedBoost = Math.min(1, Math.log10(Math.max(1, rate)) / 7);
    const cutoff = skyMode ? 520 : sandbox ? 260 + speedBoost * 160 : 240 + (1 - zoomT) * 260 + speedBoost * 120;
    this.filter.frequency.setTargetAtTime(cutoff, now, 0.4);
  }
  // Delicate harmonic chime (planets, constellations, light-pulse crossings)
  chime(norm = 0.5, vol = 0.12) {
    if (!this.on || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (now - this.lastChime < 0.08) return;
    this.lastChime = now;
    // D major pentatonic across two octaves
    const notes = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0, 987.77];
    const idx = Math.max(0, Math.min(notes.length - 1, Math.round(norm * (notes.length - 1))));
    const freq = notes[idx];
    const o = this.ctx.createOscillator();
    const o2 = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = "sine";
    o2.type = "triangle";
    o.frequency.setValueAtTime(freq, now);
    o2.frequency.setValueAtTime(freq * 2, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
    const g2 = this.ctx.createGain();
    g2.gain.value = 0.22;
    o.connect(g);
    o2.connect(g2);
    g2.connect(g);
    g.connect(this.master);
    o.start(now);
    o2.start(now);
    o.stop(now + 1.65);
    o2.stop(now + 1.65);
  }
  // Golden shimmer when firing a light-speed pulse
  pulsePing() {
    if (!this.on || !this.ctx) return;
    const now = this.ctx.currentTime;
    [587.33, 880.0, 1174.66].forEach((f, i) => {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(f, now + i * 0.045);
      o.frequency.exponentialRampToValueAtTime(f * 1.015, now + 1.2);
      g.gain.setValueAtTime(0.0001, now + i * 0.045);
      g.gain.exponentialRampToValueAtTime(0.09 / (i + 1), now + i * 0.045 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
      o.connect(g);
      g.connect(this.master);
      o.start(now + i * 0.045);
      o.stop(now + 1.55);
    });
  }
  // Soft resonant pluck when launching a body in Sandbox
  launch(kind) {
    if (!this.on || !this.ctx) return;
    const now = this.ctx.currentTime;
    const base = kind === "hole" ? 55 : kind === "star" ? 110 : kind === "giant" ? 165 : 247;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = kind === "hole" ? "sawtooth" : "triangle";
    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(base * 5, now);
    lp.frequency.exponentialRampToValueAtTime(base * 1.2, now + 0.7);
    o.frequency.setValueAtTime(base * 1.25, now);
    o.frequency.exponentialRampToValueAtTime(base, now + 0.45);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
    o.connect(lp);
    lp.connect(g);
    g.connect(this.master);
    o.start(now);
    o.stop(now + 0.85);
  }
  // Deep cosmic thud + shimmer when bodies merge/collide in Sandbox
  impact(heavy = false) {
    if (!this.on || !this.ctx) return;
    const now = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(heavy ? 110 : 160, now);
    o.frequency.exponentialRampToValueAtTime(heavy ? 32 : 48, now + 0.65);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(heavy ? 0.34 : 0.22, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    o.connect(g);
    g.connect(this.master);
    o.start(now);
    o.stop(now + 0.95);
    this.chime(heavy ? 0.2 : 0.75, 0.08);
  }
}

export const sound = new Soundscape();
