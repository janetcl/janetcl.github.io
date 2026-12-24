// Renders descents/<site>.webp, the tall surface-to-reef view shown while a dive loads.
// Usage, from biota/: node tools/descents.cjs [first] [step]   (needs Playwright; rerun when the reef or water changes)
const fs = require("fs"), path = require("path"), openStudio = require("./studio.cjs");
const out = path.resolve(__dirname, "../descents");
(async () => {
  const [first = 0, step = 1] = process.argv.slice(2).map(Number);
  fs.mkdirSync(out, { recursive: true });
  const { page, close } = await openStudio();
  const count = await page.evaluate(() => studio.sites.length);
  for (let i = first; i < count; i += step) {
    const [id, data] = await page.evaluate(async (i) => {
      const { d, r, T, sites } = studio;
      studio.seed();
      await d.load(sites[i]);
      await new Promise((f) => setTimeout(f, 1500));
      for (let k = 0; k < 30; k++) d.update(0.033);
      d.actorRoot.visible = false;
      const w = 1500, h = 1500, camera = new T.PerspectiveCamera(92, w / h, 0.05, 80);
      camera.position.set(0, -0.35, 4.4);
      camera.rotation.x = 0.17;
      r.setSize(w, h);
      d.env.render(r, camera);
      d.actorRoot.visible = true;
      const c = document.createElement("canvas");
      c.width = c.height = 1200;
      const g = c.getContext("2d");
      g.filter = "blur(1.2px)"; // a little out of focus, until the dive itself appears
      g.drawImage(r.domElement, 0, 0, c.width, c.height);
      return [sites[i].id, c.toDataURL("image/webp", 0.72).split(",")[1]];
    }, i);
    fs.writeFileSync(path.join(out, id + ".webp"), Buffer.from(data, "base64"));
    console.log(id, Math.round(data.length * 0.75 / 1024) + " KB");
  }
  await close();
})();
