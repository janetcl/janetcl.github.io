// Storybook Ocean Soundscape — gentle coastal swell + warm kalimba lullaby chimes + splash SFX
// Muted by default; toggle via header Sound button.

class OceanSoundscape {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.active = false;
    this.chimeTimer = null;
  }

  ensureCtx() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0;
      this.master.connect(this.ctx.destination);

      // Soft warm ocean surf & sunlit underwater hum
      const bufSize = this.ctx.sampleRate * 4;
      const noiseBuf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 2.8;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = noiseBuf;
      noise.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 260;
      filter.Q.value = 1.2;

      const lfo = this.ctx.createOscillator();
      lfo.frequency.value = 0.12;
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.value = 90;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      const swellGain = this.ctx.createGain();
      swellGain.gain.value = 0.22;

      noise.connect(filter);
      filter.connect(swellGain);
      swellGain.connect(this.master);

      // Gentle storybook warm pentatonic pad
      [130.81, 196.0, 261.63].forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.value = f;
        const g = this.ctx.createGain();
        g.gain.value = idx === 0 ? 0.026 : 0.012;
        osc.connect(g);
        g.connect(this.master);
        osc.start();
      });

      noise.start();
      lfo.start();
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return true;
  }

  toggle() {
    if (this.active) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  start() {
    if (!this.ensureCtx()) return;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(0.45, this.ctx.currentTime + 1.1);
    this.active = true;

    // Gentle storybook kalimba / water-drop pentatonic sparkles (C major pentatonic)
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    this.chimeTimer = setInterval(() => {
      if (!this.active || !this.ctx) return;
      if (Math.random() > 0.62) return;
      const now = this.ctx.currentTime;
      const freq = notes[Math.floor(Math.random() * notes.length)];
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.026, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
      osc.connect(g);
      g.connect(this.master);
      osc.start(now);
      osc.stop(now + 0.95);
    }, 1800);
  }

  // Playful bubble-sparkle chime when tossing a snack or making a creature wiggle!
  playSplash() {
    if (!this.active || !this.ctx) return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now + idx * 0.065);
      osc.frequency.exponentialRampToValueAtTime(f * 1.18, now + idx * 0.065 + 0.14);
      g.gain.setValueAtTime(0.0001, now + idx * 0.065);
      g.gain.exponentialRampToValueAtTime(0.04, now + idx * 0.065 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.065 + 0.25);
      osc.connect(g);
      g.connect(this.master);
      osc.start(now + idx * 0.065);
      osc.stop(now + idx * 0.065 + 0.28);
    });
  }

  stop() {
    this.active = false;
    if (this.chimeTimer) {
      clearInterval(this.chimeTimer);
      this.chimeTimer = null;
    }
    if (this.ctx && this.master) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.55);
    }
  }
}

export const soundscape = new OceanSoundscape();
