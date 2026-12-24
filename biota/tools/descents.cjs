// Renders descents/<site>.webp, the tall surface-to-reef view shown while a dive loads.
// Usage, from biota/: node tools/descents.cjs [first] [step]   (needs Playwright; rerun when the reef or water changes)
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "../.."), out = path.resolve(__dirname, "../descents");
const types = { ".js": "text/javascript", ".html": "text/html", ".css": "text/css", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg" };
(async () => {
  const [first = 0, step = 1] = process.argv.slice(2).map(Number);
  fs.mkdirSync(out, { recursive: true });
  const server = http.createServer((q, r) => {
    let f = path.join(root, decodeURIComponent(q.url.split("?")[0]));
    if (f.endsWith("/")) f += "index.html";
    fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); r.end(b); });
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"] });
  const page = await browser.newPage();
  await page.route((u) => u.hostname !== "127.0.0.1", (r) => r.abort());
  await page.route("**/app.js*", async (route) => {
    const response = await route.fetch();
    let body = await response.text();
    body = body.replace("  requestAnimationFrame(animate);\n", "").replace(/\nrequestAnimationFrame\(animate\);/, "")
      .replace("new THREE.WebGLRenderer({ canvas,", "new THREE.WebGLRenderer({ canvas, preserveDrawingBuffer:true,");
    route.fulfill({ response, body: body + "\nwindow.studio={sites:DIVE_SITES,d:diveScene,r:renderer,T:THREE};" });
  });
  await page.goto(`http://127.0.0.1:${server.address().port}/biota/`, { waitUntil: "domcontentloaded" });
  await page.waitForFunction("window.studio");
  const count = await page.evaluate(() => studio.sites.length);
  for (let i = first; i < count; i += step) {
    const [id, data] = await page.evaluate(async (i) => {
      const { d, r, T, sites } = studio;
      let s = 11;
      Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647;
      r.setPixelRatio(1);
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
  await browser.close();
  server.close();
})();
