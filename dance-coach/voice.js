// Two interchangeable coaches. LocalVoice is free and runs on the device.
// LiveCoach is a real conversation over OpenAI's Realtime API.
import { parseCommand } from './commands.js';
import { usageCost } from './cost.js';

export class LocalVoice {
  constructor({ onCommand, onHeard }) { Object.assign(this, { onCommand, onHeard }); this.talking = false; }
  static canListen() { return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition); }
  say(text) {
    this.hush();
    const synth = window.speechSynthesis;
    const fallback = 900 + text.split(' ').length * 330;
    return new Promise((done) => {
      let timer;
      const end = () => { clearTimeout(timer); this.talking = false; this.finish = null; done(); };
      this.finish = end; this.talking = true;
      // Some phones never fire onend, and some browsers have no voices at all.
      timer = setTimeout(end, synth?.getVoices().length ? fallback * 2 : Math.min(fallback, 3500));
      if (!synth) return;
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US'; u.rate = 1.05; u.onend = end;
      synth.speak(u);
    });
  }
  hush() { window.speechSynthesis?.cancel(); this.finish?.(); }
  listen(sections) {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!R) return false;
    this.stopListening();
    const rec = (this.rec = new R());
    rec.continuous = true; rec.lang = 'en-US';
    rec.onresult = (e) => {
      const text = e.results[e.results.length - 1][0].transcript;
      if (this.talking) return; // do not obey the coach's own voice
      this.onHeard?.(text);
      const c = parseCommand(text, sections);
      if (c) this.onCommand(c.action, c.args);
    };
    rec.onerror = (e) => { if (/not-allowed|service/.test(e.error)) { this.rec = null; this.onHeard?.('Microphone is blocked. Use the buttons instead.'); } };
    rec.onend = () => { if (this.rec === rec) setTimeout(() => { if (this.rec === rec) try { rec.start(); } catch {} }, 250); };
    rec.start();
    return true;
  }
  stopListening() { const r = this.rec; this.rec = null; try { r?.stop(); } catch {} }
}

