// Record motion clips used as video textures by the film (frame-exact, via ../lib.mjs).
//   node scripts/promo/film/clips.mjs [names…]   → scripts/promo/out/shots/clip-<name>.mp4
import { chromium, serve, shot } from "../lib.mjs";

const ATOMS = ["poem", "mount", "pattern", "window", "couplet", "lantern", "zaojing", "ribbon", "book", "spread", "seal", "scroll", "brush"];
const CLIPS = Object.fromEntries(ATOMS.map((a) => [a, { url: `scripts/promo/film/atoms.html#${a}`, seconds: 3.4 }]));
// app screens (no captions), recorded at a larger zoom so the UI reads in the film
CLIPS.chat = {
  url: "examples/chat/index.html", mode: "light", seconds: 9, w: 1200, h: 675,
  setup: (p) => p.evaluate(() => [...document.querySelectorAll("button")].find((b) => b.textContent.includes("新建会话"))?.click()),
  frame: (() => {
    const done = new Set();
    return async (page, t) => {
      const msg = "写一首初雪寄远的七绝，押平水韵";
      if (t >= 0.3 && t <= 1.8) {
        const n = Math.min(msg.length, Math.ceil(((t - 0.3) / 1.4) * msg.length));
        await page.evaluate((v) => { const a = document.querySelector("#composer textarea"); a.value = v; a.dispatchEvent(new Event("input", { bubbles: true })); }, msg.slice(0, n));
      }
      if (t >= 2.0 && !done.has(1)) { done.add(1); await page.evaluate(() => document.querySelector("#composer .c-send").click()); }
      if (t >= 4.6 && !done.has(2)) { done.add(2); await page.evaluate(() => document.querySelector('.c-tool[data-status="pending"] [data-verdict="once"]')?.click()); }
    };
  })(),
};
CLIPS.writer = { url: "examples/writer/index.html", mode: "light", seconds: 6, w: 1280, h: 720 };
CLIPS.dashboard = { url: "assets/templates/dashboard.html", mode: "dark", seconds: 6, w: 1280, h: 720 };

const want = process.argv.slice(2);
const { server, base } = serve();
const browser = await chromium.launch();
for (const [name, o] of Object.entries(CLIPS)) {
  if (want.length && !want.includes(name)) continue;
  await shot(browser, base, { name: "clip-" + name, fps: 60, ...o });
}
await browser.close();
server.close();
