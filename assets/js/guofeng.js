/*
 * guofeng.js — small runtime for the guofeng layer. No dependencies, ~4 KB.
 *
 *   <script src="guofeng.js" defer></script>   // auto-inits on DOMContentLoaded
 *
 * - Scroll reveals: adds .is-in to .c-reveal, .c-rule, [data-words], .gf-poem, .gf-ink-in,
 *   .gf-stamp, .gf-handscroll, .gf-brush-rule.gf-draw, .gf-ink-spread, [data-reveal] (custom motion hook) when they enter view.
 * - Splits [data-words] headings into words ("|" marks CJK word breaks) and .gf-poem into characters.
 * - Draws ink-wash mountains into [data-gf-mountains] (deterministic by data-seed).
 * - Generates a fibrous xuan-paper or silk texture when the theme asks for it
 *   (CSS custom property --gf-texture-kind: xuan | silk | mural | none).
 */
(function () {
  "use strict";
  const SVGNS = "http://www.w3.org/2000/svg";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function rng(seed) {
    let s = seed >>> 0 || 1;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  }

  /* ---------- text splitting ---------- */
  function splitWords(el) {
    if (el.dataset.split) return;
    el.dataset.split = "1";
    const text = el.textContent.trim();
    const parts = text.includes("|") ? text.split("|") : text.split(/(\s+)/).filter((p) => p.trim());
    el.textContent = "";
    parts.forEach((p, i) => {
      const s = document.createElement("span");
      s.className = "w";
      s.style.setProperty("--i", i);
      s.textContent = p + (text.includes("|") ? "" : " ");
      el.appendChild(s);
    });
    el.setAttribute("aria-label", parts.join(text.includes("|") ? "" : " "));
  }

  function splitPoem(el) {
    if (el.dataset.split) return;
    el.dataset.split = "1";
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          for (const ch of n.textContent) {
            if (!ch.trim()) { frag.append(ch); continue; }
            const s = document.createElement("span");
            s.className = /[，。、！？；：,.!?]/.test(ch) ? "ch pu" : "ch";
            s.style.setProperty("--i", i++);
            s.textContent = ch;
            frag.append(s);
          }
          n.replaceWith(frag);
        } else if (n.nodeType === 1) {
          walk(n);
          if (n.tagName === "P") i += 2; // a breath between lines
        }
      });
    };
    walk(el);
  }

  /* ---------- 3-character seals: wrap each char so CSS can lay out 1 tall + 2 stacked ---------- */
  function seal3(el) {
    if (el.children.length) return;
    const chars = [...el.textContent.trim()];
    el.setAttribute("aria-label", chars.join(""));
    el.textContent = "";
    chars.slice(0, 3).forEach((ch) => { const i = document.createElement("i"); i.textContent = ch; i.setAttribute("aria-hidden", "true"); el.append(i); });
  }

  /* ---------- mountains ---------- */
  function ensureDefs() {
    if (document.getElementById("gf-defs")) return;
    const svg = document.createElementNS(SVGNS, "svg");
    svg.id = "gf-defs";
    svg.setAttribute("width", "0");
    svg.setAttribute("height", "0");
    svg.setAttribute("aria-hidden", "true");
    svg.style.position = "absolute";
    svg.innerHTML =
      '<filter id="gf-wash" x="-20%" y="-30%" width="140%" height="160%">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="4" seed="11" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="34" result="d"/>' +
      '<feGaussianBlur in="d" stdDeviation="7"/></filter>' +
      '<filter id="gf-rough"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="3" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="6"/></filter>';
    document.body.prepend(svg);
  }

  function mountains(el) {
    if (el.dataset.drawn) return;
    el.dataset.drawn = "1";
    ensureDefs();
    const W = 1600, H = 400;
    const r = rng((+el.dataset.seed || 1) * 31 + 5);
    const svg = document.createElementNS(SVGNS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("preserveAspectRatio", "none");
    const layers = [
      { base: H * 0.55, amp: 170, fill: "var(--gf-mountain-1)", op: 0.26 },
      { base: H * 0.8, amp: 120, fill: "var(--gf-mountain-2)", op: 0.32 },
    ];
    for (const L of layers) {
      const ph = [r() * 6, r() * 6, r() * 6];
      let d = `M -60 ${H + 40} L -60 ${L.base}`;
      for (let x = -60; x <= W + 60; x += 20) {
        const h = Math.sin(x / 230 + ph[0]) * 0.55 + Math.sin(x / 101 + ph[1]) * 0.3 + Math.sin(x / 41 + ph[2]) * 0.12;
        d += ` L ${x} ${(L.base - Math.max(0, h + 0.35) * L.amp).toFixed(1)}`;
      }
      d += ` L ${W + 60} ${H + 40} Z`;
      const p = document.createElementNS(SVGNS, "path");
      p.setAttribute("d", d);
      p.setAttribute("filter", "url(#gf-wash)");
      p.setAttribute("style", `fill:${L.fill};opacity:${L.op}`);
      svg.appendChild(p);
    }
    el.appendChild(svg);
  }

  /* ---------- paper & silk textures ---------- */
  const cache = {};
  function texture(kind) {
    if (cache[kind]) return cache[kind];
    const S = 512, c = document.createElement("canvas");
    c.width = c.height = S;
    const g = c.getContext("2d");
    const r = rng(kind === "xuan" ? 77 : kind === "mural" ? 53 : 19);
    const wrap = (fn) => { for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { g.save(); g.translate(ox, oy); fn(); g.restore(); } };
    if (kind === "xuan") {
      for (let i = 0; i < 650; i++) {              // fibres
        const x = r() * S, y = r() * S, l = 8 + r() * 40, a = r() * Math.PI * 2, bend = (r() - 0.5) * 12;
        const col = `rgba(110,85,60,${0.04 + r() * 0.07})`, w = 0.4 + r() * 0.7;
        wrap(() => {
          g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x, y);
          g.quadraticCurveTo(x + Math.cos(a) * l / 2 + bend, y + Math.sin(a) * l / 2 - bend, x + Math.cos(a) * l, y + Math.sin(a) * l);
          g.stroke();
        });
      }
    } else if (kind === "silk") {
      for (let y = 0; y < S; y += 2) { g.fillStyle = `rgba(120,95,60,${0.012 + r() * 0.03})`; g.fillRect(0, y, S, 1); }
      for (let x = 0; x < S; x += 2) { g.fillStyle = `rgba(120,95,60,${0.008 + r() * 0.022})`; g.fillRect(x, 0, 1, S); }
      for (let i = 0; i < 18; i++) {               // faint slubs in the weave
        const y = r() * S, w = 40 + r() * 200, x = r() * S;
        g.fillStyle = `rgba(120,95,60,${0.03 + r() * 0.03})`; g.fillRect(x, y, w, 1);
      }
    } else if (kind === "mural") {
      for (let i = 0; i < 2600; i++) {             // plaster speckle: pigment grains, dark and light
        const x = r() * S, y = r() * S, s = 0.6 + r() * 1.6, dark = r() < 0.6;
        g.fillStyle = dark ? `rgba(100,62,38,${0.05 + r() * 0.1})` : `rgba(255,248,232,${0.08 + r() * 0.14})`;
        wrap(() => { g.beginPath(); g.arc(x, y, s, 0, Math.PI * 2); g.fill(); });
      }
      for (let i = 0; i < 26; i++) {               // hairline cracks in the ground layer
        let x = r() * S, y = r() * S, a = r() * Math.PI * 2;
        const pts = [[x, y]], n = 4 + Math.floor(r() * 6);
        for (let k = 0; k < n; k++) { a += (r() - 0.5) * 1.1; x += Math.cos(a) * (6 + r() * 16); y += Math.sin(a) * (6 + r() * 16); pts.push([x, y]); }
        const col = `rgba(90,55,35,${0.06 + r() * 0.08})`;
        wrap(() => { g.strokeStyle = col; g.lineWidth = 0.6 + r() * 0.5; g.beginPath(); pts.forEach(([px, py], k) => (k ? g.lineTo(px, py) : g.moveTo(px, py))); g.stroke(); });
      }
    }
    const img = g.getImageData(0, 0, S, S), d = img.data;   // grain
    for (let i = 0; i < d.length; i += 4) {
      const n = r();
      if (n < 0.5) { d[i] = 90; d[i + 1] = 70; d[i + 2] = 50; d[i + 3] = Math.max(d[i + 3], n * 34); }
    }
    g.putImageData(img, 0, 0);
    return (cache[kind] = `url(${c.toDataURL("image/png")})`);
  }

  // Soaked mottling lives in its own large, non-repeating layer (stretched over the viewport),
  // so the 512px fibre tile never shows a visible grid of blotches.
  function mottle() {
    if (cache.mottle) return cache.mottle;
    const W = 640, H = 400, c = document.createElement("canvas");
    c.width = W; c.height = H;
    const g = c.getContext("2d"), r = rng(41);
    for (let i = 0; i < 22; i++) {
      const x = r() * W, y = r() * H, rr = 30 + r() * 110, a = 0.04 + r() * 0.05;
      const gr = g.createRadialGradient(x, y, 0, x, y, rr);
      gr.addColorStop(0, `rgba(150,118,80,${a})`);
      gr.addColorStop(1, "rgba(150,118,80,0)");
      g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
    }
    return (cache.mottle = `url(${c.toDataURL("image/png")})`);
  }

  function applyTexture() {
    const root = document.documentElement;
    const kind = getComputedStyle(root).getPropertyValue("--gf-texture-kind").trim().replace(/["']/g, "");
    if (kind === "xuan" || kind === "silk" || kind === "mural") root.style.setProperty("--gf-texture-image", texture(kind));
    else root.style.removeProperty("--gf-texture-image");
    if (kind === "xuan" || kind === "mural") root.style.setProperty("--gf-mottle-image", mottle());
    else root.style.removeProperty("--gf-mottle-image");
  }

  /* ---------- reveals ---------- */
  const REVEAL = ".c-reveal, .c-rule, [data-words], .gf-poem, .gf-ink-in, .gf-stamp, .gf-handscroll, .gf-brush-rule.gf-draw, .gf-ink-spread, .gf-swing, .gf-ribbon, [data-reveal]";
  let io;
  function observe(root) {
    root.querySelectorAll("[data-words]").forEach(splitWords);
    root.querySelectorAll(".gf-poem").forEach(splitPoem);
    root.querySelectorAll('.gf-seal[data-n="3"]').forEach(seal3);
    root.querySelectorAll("[data-gf-mountains]").forEach(mountains);
    root.querySelectorAll(".gf-handscroll").forEach((el) => el.style.setProperty("--half", el.offsetWidth / 2 - 22 + "px"));
    const els = root.querySelectorAll(REVEAL);
    if (reduce || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
    io = io || new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
    els.forEach((e) => { if (!e.classList.contains("is-in")) io.observe(e); });
  }

  /** Re-play reveals inside root (e.g. after switching theme in a demo). */
  function replay(root = document) {
    root.querySelectorAll(REVEAL).forEach((e) => e.classList.remove("is-in"));
    void document.body.offsetWidth;
    observe(root);
  }

  /* ---------- site behaviours ---------- */
  // Nav: .c-nav-toggle opens the mobile menu; [data-scrolled] adds a hairline once the page scrolls.
  // Mode: [data-c-mode-toggle] flips data-mode and remembers it (localStorage "c-mode").
  // Forms: Enter never submits while an IME is composing (Chinese input confirms words with Enter).
  // Print: forces light mode and shows every reveal, then restores.
  let siteWired = false;
  function site() {
    if (siteWired) return; siteWired = true;
    const root = document.documentElement;
    const nav = document.querySelector(".c-nav");
    if (nav) {
      const onScroll = () => nav.toggleAttribute("data-scrolled", scrollY > 8);
      addEventListener("scroll", onScroll, { passive: true }); onScroll();
    }
    document.addEventListener("click", (e) => {
      const t = e.target;
      const tog = t.closest(".c-nav-toggle");
      if (tog) {
        const n = tog.closest(".c-nav"), open = !n.hasAttribute("data-open");
        n.toggleAttribute("data-open", open); tog.setAttribute("aria-expanded", String(open));
        return;
      }
      if (t.closest(".c-nav-links a")) { const n = t.closest(".c-nav"); n.removeAttribute("data-open"); n.querySelector(".c-nav-toggle")?.setAttribute("aria-expanded", "false"); }
      if (t.closest("[data-c-mode-toggle]")) {
        const next = root.getAttribute("data-mode") === "dark" ? "light" : "dark";
        root.setAttribute("data-mode", next);
        try { localStorage.setItem("c-mode", next); } catch (_) {}
      }
    });
    matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", (e) => {
      let saved = null; try { saved = localStorage.getItem("c-mode"); } catch (_) {}
      if (!saved && !root.hasAttribute("data-mode-lock")) root.setAttribute("data-mode", e.matches ? "dark" : "light");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.isComposing || e.keyCode === 229) && e.target.form) e.preventDefault();
    }, true);
    let before = null;
    addEventListener("beforeprint", () => {
      before = root.getAttribute("data-mode");
      root.setAttribute("data-mode", "light");
      document.querySelectorAll(REVEAL).forEach((el) => el.classList.add("is-in"));
    });
    addEventListener("afterprint", () => { if (before) root.setAttribute("data-mode", before); });
  }

  function init() {
    site();
    applyTexture();
    observe(document);
    new MutationObserver(applyTexture).observe(document.documentElement, { attributes: true, attributeFilter: ["data-gf-theme", "data-gf-level", "data-mode"] });
  }

  document.documentElement.classList.add("js");   // reveal start states only apply with JS running
  window.Guofeng = { init, observe, replay, applyTexture };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
