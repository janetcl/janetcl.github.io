// A routine: { source, title, bpm, firstBeat, sections:[{name,count}], eights:[{name,cue}] }

import { beatsOf } from './moves.js';

export function youtubeId(input) {
  const s = String(input).trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  let u;
  try { u = new URL(/^https?:/.test(s) ? s : `https://${s}`); } catch { return null; }
  const host = u.hostname.replace(/^(www|m|music)\./, '');
  let id = null;
  if (host === 'youtu.be') id = u.pathname.split('/')[1];
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com')
    id = u.searchParams.get('v') || (u.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/) || [])[1];
  return id && /^[\w-]{11}$/.test(id) ? id : null;
}

/** "# Section" lines, then one "Move name: what to do" line per 8-count. */
export function parseOutline(text) {
  const sections = [], eights = [];
  for (const raw of text.split('\n')) {
    const s = raw.trim();
    if (!s) continue;
    if (s.startsWith('#')) { sections.push({ name: s.replace(/^#+\s*/, '') || `Part ${sections.length + 1}`, count: 0 }); continue; }
    if (!sections.length) sections.push({ name: 'Part 1', count: 0 });
    const at = s.indexOf(':');
    eights.push(at < 0 ? { name: s, cue: '' } : { name: s.slice(0, at).trim() || `8-count ${eights.length + 1}`, cue: s.slice(at + 1).trim() });
    sections[sections.length - 1].count++;
  }
  return { sections: sections.filter((x) => x.count), eights };
}

export function toOutline(r) {
  let i = 0;
  return r.sections.map((s) => [`# ${s.name}`, ...r.eights.slice(i, (i += s.count)).map((e) => (e.cue ? `${e.name}: ${e.cue}` : e.name))].join('\n')).join('\n\n');
}

export function blankOutline(count) {
  const out = [];
  for (let i = 0; i < count; i++) {
    if (i % 4 === 0) out.push(`${i ? '\n' : ''}# Part ${i / 4 + 1}`);
    out.push(`8-count ${i + 1}`);
  }
  return out.join('\n');
}

/** Feet and arms are taught apart only where the coach knows both. */
export function hasLayers(e) {
  const b = beatsOf(e.cue);
  return Boolean(b && b.some((x) => x.feet.length) && b.some((x) => x.arms.length));
}

export function sectionStarts(r) {
  let at = 0;
  return r.sections.map((s) => { const from = at; at += s.count; return { name: s.name, from, to: at - 1 }; });
}
