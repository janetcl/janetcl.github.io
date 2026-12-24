// Body tracking (MediaPipe Pose, Apache-2.0) off the main thread, so tapping the
// beat stays exact. Frames never leave the device; only the model is downloaded.
const LIB = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0';
const MODEL = 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/1/pose_landmarker_full.task';
let poser, last = null, frames = 0, crowd = false;

self.onmessage = async ({ data: { start, frame, t, aspect } }) => {
  try {
    if (start) {
      const { PoseLandmarker, FilesetResolver } = await import(`${LIB}/vision_bundle.mjs`);
      poser = await PoseLandmarker.createFromOptions(await FilesetResolver.forVisionTasks(`${LIB}/wasm`, true), { baseOptions: { modelAssetPath: MODEL, delegate: 'CPU' }, runningMode: 'VIDEO', numPoses: 3 });
      return self.postMessage({ ready: true });
    }
    const { landmarks, worldLandmarks } = poser.detectForVideo(frame, Math.round(t * 1000));
    frame.close();
    const best = lead(landmarks, aspect);
    self.postMessage({ t, p: best?.p, w: best && worldLandmarks[best.i].map((q) => [q.x, q.y, q.z]) });
    // Looking for more people is most of the work. Stop once it is clear there is only one.
    crowd ||= landmarks.length > 1;
    if (++frames === 15 && !crowd) await poser.setOptions({ numPoses: 1 });
  } catch (e) { self.postMessage({ error: e.message }); }
};

/** Stay on one dancer: the biggest and most central first, then whoever is where they just were. */
function lead(all, aspect) {
  let best = null, top = -Infinity;
  for (const [i, lm] of all.entries()) {
    const p = lm.map((q) => [q.x * aspect, q.y]), y = p.map((q) => q[1]);
    const size = Math.max(...y) - Math.min(...y), x = (p[23][0] + p[24][0]) / 2, hy = (p[23][1] + p[24][1]) / 2;
    const seen = [11, 12, 23, 24].reduce((s, i) => s + (lm[i].visibility ?? 1), 0) / 4;
    const score = size * seen - (last ? 0.8 * Math.hypot(x - last.x, hy - last.y) : 0.3 * Math.abs(x - aspect / 2));
    if (seen > 0.5 && score > top) { top = score; best = { i, p, x, y: hy }; }
  }
  if (best) last = best;
  return best;
}
