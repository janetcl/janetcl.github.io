// Opens Biota in a headless browser with its scene exposed as `studio`, for rendering pictures. Needs Playwright.
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "../..");
const types = { ".js": "text/javascript", ".html": "text/html", ".css": "text/css", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg" };

module.exports = async function openStudio({ transparent = false } = {}) {
  const server = http.createServer((q, r) => {
    let f = path.join(root, decodeURIComponent(q.url.split("?")[0]));
    if (f.endsWith("/")) f += "index.html";
    fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); r.end(b); });
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"] });
  const page = await browser.newPage();
  page.on("pageerror", (e) => console.log(e.message));
  await page.route((u) => u.hostname !== "127.0.0.1", (r) => r.abort());
  await page.route("**/app.js*", async (route) => {
    const response = await route.fetch();
    const body = (await response.text())
      .replace("  requestAnimationFrame(animate);\n", "").replace(/\nrequestAnimationFrame\(animate\);/, "")
      .replace("new THREE.WebGLRenderer({ canvas,", `new THREE.WebGLRenderer({ canvas, alpha:${transparent}, preserveDrawingBuffer:true,`);
    route.fulfill({ response, body: body + "\nwindow.studio={sites:DIVE_SITES,d:diveScene,r:renderer,T:THREE};" });
  });
  await page.goto(`http://127.0.0.1:${server.address().port}/biota/`, { waitUntil: "domcontentloaded" });
  await page.waitForFunction("window.studio");
  await page.evaluate(() => {
    let s = 11;
    studio.seed = (n = 11) => { s = n; };
    Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647;
    studio.r.setPixelRatio(1);
  });
  return { page, close: async () => { await browser.close(); server.close(); } };
};
