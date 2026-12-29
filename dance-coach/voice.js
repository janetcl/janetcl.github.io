// CommandListener: free voice commands while dancing. hearOnce: one question, as text.
// LiveCoach: a real conversation over OpenAI's Realtime API.
import { parseCommand } from './commands.js';
import { usageCost } from './cost.js';

export class CommandListener {
  /** isTalking() lets us ignore the coach's own voice. */
  constructor({ onCommand, onHeard, isTalking }) { Object.assign(this, { onCommand, onHeard, isTalking }); }
  static canListen() { return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition); }
  listen(sections) {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!R) return false;
    this.stopListening();
    const rec = (this.rec = new R());
    rec.continuous = true; rec.lang = 'en-US';
    rec.onresult = (e) => {
      const text = e.results[e.results.length - 1][0].transcript;
      if (this.isTalking()) return; // do not obey the coach's own voice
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

/** One spoken question, turned into text by the browser. Returns a function that stops it. */
export function hearOnce({ onText, onEnd }) {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) { onEnd('unsupported'); return () => {}; }
  const rec = new R(); let over = false;
  const end = (why) => { if (!over) { over = true; onEnd(why); } };
  rec.lang = 'en-US'; rec.interimResults = true;
  rec.onresult = (e) => {
    if (over) return;
    const r = e.results[e.results.length - 1], text = [...e.results].map((x) => x[0].transcript).join(' ').trim();
    if (r.isFinal) over = true;
    onText(text, r.isFinal);
  };
  rec.onerror = (e) => end(/not-allowed|service/.test(e.error) ? 'blocked' : 'silence');
  rec.onend = () => end('silence');
  try { rec.start(); } catch { end('silence'); }
  return () => { over = true; try { rec.abort(); } catch {} };
}

/**
 * A spoken conversation with OpenAI's Realtime voice model. The microphone is
 * open only between listen() and the end of the question, so the coach, the
 * counts and the music in the room are never sent or billed.
 */
