// Recording, measuring and WAV export. Raw samples are kept (no codec), so the level readings are honest.
(function () {
  'use strict';
  var db20 = function (x) { return x > 0 ? 20 * Math.log10(x) : -Infinity; };

  function measure(x) {
    var peak = 0, sum = 0;
    for (var i = 0; i < x.length; i++) { var a = Math.abs(x[i]); if (a > peak) peak = a; sum += a * a; }
    return { peak: db20(peak), rms: db20(Math.sqrt(sum / (x.length || 1))) };
  }

  // Loudest sample in each of n slices, for drawing the waveform.
  function bars(x, n) {
    var out = [], step = x.length / n;
    for (var b = 0; b < n; b++) {
      var m = 0;
      for (var i = Math.floor(b * step), e = Math.floor((b + 1) * step); i < e; i++) { var a = Math.abs(x[i]); if (a > m) m = a; }
      out.push(Math.round(m * 1000) / 1000);
    }
    return out;
  }

  function wav(x, rate) {
    var buf = new ArrayBuffer(44 + x.length * 2), v = new DataView(buf);
    var str = function (o, s) { for (var i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    str(0, 'RIFF'); v.setUint32(4, 36 + x.length * 2, true); str(8, 'WAVEfmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    str(36, 'data'); v.setUint32(40, x.length * 2, true);
    for (var i = 0; i < x.length; i++) { var s = Math.max(-1, Math.min(1, x[i])); v.setInt16(44 + i * 2, Math.round(s * 32767), true); }
    return buf;
  }

  function unwav(buf) {
    var v = new DataView(buf), n = (buf.byteLength - 44) / 2, x = new Float32Array(n);
    for (var i = 0; i < n; i++) x[i] = v.getInt16(44 + i * 2, true) / 32767;
    return { x: x, rate: v.getUint32(24, true) };
  }

  // Cut rumble below 80 Hz, bring average loudness to -20 dB, hold peaks at -3.5 dB.
  function polish(input, rate) {
    var w = 2 * Math.PI * 80 / rate, c = Math.cos(w), al = Math.sin(w) / Math.SQRT2, a0 = 1 + al;
    var b0 = (1 + c) / 2 / a0, b1 = -(1 + c) / a0, a1 = -2 * c / a0, a2 = (1 - al) / a0;
    var n = input.length, hp = new Float32Array(n), x1 = 0, x2 = 0, y1 = 0, y2 = 0, i;
    for (i = 0; i < n; i++) { var y = b0 * input[i] + b1 * x1 + b0 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = input[i]; y2 = y1; y1 = y; hp[i] = y; }
    var ceil = Math.pow(10, -3.5 / 20), gainDb = Math.min(30, -20 - measure(hp).rms), out = hp;
    if (!isFinite(gainDb)) return hp;
    var down = 1 / (rate * 0.004), up = 1 / (rate * 0.12), g = new Float32Array(n);
    for (var pass = 0; pass < 4; pass++) {
      var gain = Math.pow(10, gainDb / 20);
      for (i = 0; i < n; i++) g[i] = Math.min(1, ceil / Math.max(1e-9, Math.abs(hp[i] * gain)));
      for (i = n - 2; i >= 0; i--) g[i] = Math.min(g[i], g[i + 1] + down);
      for (i = 1; i < n; i++) g[i] = Math.min(g[i], g[i - 1] + up);
      out = new Float32Array(n);
      for (i = 0; i < n; i++) out[i] = hp[i] * gain * g[i];
      var off = -20 - measure(out).rms;
      if (off < 0.3) break;
      gainDb = Math.min(30, gainDb + off);
    }
    return out;
  }

  var WORKLET = 'class C extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(1024);this.n=0}process(i){const c=i[0][0];if(c){for(let k=0;k<c.length;k++){this.b[this.n++]=c[k];if(this.n===1024){this.port.postMessage(this.b.slice());this.n=0}}}return true}}registerProcessor("capture",C)';

  // Opens the mic and calls onLevel(peak 0..1) as audio arrives. start() begins keeping samples.
  async function openMic(onLevel, opts) {
    opts = opts || {};
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.AudioWorkletNode) throw new Error('unsupported');
    var ctx = new (window.AudioContext || window.webkitAudioContext)(), stream;
    try {
      var resumed = ctx.resume();
      stream = await navigator.mediaDevices.getUserMedia({ audio: Object.assign({ echoCancellation: false, noiseSuppression: !!opts.denoise, autoGainControl: false }, opts.mic ? { deviceId: { ideal: opts.mic } } : null) });
      await resumed;
      var url = URL.createObjectURL(new Blob([WORKLET], { type: 'text/javascript' }));
      await ctx.audioWorklet.addModule(url);
      URL.revokeObjectURL(url);
    } catch (e) {
      if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
      ctx.close();
      throw e;
    }
    var node = new AudioWorkletNode(ctx, 'capture'), mute = ctx.createGain(), chunks = [], keep = false;
    mute.gain.value = 0;
    ctx.createMediaStreamSource(stream).connect(node); node.connect(mute); mute.connect(ctx.destination);
    node.port.onmessage = function (e) {
      var m = 0, d = e.data;
      for (var i = 0; i < d.length; i++) { var a = Math.abs(d[i]); if (a > m) m = a; }
      onLevel(m);
      if (keep) chunks.push(d);
    };
    return {
      rate: ctx.sampleRate,
      onEnded: function (cb) { stream.getTracks()[0].addEventListener('ended', cb); },
      start: function () { chunks = []; keep = true; },
      close: function () {
        keep = false; node.port.onmessage = null;
        stream.getTracks().forEach(function (t) { t.stop(); });
        ctx.close();
        var n = chunks.reduce(function (s, c) { return s + c.length; }, 0), x = new Float32Array(n), o = 0;
        chunks.forEach(function (c) { x.set(c, o); o += c.length; });
        return x;
      }
    };
  }

  // A plain, uncompressed zip. files: [{name, data: Uint8Array}] -> parts for a Blob.
  function zip(files) {
    var table = new Uint32Array(256).map(function (_, n) { for (var k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n; });
    function crc(d) { var c = -1; for (var i = 0; i < d.length; i++) c = table[(c ^ d[i]) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; }
    var parts = [], dir = [], at = 0, dirSize = 0, enc = new TextEncoder();
    files.forEach(function (f) {
      var name = enc.encode(f.name), sum = crc(f.data), n = f.data.length;
      var a = new DataView(new ArrayBuffer(30)), b = new DataView(new ArrayBuffer(46));
      a.setUint32(0, 0x04034b50, true); b.setUint32(0, 0x02014b50, true); b.setUint16(4, 20, true);
      [[a, 4], [b, 6]].forEach(function (x) {
        var v = x[0], o = x[1];
        v.setUint16(o, 20, true); v.setUint16(o + 2, 0x0800, true); v.setUint16(o + 8, 0x21, true);
        v.setUint32(o + 10, sum, true); v.setUint32(o + 14, n, true); v.setUint32(o + 18, n, true); v.setUint16(o + 22, name.length, true);
      });
      b.setUint32(42, at, true);
      parts.push(a.buffer, name, f.data); dir.push(b.buffer, name);
      at += 30 + name.length + n; dirSize += 46 + name.length;
    });
    var e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, dirSize, true); e.setUint32(16, at, true);
    return parts.concat(dir, e.buffer);
  }

  window.TakeAudio = { zip: zip, measure: measure, bars: bars, wav: wav, unwav: unwav, polish: polish, openMic: openMic, db20: db20 };
})();
