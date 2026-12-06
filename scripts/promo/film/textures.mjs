// Capture high-res page stills (2× of 1440×900) used as textures by the film:
//   node scripts/promo/film/textures.mjs [names…]   → scripts/promo/film/tex/<name>.(jpg|png) + boxes.json
import { chromium, serve, root } from "../lib.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const out = path.join(root, "scripts", "promo", "film", "tex");
const HIDE_GF = ".gf-poem,.gf-seal,.gf-mountains,.gf-pattern,.gf-border,.gf-brush-rule,.gf-window,.gf-vertical,.gf-colophon{visibility:hidden!important} body,html{background-image:none!important} body::before,body::after{display:none!important}";
const ATOMS_ONLY = "*{visibility:hidden!important} .gf-poem,.gf-poem *,.gf-seal,.gf-seal *,.gf-mountains,.gf-mountains *{visibility:visible!important} html,body,section,header,main,.c-band{background:transparent!important;background-image:none!important;box-shadow:none!important} body::before,body::after,html::before,html::after{display:none!important}";
const shop = "assets/templates/shop.html";
const HERO_PIECES = { nav: ".c-nav", title: ".hero h1", lead: ".hero .c-lead", cta: ".hero .c-row", poem: ".hero .gf-poem", seal: ".hero-verse .gf-seal", mountains: ".hero .gf-mountains" };

const TEX = [
  // ② fusion + layers
  { name: "shop-claude", url: shop, theme: null, level: "tihua", css: HIDE_GF },
  { name: "shop-ink", url: shop, theme: "ink", level: "changjuan" },
  { name: "shop-atoms", url: shop, theme: "ink", level: "changjuan", css: ATOMS_ONLY, png: true, transparent: true },
  // ① assembly: full page, hero with pieces hidden, piece boxes
  { name: "shop-full", url: shop, theme: "ink", level: "tihua", full: true, boxes: HERO_PIECES },
  { name: "shop-base", url: shop, theme: "ink", level: "tihua", hide: Object.values(HERO_PIECES) },
  // ③ six styles
  { name: "journal", url: "examples/journal/index.html", theme: "song", level: "tihua" },
  { name: "exhibit", url: "assets/templates/exhibit.html", theme: "qinghua", level: "changjuan", boxes: { cta: ".hero .c-btn-primary", seal: ".hero .gf-seal", em: ".hero .gf-poem em" } },
  { name: "festival", url: "assets/templates/festival.html", theme: "festive", level: "changjuan" },
  { name: "gift", url: "examples/gift-shop/index.html", theme: "imperial", level: "tihua", mode: "dark" },
  { name: "dunhuang", url: "examples/dunhuang/index.html", theme: "dunhuang", level: "changjuan", mode: "dark" },
  // ③ levels + dark
  { name: "shop-dianmo", url: shop, theme: "ink", level: "dianmo" },
  { name: "shop-tihua", url: shop, theme: "ink", level: "tihua" },
  { name: "shop-dark", url: shop, theme: "ink", level: "changjuan", mode: "dark" },
  // ⑧ one attribute
  { name: "shop-qinghua", url: shop, theme: "qinghua", level: "tihua" },
  { name: "shop-festive", url: shop, theme: "festive", level: "tihua" },
  { name: "shop-dunhuang", url: shop, theme: "dunhuang", level: "tihua" },
];

const want = process.argv.slice(2);
const boxesFile = path.join(out, "boxes.json");
let boxes = {};
try { boxes = JSON.parse(await readFile(boxesFile, "utf8")); } catch {}
const { server, base } = serve();
const browser = await chromium.launch();
for (const o of TEX) {
  if (want.length && !want.includes(o.name)) continue;
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await ctx.addInitScript((m) => localStorage.setItem("c-mode", m), o.mode || "light");
  const p = await ctx.newPage();
  await p.goto(base + o.url, { waitUntil: "networkidle" });
  await p.evaluate(() => {
    const ref = document.querySelector('link[href*="themes/"]');
    for (const t of ["ink", "song", "qinghua", "festive", "imperial", "dunhuang"]) {
      const href = ref.href.replace(/themes\/[a-z]+\.css/, `themes/${t}.css`);
      if (![...document.querySelectorAll("link")].some((l) => l.href === href)) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; ref.after(l); }
    }
  });
  await p.waitForLoadState("networkidle");
  await p.evaluate(([t, l, m]) => {
    const r = document.documentElement;
    t ? r.setAttribute("data-gf-theme", t) : r.removeAttribute("data-gf-theme");
    r.setAttribute("data-gf-level", l); r.setAttribute("data-mode", m);
  }, [o.theme, o.level, o.mode || "light"]);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(600);
  await p.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation-duration:0s!important;animation-delay:0s!important} ::-webkit-scrollbar{display:none}" });
  await p.evaluate(() => document.querySelectorAll(".c-reveal,.c-rule,[data-words],.gf-poem,.gf-ink-in,.gf-stamp,.gf-handscroll,.gf-brush-rule,.gf-ink-spread,.gf-swing,.gf-ribbon,[data-reveal]").forEach((e) => e.classList.add("is-in")));
  if (o.css) await p.addStyleTag({ content: o.css });
  if (o.hide) await p.addStyleTag({ content: o.hide.join(",") + "{visibility:hidden!important}" });
  await p.waitForTimeout(400);
  if (o.boxes) {
    boxes[o.name] = await p.evaluate((sel) => Object.fromEntries(Object.entries(sel).map(([k, s]) => {
      const r = document.querySelector(s)?.getBoundingClientRect();
      return [k, r ? { x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height } : null];
    })), o.boxes);
  }
  const file = path.join(out, o.name + (o.png ? ".png" : ".jpg"));
  await p.screenshot({ path: file, fullPage: !!o.full, omitBackground: !!o.transparent, ...(o.png ? {} : { type: "jpeg", quality: 92 }) });
  if (o.full) boxes[o.name + "_height"] = await p.evaluate(() => document.documentElement.scrollHeight);
  await ctx.close();
  console.log("tex", o.name);
}
await writeFile(boxesFile, JSON.stringify(boxes, null, 1));
await browser.close();
server.close();