export class LiveCoach {
  /** onState('listening' | 'thinking' | 'talking' | 'quiet'), onWords(text so far), onAction(action, args) returns { ok }. */
  constructor({ api = '', model, voice, budget, describe, onAction, onState, onWords, onCost, onEnd }) {
    Object.assign(this, { api, model, voice, budget, describe, onAction, onState, onWords, onCost, onEnd });
    this.spent = 0;
  }
  async connect(pin) {
    const res = await fetch(`${this.api}/api/session`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-coach-pin': pin || '' }, body: JSON.stringify({ model: this.model, voice: this.voice }) });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(body.error || 'The live coach could not start.'), { status: res.status });
    this.model = body.model;
    this.mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    this.setMic(false);
    const pc = (this.pc = new RTCPeerConnection());
    this.audio = Object.assign(document.createElement('audio'), { autoplay: true });
    pc.ontrack = (e) => { this.audio.srcObject = e.streams[0]; };
    pc.onconnectionstatechange = () => { if (['failed', 'closed', 'disconnected'].includes(pc.connectionState)) this.close('The live coach disconnected.'); };
    for (const t of this.mic.getTracks()) pc.addTrack(t, this.mic);
    const dc = (this.dc = pc.createDataChannel('oai-events'));
    dc.onmessage = (e) => this.handle(JSON.parse(e.data));
    const open = new Promise((ok, no) => { dc.onopen = ok; setTimeout(() => no(new Error('The live coach took too long to connect.')), 15000); });
    open.catch(() => {});
    await pc.setLocalDescription(await pc.createOffer());
    const sdp = await fetch('https://api.openai.com/v1/realtime/calls', { method: 'POST', body: pc.localDescription.sdp, headers: { authorization: `Bearer ${body.key}`, 'content-type': 'application/sdp' } });
    if (!sdp.ok) throw new Error(`The live coach was refused (${sdp.status}).`);
    await pc.setRemoteDescription({ type: 'answer', sdp: await sdp.text() });
    await open;
    this.hour = setTimeout(() => this.close('One hour is up. The recorded coach still works.'), 60 * 60e3);
  }
  send(o) { if (this.dc?.readyState === 'open') this.dc.send(JSON.stringify(o)); }
  setMic(on) { this.mic?.getAudioTracks().forEach((t) => { t.enabled = on; }); }

  /** Open the microphone for one question. Goes quiet by itself if nothing is said. */
  listen(patience = 9000) {
    this.on = true; this.words = '';
    this.setMic(true); this.onState('listening');
    clearTimeout(this.idle); this.idle = setTimeout(() => this.rest(), patience);
  }
  /** A typed question, or one picked from a button. */
  askText(text) {
    this.on = true; this.words = ''; clearTimeout(this.idle); this.setMic(false);
    this.send({ type: 'conversation.item.create', item: { type: 'message', role: 'user', content: [{ type: 'input_text', text }] } });
    this.think();
  }
  think() {
    // State goes in as one appended line, which keeps the cached prefix intact.
    this.send({ type: 'conversation.item.create', item: { type: 'message', role: 'system', content: [{ type: 'input_text', text: this.describe() }] } });
    this.send({ type: 'response.create' });
    this.onState('thinking');
  }
  /** Stop listening and talking. The connection stays, so the next question starts at once. */
  rest() {
    if (!this.on) return;
    this.on = false; this.after = null; clearTimeout(this.idle); this.setMic(false);
    if (this.busy) this.send({ type: 'response.cancel' });
    if (this.speaking) this.send({ type: 'output_audio_buffer.clear' });
    this.send({ type: 'input_audio_buffer.clear' });
    this.onState('quiet');
  }
  handle(e) {
    if (e.type === 'response.created') this.busy = true;
    if (e.type === 'response.done') { this.busy = false; this.bill(e.response); }
    if (e.type === 'error') console.warn('realtime', e.error?.code, e.error?.message);
    if (e.type === 'output_audio_buffer.started') this.speaking = true;
    if (/^output_audio_buffer\.(stopped|cleared)$/.test(e.type)) this.speaking = false;
    if (!this.on) return; // they went back to dancing
    switch (e.type) {
      case 'input_audio_buffer.speech_started': clearTimeout(this.idle); break;
      case 'input_audio_buffer.committed': this.setMic(false); this.think(); break;
      case 'response.output_audio_transcript.delta': this.words += e.delta; this.onWords(this.words); break;
      case 'output_audio_buffer.started': this.onState('talking'); break;
      case 'output_audio_buffer.stopped': case 'output_audio_buffer.cleared': this.spoken(); break;
      case 'response.done': this.done(e.response); break;
    }
  }
  bill(r) {
    this.spent += usageCost(r.usage, this.model);
    this.onCost(this.spent);
    if (this.spent >= this.budget) this.close(`The $${this.budget} budget for this session is used. The recorded coach still works.`);
  }
  done(r) {
    if (r.status === 'cancelled' || this.closed) return;
    const call = (r.output || []).find((x) => x.type === 'function_call');
    this.after = () => this.listen(6000); // room for a follow-up
    if (call) {
      let a = {};
      try { a = JSON.parse(call.arguments || '{}'); } catch {}
      const { action, ...args } = a;
      this.after = () => {
        const res = action === 'none' ? { ok: true } : this.onAction(action, args);
        this.send({ type: 'conversation.item.create', item: { type: 'function_call_output', call_id: call.call_id, output: JSON.stringify(res) } });
        if (!res.ok) { this.words = ''; this.send({ type: 'response.create' }); } // let it explain why not
        else this.rest();
      };
    }
    if (!this.speaking) this.spoken();
  }
  /** Runs once the coach has gone quiet, not when the text is ready. */
  spoken() { const f = this.after; this.after = null; f?.(); }
  close(reason) {
    if (this.closed) return;
    this.closed = true;
    clearTimeout(this.hour); clearTimeout(this.idle); this.on = false;
    this.mic?.getTracks().forEach((t) => t.stop());
    this.dc?.close(); this.pc?.close();
    this.onEnd(reason);
  }
}
