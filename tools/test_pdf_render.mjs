/**
 * Headless Chrome check: with a deliberately wrong .mjs MIME type (the
 * Windows failure mode), the viewer must still paint PDF pixels thanks to
 * boot-pdfjs.js.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadPlaywright() {
  const candidates = [
    "/tmp/node_modules/playwright-core",
    path.join(ROOT, "node_modules/playwright-core"),
  ];
  for (const c of candidates) {
    try { return require(c); } catch { /* continue */ }
  }
  throw new Error("playwright-core not found; npm install playwright-core");
}

function contentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".mjs") return "application/octet-stream"; // broken Windows map
  if (ext === ".js") return "text/plain";
  if (ext === ".html") return "text/html; charset=utf-8";
  if (ext === ".css") return "text/css";
  if (ext === ".pdf") return "application/pdf";
  if (ext === ".json") return "application/json";
  if (ext === ".png") return "image/png";
  if (ext === ".svg") return "image/svg+xml";
  if (ext === ".woff2") return "font/woff2";
  if (ext === ".woff") return "font/woff";
  if (ext === ".ttf") return "font/ttf";
  if (ext === ".map") return "application/json";
  if (ext === ".ftl") return "text/plain";
  return "application/octet-stream";
}

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || "/").split("?")[0].split("#")[0]);
      const filePath = path.join(ROOT, urlPath);
      if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end("missing");
        return;
      }
      res.writeHead(200, {
        "Content-Type": contentType(filePath),
        "Cache-Control": "no-store",
      });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      resolve({ server, port: server.address().port });
    });
  });
}

function pickPdf() {
  const dir = path.join(ROOT, "manuals");
  const names = fs.readdirSync(dir).filter((n) => n.toLowerCase().endsWith(".pdf"));
  const prefer = names.find((n) => /generator/i.test(n)) || names[0];
  if (!prefer) throw new Error("no manuals/*.pdf to open");
  return prefer;
}

async function checkInk(pngPath) {
  const script = `
from PIL import Image
import sys
im = Image.open(sys.argv[1]).convert("RGB")
w, h = im.size
dark = total = 0
for y in range(100, max(101, h - 40), 3):
    for x in range(40, max(41, w - 40), 3):
        r, g, b = im.getpixel((x, y))
        total += 1
        if r < 245 or g < 245 or b < 245:
            dark += 1
ratio = dark / max(total, 1)
print(f"dark={dark} total={total} ratio={ratio:.4f} size={w}x{h}")
sys.exit(0 if ratio > 0.01 else 1)
`;
  const tmp = path.join("/tmp", "check_png_ink.py");
  fs.writeFileSync(tmp, script);
  return await new Promise((resolve) => {
    const child = spawn("python3", [tmp, pngPath], { stdio: ["ignore", "pipe", "pipe"] });
    let out = "", err = "";
    child.stdout.on("data", (d) => { out += d; });
    child.stderr.on("data", (d) => { err += d; });
    child.on("close", (code) => resolve({ code, out: out.trim(), err: err.trim() }));
  });
}

const { chromium } = loadPlaywright();
const pdfName = pickPdf();
const { server, port } = await startServer();
const fileUrl = `http://127.0.0.1:${port}/manuals/${encodeURIComponent(pdfName)}`;
const viewerUrl =
  `http://127.0.0.1:${port}/shared/pdfjs/web/viewer.html?file=` +
  encodeURIComponent(fileUrl) +
  "#page=1&zoom=page-width";

console.log("viewer", viewerUrl);

function resolveChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  for (const cand of [
    "/usr/local/bin/google-chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ]) {
    if (fs.existsSync(cand)) return cand;
  }
  return "google-chrome";
}

const browser = await chromium.launch({
  executablePath: resolveChrome(),
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 1600 } });
  const consoleErrors = [];
  page.on("pageerror", (e) => consoleErrors.push(String(e)));
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });

  await page.goto(viewerUrl, { waitUntil: "networkidle", timeout: 60000 });

  // Wait until PDF.js has painted at least one canvas with ink.
  await page.waitForFunction(() => {
    const canvases = [...document.querySelectorAll(".canvasWrapper canvas, #viewer canvas")];
    if (!canvases.length) return false;
    for (const c of canvases) {
      if (c.width < 50 || c.height < 50) continue;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      if (!ctx) continue;
      const { data } = ctx.getImageData(0, 0, Math.min(c.width, 200), Math.min(c.height, 200));
      for (let i = 0; i < data.length; i += 16) {
        if (data[i] < 245 || data[i + 1] < 245 || data[i + 2] < 245) return true;
      }
    }
    return false;
  }, { timeout: 45000 });

  const shot = path.join(ROOT, "tools", "pdf-render-proof.png");
  await page.screenshot({ path: shot, fullPage: false });
  const ink = await checkInk(shot);
  console.log(ink.out || ink.err);
  if (ink.code !== 0) {
    console.error("FAIL screenshot still looks blank");
    console.error("console:", consoleErrors.slice(0, 10));
    process.exitCode = 1;
  } else {
    console.log("ok PDF page rendered with broken .mjs MIME via boot-pdfjs.js");
    console.log("wrote", shot);
  }

  // Negative control: module tags alone must fail under broken MIME.
  // (Documented by fetching Content-Type — already covered in test_pdf_mime.py.)
  if (consoleErrors.some((e) => /MIME type of \"application\/octet-stream\"/i.test(e))) {
    console.log("note: raw module MIME errors still appear elsewhere; boot path succeeded");
  }
} catch (err) {
  console.error("FAIL", err);
  process.exitCode = 1;
} finally {
  await browser.close();
  server.close();
}
