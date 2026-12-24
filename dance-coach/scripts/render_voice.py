"""Record the coach's fixed lines, the demo routine and the counts with Kokoro.

    pip install kokoro-onnx soundfile        (also needs node and ffmpeg)
    python scripts/render_voice.py MODEL.onnx VOICES.bin [--all]

Model files: https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
"""
import hashlib, json, pathlib, re, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

ROOT = pathlib.Path(__file__).resolve().parent.parent
JS = ("Promise.all([import('./lines.js'),import('./demo.js')]).then(([l,d])=>console.log(JSON.stringify("
      "{lines:[...new Set([...l.fixedLines(),...l.routineLines(d.DEMO)])],voices:l.VOICES.map(v=>v.id)})))")
spec = json.loads(subprocess.check_output(["node", "-e", JS], cwd=ROOT))
NUMBERS = 'one two three four five six seven eight'.split()
EVERYTHING = '--all' in sys.argv  # otherwise only lines with no recording yet


def spoken(text):
    """Fragments are read as short phrases, not as bare words."""
    if text.startswith('On ') and text.endswith(','):
        return f'On {NUMBERS[int(text[3]) - 1]}{" and" if text.endswith(" and,") else ""},'
    return text if text[-1] in '.!?' else text[0].upper() + text[1:] + '.'


k = Kokoro(sys.argv[1], sys.argv[2])


def rms(a, sr, ms=10):
    w = int(sr * ms / 1000)
    return np.sqrt(np.convolve(a ** 2, np.ones(w) / w, "same"))


def trim(a, sr, floor=0.02):
    on = np.flatnonzero(rms(a, sr) > floor * rms(a, sr).max())
    return a[max(0, on[0] - int(.005 * sr)):on[-1] + int(.03 * sr)]


def save(a, sr, path, gain):
    with tempfile.TemporaryDirectory() as t:
        sf.write(f"{t}/a.wav", a * gain / max(1e-6, np.abs(a).max()), sr)
        subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{t}/a.wav", "-ac", "1", "-b:a", "56k", str(path)])


clips, leads = {t: hashlib.sha1(t.encode()).hexdigest()[:8] for t in spec["lines"]}, {}
for v in spec["voices"]:
    out = ROOT / "clips" / v
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("*.mp3"):
        if EVERYTHING or (old.stem not in clips.values() and not re.fullmatch(r"n[1-8]", old.stem)):
            old.unlink()
    for text, name in clips.items():
        if (out / f"{name}.mp3").exists():
            continue
        a, sr = k.create(spoken(text), voice=v, speed=1.25 if text.endswith('!') and len(text.split()) < 5 else 1.05, lang="en-us")
        save(trim(a, sr), sr, out / f"{name}.mp3", .85)
    leads[v] = []
    for i, word in enumerate("One Two Three Four Five Six Seven Eight".split()):
        a, sr = k.create(word + "!", voice=v, speed=1.15, lang="en-us")
        a = trim(a, sr, .04)
        a = a[:int(.46 * sr)]  # shorter than one beat at 130 BPM
        a[-int(.05 * sr):] *= np.linspace(1, 0, int(.05 * sr))
        e = rms(a, sr, 20)
        # Dancers hear the beat where the vowel swells, not at the first hiss of "six".
        leads[v].append(round(min(.2, float(np.argmax(e > .6 * e.max())) / sr), 3))
        save(a, sr, out / f"n{i + 1}.mp3", .95)
    print(v, leads[v], flush=True)
(ROOT / "clips" / "index.js").write_text(
    "// Written by scripts/render_voice.py. Do not edit.\n"
    f"export const CLIPS = {json.dumps(clips, indent=1)};\nexport const LEADS = {json.dumps(leads)};\n")