export class LiveCoach {
  /** describe() gives lesson state. hold()/release() pause and resume the clip around conversation. */
  constructor({ model, budget, describe, onAction, hold, release, onCost, onStatus, onEnd }) {
    Object.assign(this, { model, budget, describe, onAction, hold, release, onCost, onStatus, onEnd });
    this.spent = 0; this.waiting = new Map();
  }
  async connect(pin) {
    const res = await fetch('/api/session', { method: 'POST', headers: { 'content-type': 'application/json', 'x-coach-pin': pin || '' }, body: JSON.stringify({ model: this.model }) });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.error || 'The live coach could not start.');
    this.model = body.model;
    this.mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    const pc = (this.pc = new RTCPeerConnection());
    this.audio = Object.assign(document.createElement('audio'), { autoplay: true });
    pc.ontrack = (e) => { this.audio.srcObject = e.streams[0]; };
    pc.onconnectionstatechange = () => { if (['failed', 'closed', 'disconnected'].includes(pc.connectionState)) this.close('The live coach disconnected.'); };
    for (const t of this.mic.getTracks()) pc.addTrack(t, this.mic);
    const dc = (this.dc = pc.createDataChannel('oai-events'));
    dc.onmessage = (e) => this.handle(JSON.parse(e.data));
    const open = new Promise((ok, no) => { dc.onopen = ok; setTimeout(() => no(new Error('The live coach took too long to connect.')), 15000); });
    await pc.setLocalDescription(await pc.createOffer());
    const sdp = await fetch('https://api.openai.com/v1/realtime/calls', { method: 'POST', body: pc.localDescription.sdp, headers: { authorization: `Bearer ${body.key}`, 'content-type': 'application/sdp' } });
    if (!sdp.ok) throw new Error(`The live coach was refused (${sdp.status}).`);
    await pc.setRemoteDescription({ type: 'answer', sdp: await sdp.text() });
    await open;
    this.hour = setTimeout(() => this.close('One hour is up. Buttons and device voice still work.'), 60 * 60e3);
  }
  send(o) { if (this.dc?.readyState === 'open') this.dc.send(JSON.stringify(o)); }
  /** Muting stops audio being sent, so music in the room is neither billed nor answered. */
  setMic(on) { this.mic?.getAudioTracks().forEach((t) => { t.enabled = on; }); }

  /** A scripted line, spoken outside the conversation so it carries no history cost. */
  say(text) {
    this.hush();
    const tag = `say-${Math.random().toString(36).slice(2)}`;
    return new Promise((done) => {
      const timer = setTimeout(() => this.settle(tag), 25000);
      this.waiting.set(tag, () => { clearTimeout(timer); done(); });
      this.sayId = null;
      this.send({ type: 'response.create', response: { conversation: 'none', metadata: { tag }, tool_choice: 'none', input: [{ type: 'message', role: 'user', content: [{ type: 'input_text', text: `Say this to the dancer, warmly and in your own rhythm. Keep every fact, add no moves: "${text}"` }] }] } });
    });
  }
  settle(tag) { const f = this.waiting.get(tag); this.waiting.delete(tag); f?.(); }
  hush() {
    if (!this.waiting.size) return;
    // Scripted lines sit outside the conversation, so they must be cancelled by id.
    this.send({ type: 'response.cancel', ...(this.sayId && { response_id: this.sayId }) }); this.send({ type: 'output_audio_buffer.clear' });
    for (const tag of [...this.waiting.keys()]) this.settle(tag);
  }
  handle(e) {
    switch (e.type) {
      case 'input_audio_buffer.speech_started': this.turn = true; this.hold(); this.onStatus('Listening'); break;
      case 'input_audio_buffer.committed':
        // State goes in as one appended line, which keeps the cached prefix intact.
        this.send({ type: 'conversation.item.create', item: { type: 'message', role: 'system', content: [{ type: 'input_text', text: this.describe() }] } });
        this.send({ type: 'response.create' });
        this.onStatus('Thinking'); break;
      case 'output_audio_buffer.started': this.speaking = true; this.onStatus('Coach talking'); break;
      case 'output_audio_buffer.stopped': case 'output_audio_buffer.cleared': this.speaking = false; this.spoken(); break;
      case 'response.created': if (e.response.metadata?.tag) this.sayId = e.response.id; break;
      case 'response.done': this.done(e.response); break;
      case 'error': console.warn('realtime', e.error?.code, e.error?.message); break;
    }
  }
  done(r) {
    this.spent += usageCost(r.usage, this.model);
    this.onCost(this.spent);
    const tag = r.metadata?.tag;
    if (tag) { this.finished = tag; if (!this.speaking) this.spoken(); }
    else if (r.status !== 'cancelled') {
      const call = (r.output || []).find((x) => x.type === 'function_call');
      let after = () => this.release();
      if (call) {
        let a = {};
        try { a = JSON.parse(call.arguments || '{}'); } catch {}
        const { action, ...args } = a;
        after = () => {
          const res = action === 'none' ? { ok: true } : this.onAction(action, args);
          this.send({ type: 'conversation.item.create', item: { type: 'function_call_output', call_id: call.call_id, output: JSON.stringify(res) } });
          if (!res.ok) this.send({ type: 'response.create' }); // let it explain why not
          else if (action === 'none') this.release();
        };
      }
      this.after = after;
      if (!this.speaking) this.spoken();
    }
    if (this.spent >= this.budget) this.close(`The $${this.budget} budget for this session is used. Buttons and device voice still work.`);
  }
  /** Runs once the coach has gone quiet, not when the text is ready. */
  spoken() {
    if (this.finished) { const t = this.finished; this.finished = null; this.settle(t); }
    if (this.after) { const f = this.after; this.after = null; this.turn = false; f(); }
    this.onStatus('');
  }
  close(reason) {
    if (this.closed) return;
    this.closed = true;
    clearTimeout(this.hour);
    for (const tag of [...this.waiting.keys()]) this.settle(tag);
    this.mic?.getTracks().forEach((t) => t.stop());
    this.dc?.close(); this.pc?.close();
    this.onEnd(reason);
  }
}
