// Regenerate the README gallery:  npm i -D playwright && npx playwright install chromium && node scripts/screenshots.mjs
// Serves the repo itself, opens each page, settles every entrance animation, and writes docs/gallery/*.png.
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(path.join(process.cwd(), "noop.js"));   // resolve playwright from where you run it
const { chromium } = require("playwright");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "docs", "gallery");

const SHOTS = [
  // [file name, page, mode, width, height, scroll-to selector]
  ["landing-dark", "examples/landing/index.html", "dark", 1440, 900],
  ["landing-desk", "examples/landing/index.html", "dark", 1440, 900, "#desk"],
  ["dunhuang-dark", "examples/dunhuang/index.html", "dark", 1440, 900],
  ["dunhuang", "examples/dunhuang/index.html", "light", 1440, 900],
  ["gift-shop-dark", "examples/gift-shop/index.html", "dark", 1440, 900],
  ["gift-shop", "examples/gift-shop/index.html", "light", 1440, 900],
  ["festival", "assets/templates/festival.html", "light", 1440, 900],
  ["festival-dark", "assets/templates/festival.html", "dark", 1440, 900],
  ["writer", "examples/writer/index.html", "light", 1440, 900],
  ["writer-dark", "examples/writer/index.html", "dark", 1440, 900],
  ["journal", "examples/journal/index.html", "light", 1440, 900],
  ["pricing", "examples/pricing/index.html", "light", 1440, 900],
  ["teahouse-dark", "assets/templates/shop.html", "dark", 1440, 900],
  ["exhibit", "assets/templates/exhibit.html", "light", 1440, 900],
  ["product", "assets/templates/product.html", "light", 1440, 900],
  ["dashboard", "assets/templates/dashboard.html", "light", 1440, 900],
  ["resume", "assets/templates/resume.html", "light", 1440, 900],
  ["chat-dark", "examples/chat/index.html", "dark", 1440, 900],
  ["mobile-landing", "examples/landing/index.html", "dark", 390, 844],
  ["mobile-dunhuang", "examples/dunhuang/index.html", "dark", 390, 844],
  ["mobile-festival", "assets/templates/festival.html", "light", 390, 844],
];

const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png" };
const server = createServer(async (req, res) => {
  try {
    const p = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
    res.writeHead(200, { "content-type": types[path.extname(p)] || "application/octet-stream" });
    res.end(await readFile(p));
  } catch { res.writeHead(404); res.end(); }
}).listen(0);
const base = `http://127.0.0.1:${server.address().port}/`;

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
for (const [name, page, mode, w, h, scrollTo] of SHOTS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w < 600 ? 2 : 1 });
  await ctx.addInitScript((m) => localStorage.setItem("c-mode", m), mode);
  const tab = await ctx.newPage();
  await tab.goto(base + page, { waitUntil: "networkidle" });
  await tab.evaluate(() => document.fonts.ready);
  await tab.waitForTimeout(600);
  await tab.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation-duration:0s!important;animation-delay:0s!important;caret-color:transparent!important} ::-webkit-scrollbar{display:none}" });
  await tab.evaluate(() => document.querySelectorAll(".c-reveal,.c-rule,[data-words],.gf-poem,.gf-ink-in,.gf-stamp,.gf-handscroll,.gf-brush-rule,.gf-ink-spread,.gf-swing,.gf-ribbon,[data-reveal]").forEach((e) => e.classList.add("is-in")));
  if (scrollTo) await tab.evaluate((sel) => window.scrollTo(0, document.querySelector(sel).getBoundingClientRect().top + window.scrollY - 100), scrollTo);
  await tab.waitForTimeout(300);
  await tab.screenshot({ path: path.join(out, name + ".png") });
  await ctx.close();
  console.log("shot", name);
}
await browser.close();
server.close();
