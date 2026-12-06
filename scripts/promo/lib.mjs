// Frame-exact page recorder for the promo video.
// Freezes the page clock (Playwright clock for JS timers; every CSS animation/transition is paused
// and stepped by hand), then advances 1/fps per frame and screenshots each one. Output is perfectly
// smooth regardless of machine speed.
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { readFile, mkdir, rm, readdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(path.join(process.cwd(), "noop.js"));
export const { chromium } = require("playwright");
export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
export const work = path.join(root, "scripts", "promo", "out");

const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2" };
export function serve() {
  const server = createServer(async (req, res) => {
    try {
      const p = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
      res.writeHead(200, { "content-type": types[path.extname(p)] || "application/octet-stream" });
      res.end(await readFile(p));
    } catch { res.writeHead(404); res.end(); }
  }).listen(0);
  return { server, base: `http://127.0.0.1:${server.address().port}/` };
}

export const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const THEMES = ["ink", "song", "qinghua", "festive", "imperial", "dunhuang"];

/**
 * Record one shot.
 * opts: { name, url, mode, seconds, fps=30, w=1440, h=810, scale=4/3, allThemes, setup(page), frame(page, t) }
 *  frame(page, t) runs before each frame at time t (seconds) — scroll, set attributes, click…
 */
export async function shot(browser, base, o) {
  const fps = o.fps ?? 30, w = o.w ?? 1440, h = o.h ?? 810, scale = o.scale ?? 1920 / w;
  const dir = path.join(work, "frames", o.name);
  await mkdir(dir, { recursive: true });
  for (const f of await readdir(dir)) await rm(path.join(dir, f), { force: true });
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  if (o.mode) await ctx.addInitScript((m) => localStorage.setItem("c-mode", m), o.mode);
  await ctx.addInitScript(() => {
    // Pause every animation the moment it exists (real rAF + mutation hook), so nothing plays in
    // real time while the page loads; __vt then steps each one from the frame it was first seen.
    const realRAF = window.requestAnimationFrame.bind(window);
    const pauseNew = () => { for (const a of document.getAnimations()) if (a.__t0 === undefined && !a.__p && (!a.timeline || a.timeline === document.timeline)) { a.__p = 1; a.pause(); a.currentTime = 0; } };
    const loop = () => { pauseNew(); realRAF(loop); };
    realRAF(loop);
    new MutationObserver(pauseNew).observe(document, { subtree: true, attributes: true, childList: true });
    window.__vt = (V) => {
      for (const a of document.getAnimations()) {
        if (a.timeline && a.timeline !== document.timeline) continue;   // scroll-driven: follows scroll
        if (a.__t0 === undefined) { a.__t0 = V; a.pause(); }
        a.currentTime = V - a.__t0;
      }
    };
  });
  await ctx.clock.install({ time: new Date("2026-02-01T10:00:00") });
  const page = await ctx.newPage();
  await page.clock.pauseAt(new Date("2026-02-01T10:10:00"));   // JS time moves only with runFor()
  await page.goto(base + o.url, { waitUntil: "load" });
  await page.addStyleTag({ content: "html{scroll-behavior:auto!important} ::-webkit-scrollbar{display:none} *{caret-color:transparent}" });
  if (o.allThemes) {
    await page.evaluate((list) => {
      const have = [...document.querySelectorAll('link[href*="themes/"]')].map((l) => l.href);
      const ref = document.querySelector('link[href*="themes/"]');
      for (const t of list) {
        const href = ref.href.replace(/themes\/[a-z]+\.css/, `themes/${t}.css`);
        if (!have.includes(href)) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; ref.after(l); }
      }
    }, THEMES);
  }
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState("networkidle").catch(() => {});
  if (o.setup) await o.setup(page);
  const n = Math.round(o.seconds * fps);
  for (let f = 0; f < n; f++) {
    const t = f / fps;
    if (o.frame) await o.frame(page, t);
    await page.clock.runFor(1000 / fps);
    await page.evaluate((v) => window.__vt(v), t * 1000);
    await page.screenshot({ path: path.join(dir, String(f).padStart(5, "0") + ".jpg"), type: "jpeg", quality: 94 });
  }
  await ctx.close();
  const mp4 = path.join(work, "shots", o.name + ".mp4");
  await mkdir(path.dirname(mp4), { recursive: true });
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(fps), "-i", path.join(dir, "%05d.jpg"),
    "-c:v", "libx264", "-preset", "slow", "-crf", "14", "-pix_fmt", "yuv420p", mp4]);
  console.log("shot", o.name, n, "frames");
  return mp4;
}

// smooth scroll helper: between t0 and t1 move window from y0 to y1 (numbers or selectors)
export function scroller(segments) {
  return async (page, t) => {
    for (const s of segments) {
      if (t >= s.t0 && t <= s.t1 + 0.04) {
        const k = ease((t - s.t0) / (s.t1 - s.t0));
        await page.evaluate(([a, b, k]) => {
          const y = (v) => (typeof v === "number" ? v : document.querySelector(v).getBoundingClientRect().top + scrollY - 80);
          window.scrollTo(0, y(a) + (y(b) - y(a)) * k);
        }, [s.y0, s.y1, k]);
      }
    }
  };
}
