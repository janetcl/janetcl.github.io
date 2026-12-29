# Eight Count: prototype plan

*24 December 2026. "Eight Count" is a working name.*

## Recommendation

Let the app keep time and let the AI only talk. A voice model speaks over a network, so its words land late by a varying amount and cannot count a dancer in. Here a local clock drives the clip, the counts and the lesson order. The voice model answers questions and calls the same commands as the buttons. (Confidence 9/10.)

For a video saved on the device, the coach now works out the moves itself: body tracking (MediaPipe Pose) runs in the browser and `moves.js` turns joint positions into cues on each count. It hears arms and legs on the same count, moves on the "and", steps, crosses, kicks, knee lifts, weight shifts, turns and repeats. Each 8-count is first taught with no beat, in pieces, arms and feet together; after that the voice only counts. It does not know step names, hand shapes, isolations or feel. YouTube videos still teach by counts, because the player does not expose the picture. The next thing to prove is whether a dancer can learn from these cues.

## Scope

| Built now | Next | Later |
| --- | --- | --- |
| YouTube link, own video file, demo dancer | Cues for YouTube videos, and step names | Camera feedback on the dancer |
| Tap-to-find beat, with a check mode | Shared library: one setup per video, reused by everyone | Tempo changes inside a song |
| Full lesson order, count-in, looping, speeds | Recorded human counts | Accounts and progress history |
| Buttons, hands-free commands, an Ask button: basic answers with no server, a live voice coach with one | Letting the live coach see the paused frame | |

## Lesson order

`warm up → watch → learn 1 → count 1 → learn 2 → count 2 → chain 1–2 (counts → music at 75% → music at 100%) → teach 3 → chain 1–3 → … → section checkpoint → full run → recap`

**How a move is taught.** `moves.js` decides where the pieces are and how hard each is; `Session.approach()` decides how to teach it.

