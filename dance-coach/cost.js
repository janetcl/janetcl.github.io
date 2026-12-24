// USD per 1M tokens. The two audio columns were cross-checked by web search on
// 24 Dec 2026; the mini text rates are unverified. Confirm on OpenAI's pricing page.
export const PRICES = {
  'gpt-realtime-2.1': { textIn: 4, textCached: 0.4, textOut: 24, audioIn: 32, audioCached: 0.4, audioOut: 64 },
  'gpt-realtime-2.1-mini': { textIn: 0.6, textCached: 0.06, textOut: 2.4, audioIn: 10, audioCached: 0.3, audioOut: 20 },
};
export const USER_TOKENS_PER_MIN = 600; // 1 token per 100 ms
export const COACH_TOKENS_PER_MIN = 1200; // 1 token per 50 ms

/** Cost of one response from the usage block on response.done. */
export function usageCost(usage, model) {
  const p = PRICES[model] || PRICES['gpt-realtime-2.1'];
  const i = usage?.input_token_details || {}, c = i.cached_tokens_details || {}, o = usage?.output_token_details || {};
  const ca = c.audio_tokens || 0, ct = c.text_tokens || 0;
  return (Math.max(0, (i.audio_tokens || 0) - ca) * p.audioIn + ca * p.audioCached
    + Math.max(0, (i.text_tokens || 0) - ct) * p.textIn + ct * p.textCached
    + (o.audio_tokens || 0) * p.audioOut + (o.text_tokens || 0) * p.textOut) / 1e6;
}

/** Planning estimate for one session. Every input is an assumption, not a measurement. */
export function estimateSession(model, a = {}) {
  const { coachMin = 15, userMin = 5, turns = 120, context = 3500, cachedShare = 0.8, audioShare = 0.6 } = a;
  const p = PRICES[model];
  const tok = turns * context, fresh = tok * (1 - cachedShare), cached = tok * cachedShare;
  const speechOut = (coachMin * COACH_TOKENS_PER_MIN * p.audioOut) / 1e6;
  const speechIn = (userMin * USER_TOKENS_PER_MIN * p.audioIn) / 1e6;
  const history = (fresh * (audioShare * p.audioIn + (1 - audioShare) * p.textIn) + cached * (audioShare * p.audioCached + (1 - audioShare) * p.textCached)) / 1e6;
  return { speechOut, speechIn, history, total: speechOut + speechIn + history };
}
