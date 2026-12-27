// Renders the field guide: guide/fish/<species>.webp portraits and guide/sites/<site>.webp views.
// Usage, from biota/: node tools/guide.cjs [fish|sites] [first] [step]   (rerun when animals or reefs change)
const fs = require("fs"), path = require("path"), openStudio = require("./studio.cjs");
const out = path.resolve(__dirname, "../guide");
const [kind = "sites", first = 0, step = 1] = process.argv.slice(2).map((a) => (isNaN(a) ? a : +a));

// Every species in a dive on a clear background, centred and filling the frame.
async function portraits(i) {
  const { d, r, T, sites } = studio, W = 480, H = 336, gl = r.getContext(), out = {};
  if (!studio.scene) {
    const scene = studio.scene = new T.Scene();
    scene.add(new T.HemisphereLight(0xfffaff, 0xffead5, 1.68));
    for (const [x, y, z, power, color] of [[4, 6, 4, 2.1, 0xfff6ed], [-3, 3, -3, 1.3, 0xc7eaff], [-4, 0, 3, 0.56, 0xfffcfa]]) {
      const light = new T.DirectionalLight(color, power);
      light.position.set(x, y, z);
      scene.add(light);
    }
    // Animal materials white-balance the blue reef light, so tint the studio to match.
    const tint = new T.Color(0.69, 1.18, 1.43);
    scene.traverse((o) => { if (o.isLight) { o.color.multiply(tint); o.groundColor?.multiply(tint); } });
    studio.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 10);
  }
  const { scene, cam } = studio;
  await d.load(sites[i]);
  for (let k = 0; k < 120; k++) d.update(0.033); // octopuses settle onto their rocks
  r.setSize(W, H);
  r.setClearColor(0, 0);
  const extent = () => {
    const px = new Uint8Array(W * H * 4);
    gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
    let l = W, b = H, t = 0, h = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (px[(y * W + x) * 4 + 3] >= 10) {
      l = Math.min(l, x); h = Math.max(h, x); b = Math.min(b, y); t = Math.max(t, y);
    }
    return [l, b, h, t];
  };
  for (const actor of d.actors) {
    const { id, archetype } = actor.sp;
    if (out[id]) continue;
    // Small fish are drawn by their school, which keeps complete ones to copy from.
    const batch = d.schools.find(([, fish]) => fish.includes(actor))?.[0];
    const { wrapper: w, length } = batch ? { wrapper: batch.shapes[0].wrapper, length: batch.length } : actor;
    // Coverage writes partial alpha, which a clear canvas would keep. Blend fins here instead.
    w.traverse(({ material: m }) => { if (m?.alphaToCoverage) Object.assign(m, { alphaToCoverage: false, transparent: true, needsUpdate: true }); });
    scene.add(w);
    w.position.set(0, 0, 0);
    w.scale.setScalar(1 / length);
    w.rotation.set({ ray: 1.22, turtle: 0.66, octopus: 0.68 }[archetype] ?? 0.065, -0.22, 0.028);
    let x = 0, y = 0, span = 3.5;
    for (let pass = 0; pass < 7 && !out[id]; pass++) {
      cam.position.set(x, y, 1.7);
      cam.zoom = 2 / span; cam.top = H / W; cam.bottom = -H / W;
      cam.updateProjectionMatrix();
      r.setRenderTarget(null);
      r.render(scene, cam);
      const [l, b, h, t] = extent();
      if (h <= l || t <= b) throw Error("empty " + id);
      if (l < 2 || b < 2 || h >= W - 2 || t >= H - 2) { span *= 1.35; continue; }
      if (pass && Math.max((h - l) / W, (t - b) / H) > 0.84) {
        if (id === "eagleRay" || id === "atlanticRay") {
          // The whip tail is longer than the ray. Let it run out of the frame.
          const close = span * Math.max(0.62, (t - b) / H / 0.88);
          cam.position.set(x + (h / W - 0.5) * span - 0.46 * close, y + ((b + t) / 2 / H - 0.5) * span * H / W, 1.7);
          cam.zoom = 2 / close; cam.updateProjectionMatrix();
          r.render(scene, cam);
        }
        out[id] = r.domElement.toDataURL("image/webp", 0.92);
      }
      x += ((l + h + 1) / 2 - W / 2) * span / W;
      y += ((t + b + 1) / 2 - H / 2) * span / W;
      span *= Math.max((h - l + 1) / W, (t - b + 1) / H) / 0.907;
    }
    if (!out[id]) throw Error("could not frame " + id);
    w.removeFromParent();
  }
  return out;
}

// Watch a dive for a while and keep the moment with the most to see.
async function view(i) {
  const { d, r, T, sites } = studio, W = 960, H = 540, p = new T.Vector3();
  studio.seed(5 + i);
  r.setSize(W, H);
  d.resize(W, H);
  await d.load(sites[i]);
  await new Promise((done) => setTimeout(done, 1200));
  const star = { "kona-manta": "mantaRay", "monterey-bay": "seaOtter" }[sites[i].id]; // what people dive there to see
  let best = -Infinity, picture;
  for (let k = 0; k < 1200; k++) {
    d.update(0.033);
    if (k < 60 || k % 15) continue;
    d.camera.updateMatrixWorld();
    let score = 0;
    const kinds = new Set();
    for (const a of d.actors) {
      const far = a.wrapper.position.distanceTo(d.camera.position);
      p.copy(a.wrapper.position).project(d.camera);
      const size = a.length / far; // about 1 fills the frame
      const cut = Math.max(Math.abs(p.x), Math.abs(p.y)) + size * 0.5;
      if (p.z > 1 || Math.max(Math.abs(p.x), Math.abs(p.y)) > 1 + size) continue;
      if (size > 0.6 || (size > 0.12 && cut > 0.98)) { score -= 4 * size + 0.6; continue; } // looming, or sliced by the edge
      if (cut > 1) continue;
      const seen = Math.min(1, size / 0.12) * Math.exp(-far * 0.09) * (0.35 + 0.65 * Math.abs(Math.cos(a.yaw - d.yaw)));
      score += (seen + (kinds.has(a.sp.id) ? 0 : seen * 1.5)) * (star === a.sp.id ? 5 : 1);
      kinds.add(a.sp.id);
    }
    if (score > best) { best = score; d.render(r); picture = r.domElement.toDataURL("image/webp", 0.86); }
  }
  return { [sites[i].id]: picture };
}

(async () => {
  const { page, close } = await openStudio({ transparent: kind === "fish" });
  const count = await page.evaluate(() => studio.sites.length);
  for (let i = first; i < count; i += step) {
    const pictures = await page.evaluate(kind === "fish" ? portraits : view, i);
    for (const [id, url] of Object.entries(pictures)) fs.writeFileSync(path.join(out, kind, id + ".webp"), Buffer.from(url.split(",")[1], "base64"));
    console.log(i, Object.keys(pictures).join(" "));
  }
  await close();
})();