| Rule | Why |
| --- | --- |
| No beat or count while a move is explained | Long cues during dancing distract; moves called on the beat were too much to follow |
| Watch the piece, then hear it, then do it | Dance students learned better from seeing first than from being told first ([2018, 18 students](https://pmc.ncbi.nlm.nih.gov/articles/PMC6284028)) |
| Moves that run together are one piece; a stop starts a new one. At most three moves a piece | Whole practice suits closely linked movement and part practice suits separate steps. A trend, not a significant result ([2009 meta-analysis](https://pubmed.ncbi.nlm.nih.gov/20038005/)) |
| Hard pieces get a slower first try and three tries; easy ones get one. The first look is a step nearer real speed | Assumption. Difficulty is our own score: turns, crosses, kicks, half counts, arms and feet at once |
| One how-to tip, only for moves people get stuck on | Assumption, from common teaching practice |
| "Again" slows a piece down and makes later moves like it count as harder | Assumption. Lasts for one lesson |

Whether two moves flow is measured: if the body slows to under 45% of the moves' own speed between them, that is a stop. The threshold was set by eye on 8 clips.

**One change from the brief.** Rebuilding from count 1 after every new 8-count grows with the square of the song length. Routines of up to 8 eight-counts follow the brief exactly. Longer ones chain inside each section, then join sections at checkpoints.

Estimated lesson length at 120 BPM, with four slow loops per move and about 6 seconds of talk per step:

| Routine | Always from count 1 | By section (built) |
| --- | --- | --- |
| 8 eight-counts (32 s) | 22 min | 22 min |
| 16 (64 s) | 60 min | 35 min |
| 24 (96 s) | 116 min | 54 min |
| 45 (3 min song) | 342 min | 109 min |

A full song does not fit in an hour either way. An hour holds about 24 eight-counts, so sell the session as "a verse and a chorus", not "the song".

## How it fits together

```
video (YouTube / file / demo) ──time──▶ clock ──▶ counts, highlights, loop points
                                                   ▲
buttons ─┐                                         │
on-device voice ─┼──▶ Session.dispatch() ──▶ lesson state ──▶ runner
live coach ─┘        (engine.js)               │
     ▲                                         └── one-line state per turn ──▶ live coach
     └── WebRTC to OpenAI, using a 60-second key from server.mjs
```

- **Once per video:** tempo, first count, sections, move names and cues. Stored as a small JSON object, reusable by any dancer.
- **Live:** conversation only.
- **Camera feedback later:** run pose tracking on the phone, compare joints with the routine per count, and send the coach a short text finding. It joins at `Session.describe()`; no video needs to leave the phone.
- **Stack:** plain web modules on GitHub Pages plus one small Node file. No build step. Only the live coach needs a server, because the OpenAI key cannot sit in a web page.

## Cost of a one-hour session

| | Typical hour | Heavy hour |
| --- | --- | --- |
| `gpt-realtime-2.1-mini` (default) | about $1.00 | about $3.00 |
| `gpt-realtime-2.1` | about $3.10 | about $9.90 |

These are estimates, not measurements. Assumptions:

- **Typical:** coach speaks 15 min, dancer 5 min, 120 turns, 3,500 tokens of context each, 80% cached.
- **Heavy:** coach 30 min, dancer 10 min, 200 turns, 50% cached.
- **Audio prices per 1M tokens (in / cached / out):** $32 / $0.40 / $64 for the full model, $10 / $0.30 / $20 for mini. The full model's in and out rates come from a search summary of OpenAI's pricing page. The cached and mini rates come from third-party pages. **TBD: verify all of them.**
- **Mini text prices:** TBD, verify. The code uses placeholders, and they are a small part of the total.

What keeps it down: counts, commands and all scripted teaching use the recorded coach and cost nothing; the microphone is open only while a question is being asked; context is cut at 3,000 tokens; the session ends itself at $5 or 60 minutes. The lesson shows a running cost from real usage data.

**Alternative to test:** OpenAI's newer GPT-Live is listed at $0.05 per active minute, or $3.00 for an hour, with backend model use billed separately. Its price is more predictable. Whether it can be held silent through a dance pass is unknown.

## Coach voices

| Job | Voice | Cost |
| --- | --- | --- |
| Counts, standard lines, demo lesson | Kokoro-82M, recorded ahead by `scripts/render_voice.py`, four voices | None |
| Moves typed for one routine | Kokoro-82M in the browser: 92 MB download once, then saved on the device | None |
| Live conversation (built) | OpenAI Realtime | See above |
| Live conversation (candidate) | Meta's Muse Realtime Voice, opened to developers 17 December 2026 | Reported $0.02 per connected minute, silence included: $1.20 an hour plus reasoning |

Muse is speech-to-speech; no plain text-to-speech version turned up, so it cannot replace the recordings. On a 4-core test machine the browser took about 3.5 seconds per second of speech, so moves are recorded during setup, not on the spot. Phone speed and memory are untested.

## Risks

| Risk | Why it matters | Quick test |
| --- | --- | --- |
| Cues are too rough to learn from | They name positions, not style. Checked by eye against 16 clips of dance pose data and 8 real dance videos; no dancer has graded them. If they are still too rough, the next step is a vision model that watches the clip | Run 3 videos through a model that accepts YouTube links; a dancer grades each cue |
| YouTube rules | Its developer policies bar downloading, and separating audio from video. This app only uses the official player, but muting and looping it for lessons deserves a proper reading of the terms | Read the policy, then get a view from a lawyer before charging money |
| Music and echo confuse the microphone | False replies, extra cost | Phone speaker at 2 metres, with and without earbuds |
| Phones block sound that starts without a tap | Music may fail to start on its own on iPhone | One full lesson on a real iPhone |
| Player time is coarse | Counts could feel early or late | Compare counts with the beat by ear; use the timing slider |
| Bluetooth delay | Counts arrive late | Same slider; later, measure it per device |

On move descriptions: Google's Gemini API documents direct YouTube links for public videos, sampling 1 frame per second by default and up to 24 on request. One frame per second misses most of an 8-count, so test at 8 or more.

## Running it

**Asking the coach.** The Ask button stops the lesson and listens. With no server, the browser turns speech into text and `answers.js` looks the answer up: what is on a count, which arm or foot, how to do a move. With the server, it is a conversation with OpenAI's voice model, which gets the moves of the current 8-count and can change the lesson.

**Turning on the live coach for janetlee.me.** `cloud/live_modal.py` runs on Modal and deploys from GitHub Actions ("Deploy the live dance coach"). Add these repository secrets, then run that workflow: `MODAL_TOKEN_ID`, `MODAL_TOKEN_SECRET`, `OPENAI_API_KEY`, `COACH_PIN` (choose a long one; it guards the OpenAI credit). Also set a monthly budget on the OpenAI project. If the address the deploy prints differs from the one in `app.js`, change it there. It has been tested with OpenAI simulated, never against the real API.

On your own computer, from this folder:

```bash
OPENAI_API_KEY=... node server.mjs
```

Then open http://127.0.0.1:5178 and press Ask. To serve it to other devices, set `HOST` and `COACH_PIN` too; phones also need HTTPS before they allow the microphone.

To re-record the coach after editing `lines.js` or `demo.js`, see the top of `scripts/render_voice.py`.

Tests:

```bash
npm test
```

## Sources

- [OpenAI pricing](https://developers.openai.com/api/docs/pricing), [voice cost guide](https://developers.openai.com/api/docs/guides/voice-latency-cost), [GPT-Live-1.2](https://developers.openai.com/api/docs/models/gpt-live-1.2)
- [Third-party Realtime price summary](https://www.developersdigest.tech/voice-agents/openai-realtime)
- [YouTube developer policies](https://developers.google.com/youtube/terms/developer-policies), [player reference](https://developers.google.com/youtube/iframe_api_reference)
- [Muse Realtime Voice coverage](https://thenewstack.io/meta-muse-realtime-voice/), [billing details](https://www.techtimes.com/articles/332736/20261218/meta-muse-realtime-voice-api-opens-developers-2-cents-per-minute-bills-silence-reasoning-extra.htm)
- [Gemini video understanding](https://ai.google.dev/gemini-api/docs/video-understanding)

All were read through search summaries, not the pages themselves. Check them before relying on a figure.
