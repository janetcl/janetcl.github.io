// Runs Kokoro off the main thread so counts never stutter while it works.
self.onmessage = async ({ data: { voice, lines } }) => {
  try {
    const { KokoroTTS } = await import('https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js');
    let last = -1;
    const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', {
      dtype: 'q8', device: 'wasm',
      progress_callback: (p) => {
        if (p.status !== 'progress' || !/onnx$/.test(p.file)) return;
        const pc = Math.floor(p.progress); if (pc !== last) { last = pc; self.postMessage({ loading: pc }); }
      },
    });
    for (const text of lines) {
      const { audio } = await tts.generate(text, { voice, speed: 1.05 });
      const pcm = Int16Array.from(audio, (v) => Math.max(-1, Math.min(1, v)) * 32767);
      self.postMessage({ text, pcm }, [pcm.buffer]);
    }
  } catch (e) { self.postMessage({ error: `The voice could not be made: ${e.message}` }); }
};
