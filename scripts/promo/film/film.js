// guofeng-ui promo film — timeline, transitions and scenes. window.render(t) → Promise (resolves when the frame is ready).
// Music: guqin-melody.mp3 starting at its 5.0 s mark; cut points below sit on its note onsets (film time = music time − 5).
"use strict";
const $ = (id) => document.getElementById(id);
const clamp = (x) => Math.max(0, Math.min(1, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const E = {
  out3: (x) => 1 - Math.pow(1 - x, 3),
  outExpo: (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x)),
  inOut: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  in2: (x) => x * x,
  outBack: (x) => { const c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); },
};
const W = 1920, H = 1080;
const pending = [];

// ---------------------------------------------------------------- text: ink-in per character
function split(el) {
  if (el.dataset.split) return [...el.querySelectorAll(".c")];
  const walk = (n) => {
    for (const c of [...n.childNodes]) {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        for (const ch of c.textContent) { const s = document.createElement("span"); s.className = "c"; s.textContent = ch; f.append(s); }
        c.replaceWith(f);
      } else if (c.nodeType === 1 && !c.classList.contains("c")) walk(c);
    }
  };
  walk(el); el.dataset.split = 1;
  return [...el.querySelectorAll(".c")];
}
// chars condense out of a blur one by one; whole line dissolves upward at `out`
function inkText(el, lt, t0, { dur = 0.8, stagger = 0.04, out = 1e9, outDur = 0.5, rise = 14 } = {}) {
  const cs = split(el);
  const ko = seg(lt, out, out + outDur);
  cs.forEach((c, i) => {
    const k = E.out3(seg(lt, t0 + i * stagger, t0 + i * stagger + dur));
    c.style.opacity = (k * (1 - ko)).toFixed(3);
    c.style.filter = `blur(${((1 - k) * 10 + ko * 8).toFixed(2)}px)`;
    c.style.transform = `translateY(${((1 - k) * rise - ko * 18).toFixed(1)}px)`;
  });
}
function fadeEl(el, lt, t0, dur = 0.6, out = 1e9, outDur = 0.5, rise = 12) {
  const k = E.out3(seg(lt, t0, t0 + dur)), ko = seg(lt, out, out + outDur);
  el.style.opacity = (k * (1 - ko)).toFixed(3);
  el.style.filter = `blur(${((1 - k) * 8 + ko * 6).toFixed(2)}px)`;
  el.style.transform = `translateY(${((1 - k) * rise - ko * 14).toFixed(1)}px)`;
}
function caption(prefix, lt, t0, out) {
  if ($(prefix + "hl")) inkText($(prefix + "hl"), lt, t0, { out });
  if ($(prefix + "sub")) fadeEl($(prefix + "sub"), lt, t0 + 0.6, 0.8, out);
  if ($(prefix + "en")) fadeEl($(prefix + "en"), lt, t0 + 0.9, 0.8, out);
}

// ---------------------------------------------------------------- organic shapes
function noiseR(th, seed, k) {
  return 0.55 * Math.sin(3 * th + seed) + 0.3 * Math.sin(7 * th + seed * 1.7 + k * 1.3) + 0.16 * Math.sin(13 * th + seed * 2.3 - k * 2)
       + 0.08 * Math.sin(29 * th + seed * 3.1 + k * 3) + 0.04 * Math.sin(61 * th + seed * 5.3);
}
function blobPts(cx, cy, R, seed = 1, rough = 0.13, k = 0, n = 220, sx = 1) {
  const p = [];
  for (let i = 0; i < n; i++) {
    const th = (i / n) * Math.PI * 2, r = R * (1 + rough * noiseR(th, seed, k));
    p.push([cx + Math.cos(th) * r * sx, cy + Math.sin(th) * r]);
  }
  return p;
}
const toPath = (p) => "M" + p.map(([x, y]) => x.toFixed(1) + " " + y.toFixed(1)).join("L") + "Z";
const clipPath = (p) => `path('${toPath(p)}')`;

// ---------------------------------------------------------------- fringe overlay (fx svg), rebuilt per frame
let fx = [];
const fxAdd = (s) => fx.push(s);
function fxFlush() { $("fxg").innerHTML = fx.join(""); fx = []; }
function inkFringe(p, R, k, color = "#14110e") {
  // wet ink edge: dark blurred stroke + soft halo; fades as the blot finishes
  const a = Math.sin(Math.PI * Math.min(1, k * 1.02));
  const d = toPath(p);
  fxAdd(`<path d="${d}" fill="none" stroke="${color}" stroke-width="${18 + R * 0.04}" opacity="${(0.55 * a).toFixed(3)}" filter="url(#fxb8)"/>`);
  fxAdd(`<path d="${d}" fill="none" stroke="${color}" stroke-width="${70 + R * 0.08}" opacity="${(0.22 * a).toFixed(3)}" filter="url(#fxb22)"/>`);
}

// ---------------------------------------------------------------- transitions (each sets the incoming scene's clip-path)
// 墨晕 ink bleed from a point
function tInk(el, k, cx, cy, seed = 2, maxR = 2300) {
  if (k <= 0) { el.style.clipPath = "path('M0 0Z')"; return; }
  if (k >= 1) { el.style.clipPath = "none"; return; }
  const e = E.inOut(k), R = 20 + e * maxR;
  const p = blobPts(cx, cy, R, seed, 0.16 - 0.06 * e, k * 2);
  el.style.clipPath = clipPath(p);
  inkFringe(p, R, k);
  // satellite drops ahead of the front
  for (let i = 0; i < 6; i++) {
    const th = seed * 1.3 + i * 1.047, rr = R * (1.08 + 0.06 * Math.sin(i * 2 + seed)), s = (8 + (i % 3) * 7) * (1 - e);
    if (s > 1) fxAdd(`<circle cx="${(cx + Math.cos(th) * rr).toFixed(1)}" cy="${(cy + Math.sin(th) * rr).toFixed(1)}" r="${s.toFixed(1)}" fill="#14110e" opacity=".7" filter="url(#fxb8)"/>`);
  }
}
// 笔扫 brush sweep: a ragged stroke sweeps across, then widens to fill
function brushBand(k, { x0 = -260, y0 = 900, x1 = 2180, y1 = 220, w = 520, ox = 0, oy = 0, sc = 1 } = {}) {
  const head = E.inOut(seg(k, 0, 0.62)), grow = E.inOut(seg(k, 0.5, 1));
  const N = 160, L = [], Rr = [];
  const cx1 = x0 + (x1 - x0) * 0.35, cy1 = y0 - 260, cx2 = x0 + (x1 - x0) * 0.7, cy2 = y1 + 260;
  const P = (s) => {
    const u = 1 - s;
    return [u * u * u * x0 + 3 * u * u * s * cx1 + 3 * u * s * s * cx2 + s * s * s * x1, u * u * u * y0 + 3 * u * u * s * cy1 + 3 * u * s * s * cy2 + s * s * s * y1];
  };
  for (let i = 0; i <= N; i++) {
    const s = (i / N) * head;
    const [x, y] = P(s), [x2, y2] = P(Math.min(1, s + 0.01));
    let nx = -(y2 - y), ny = x2 - x; const ln = Math.hypot(nx, ny) || 1; nx /= ln; ny /= ln;
    const taper = Math.min(1, (head - s) / 0.06 + 0.25) * Math.min(1, s / 0.04 + 0.4);
    const ww = (w * (0.8 + 0.2 * Math.sin(s * 9)) * taper + grow * 3200) / 2;
    const j1 = 1 + 0.05 * Math.sin(s * 23) + 0.03 * Math.sin(s * 61 + 1) + 0.012 * Math.sin(s * 173), j2 = 1 + 0.05 * Math.sin(s * 29 + 2) + 0.03 * Math.sin(s * 67) + 0.012 * Math.sin(s * 191);
    L.push([ox + (x + nx * ww * j1) * sc, oy + (y + ny * ww * j1) * sc]);
    Rr.unshift([ox + (x - nx * ww * j2) * sc, oy + (y - ny * ww * j2) * sc]);
  }
  return { pts: L.concat(Rr), P, head, grow };
}
function tBrush(el, k, opts = {}, fringe = true) {
  if (k <= 0) { el.style.clipPath = "path('M0 0Z')"; return; }
  if (k >= 1) { el.style.clipPath = "none"; return; }
  const b = brushBand(k, opts);
  el.style.clipPath = clipPath(b.pts);
  if (!fringe) return;
  // 飞白 dry-brush streaks along the stroke edges
  const a = (1 - b.grow) * 0.9;
  if (a > 0.02) {
    const d = toPath(b.pts);
    fxAdd(`<path d="${d}" fill="none" stroke="#14110e" stroke-width="16" opacity="${(0.6 * a).toFixed(3)}" filter="url(#fxdry)"/>`);
    fxAdd(`<path d="${d}" fill="none" stroke="#14110e" stroke-width="60" opacity="${(0.18 * a).toFixed(3)}" filter="url(#fxb22)"/>`);
  }
}
// 窗棂门 lattice doors close, a seal stamps on the seam, doors open
function tDoors(t, a) {
  const L = $("doorL"), R = $("doorR"), S = $("doorSeal");
  const close = E.inOut(seg(t, a, a + 0.6)), open = E.inOut(seg(t, a + 0.9, a + 1.5));
  const on = t >= a && t <= a + 1.5;
  L.style.display = R.style.display = on ? "block" : "none";
  const x = (1 - close + open) * 960;
  L.style.transform = `translateX(${-x}px)`; R.style.transform = `translateX(${x}px)`;
  const ks = seg(t, a + 0.6, a + 0.78);
  S.style.display = on && t >= a + 0.6 && t < a + 0.95 ? "grid" : "none";
  S.style.transform = `scale(${lerp(2.2, 1, E.out3(ks))}) rotate(-6deg)`;
  S.style.opacity = Math.min(1, ks * 4) * (1 - seg(t, a + 0.88, a + 0.95));
}
// 印章切 a seal stamps, then the camera dives into its red
function tSealCut(t, a, chars) {
  const box = $("cutSeal"), sq = $("cutSq");
  const on = t >= a && t <= a + 1.0;
  box.style.display = on ? "grid" : "none";
  if (!on) return;
  sq.textContent = chars;
  const ks = E.out3(seg(t, a, a + 0.22)), dive = E.in2(seg(t, a + 0.45, a + 0.75)), lift = seg(t, a + 0.7, a + 1.0);
  sq.style.transform = `scale(${lerp(3, 1, ks) * lerp(1, 9, dive)}) rotate(${lerp(-12, -4, ks)}deg)`;
  sq.style.opacity = Math.min(1, seg(t, a, a + 0.08) * 1) * (1 - lift);
  sq.style.filter = `blur(${lift * 12}px)`;
}
// 卷轴 handscroll / hanging scroll unroll
function tScroll(el, t, a, dur, vertical = false) {
  const A = $("rodA"), B = $("rodB");
  const k = E.inOut(seg(t, a, a + dur));
  const on = t >= a && t < a + dur + 0.15;
  if (t < a) { el.style.clipPath = vertical ? "inset(0 0 100% 0)" : "inset(0 50% 0 50%)"; return; }
  el.style.clipPath = k >= 1 ? "none" : vertical ? `inset(0 0 ${(1 - k) * 100}% 0)` : `inset(0 ${(1 - k) * 50}% 0 ${(1 - k) * 50}%)`;
  if (!on) return;
  A.style.display = B.style.display = "block";
  if (!vertical) {
    A.className = "rod"; B.className = "rod";
    Object.assign(A.style, { left: `${W / 2 - (W / 2) * k - 16}px`, top: "-20px", width: "32px", height: `${H + 40}px` });
    Object.assign(B.style, { left: `${W / 2 + (W / 2) * k - 16}px`, top: "-20px", width: "32px", height: `${H + 40}px` });
  } else {
    A.className = "rod h"; B.className = "rod h";
    Object.assign(A.style, { left: "-20px", top: "-14px", width: `${W + 40}px`, height: "30px" });
    Object.assign(B.style, { left: "-20px", top: `${H * k - 16}px`, width: `${W + 40}px`, height: "34px" });
  }
  if (t > a + dur) { A.style.opacity = B.style.opacity = 1 - seg(t, a + dur, a + dur + 0.15); } else A.style.opacity = B.style.opacity = 1;
}

// ---------------------------------------------------------------- frame-sequence textures
const CLIP_FPS = 60;
const CLIP_N = { poem: 204, mount: 204, pattern: 204, window: 204, couplet: 204, lantern: 204, zaojing: 204, ribbon: 204, book: 204, spread: 204, seal: 204, scroll: 204, brush: 204, chat: 540, writer: 360, dashboard: 360 };
function clipFrame(img, name, sec) {
  const i = Math.max(0, Math.min(CLIP_N[name] - 1, Math.floor(sec * CLIP_FPS)));
  const src = `../out/frames/clip-${name}/${String(i).padStart(5, "0")}.jpg`;
  if (img.dataset.src !== src) {
    img.dataset.src = src;
    img.src = src;
    pending.push(img.decode().catch(() => {}));
  }
}
function mkImg(parent, cls = "fill", style = "") { const i = document.createElement("img"); i.className = cls; i.style.cssText = style; parent.append(i); return i; }

// ---------------------------------------------------------------- scene setup (DOM built once)
const BOX = {};
const SH = { S2: {}, S3: {}, S4: {}, S5: {}, S6: {} };
async function setup() {
  Object.assign(BOX, await (await fetch("tex/boxes.json")).json());
  // ① pieces: crops of the full page placed exactly where they sit
  const s = 1152 / 1440;
  for (const [k, b] of Object.entries(BOX["shop-full"])) {
    const d = document.createElement("div");
    d.className = "abs"; d.id = "s1p-" + k;
    Object.assign(d.style, { left: b.x * s + "px", top: b.y * s + "px", width: b.w * s + "px", height: b.h * s + "px",
      background: `url(tex/shop-full.jpg) ${-b.x * s}px ${-b.y * s}px / 1152px auto`, opacity: 0 });
    $("s1pieces").append(d);
  }
  // ② labels live outside the 3D rig so they stay flat and unclipped
  SH.S2 = { labs: [...document.querySelectorAll(".s2lab")].map((l) => { $("S2").append(l); l.style.top = "0px"; return l; }) };
  // ③ handscroll strip
  const pages = [["shop-ink", "水墨", "ink", "#15120f"], ["journal", "宋韵", "song", "#162022"], ["exhibit", "青花", "qinghua", "#0f1729"],
                 ["festival", "年画", "festive", "#2a0f0c"], ["gift", "宫廷", "imperial", "#26120d"], ["dunhuang", "敦煌", "dunhuang", "#28190f"]];
  SH.S3.pages = pages;
  pages.forEach(([img, zh, en], i) => {
    const x = i * 1412;
    const m = document.createElement("div");
    m.className = "abs";
    Object.assign(m.style, { left: x - 22 + "px", top: "-22px", width: "1196px", height: "764px", background: "#d8cbb0", borderRadius: "6px", boxShadow: "0 30px 80px rgb(0 0 0 / .5)" });
    $("s3strip").append(m);
    const f = document.createElement("div");
    f.className = "abs"; Object.assign(f.style, { left: x + "px", top: 0, width: "1152px", height: "720px", overflow: "hidden" });
    mkImg(f).src = `tex/${img}.jpg`;
    $("s3strip").append(f);
    const lab = document.createElement("div");
    lab.className = "abs s3name"; lab.innerHTML = `<b>${zh}</b><span class="seal-sq" style="width:52px;height:52px;font-size:22px">${zh[0]}</span><small>${en}</small>`;
    Object.assign(lab.style, { left: x + 1282 - 70 + "px", width: "140px", top: "40px" });
    $("s3strip").append(lab);
  });
  // silk between the pages + rods at the ends
  const silk = document.createElement("div");
  silk.className = "abs"; Object.assign(silk.style, { left: "-140px", top: "-40px", width: 5 * 1412 + 1152 + 280 + "px", height: "800px", background: "#cbbd9f", zIndex: -1, borderRadius: "4px" });
  $("s3strip").prepend(silk);
  for (const side of [0, 1]) {
    const r = document.createElement("div");
    r.className = "rod"; r.style.display = "block";
    Object.assign(r.style, { left: side ? 5 * 1412 + 1152 + 140 + "px" : "-176px", top: "-80px", width: "36px", height: "880px", borderRadius: "10px" });
    $("s3strip").append(r);
  }
  const st = document.createElement("style");
  st.textContent = `.s3name{display:flex;flex-direction:column;align-items:center;gap:22px;color:var(--ivory)} .s3name b{font:400 104px/1.05 var(--brush);font-weight:400;writing-mode:vertical-rl;letter-spacing:.08em}
    .s3name small{font:400 20px/1 Georgia,serif;letter-spacing:.3em;text-transform:uppercase;opacity:.55;writing-mode:vertical-rl}`;
  document.head.append(st);
  // ④ close-ups + wall
  SH.S4.list = [["poem", "竖排诗", "vertical verse", 0.9], ["mount", "装裱", "mounted frame", 0.4], ["pattern", "纹样", "patterns", 0.3], ["window", "园林窗", "garden windows", 0.4],
                ["couplet", "对联", "couplets", 0.5], ["lantern", "灯笼", "lanterns", 0.5], ["zaojing", "藻井", "caisson", 0.3, 1], ["ribbon", "飘带", "ribbons", 0.6, 1], ["book", "古籍版式", "ancient book", 0.5]];
  SH.S4.imgs = SH.S4.list.map((_, i) => { const d = document.createElement("div"); d.className = "abs"; d.style.inset = 0; d.style.overflow = "hidden"; $("s4shots").append(d); return [d, mkImg(d)]; });
  const tiles = ["poem", "mount", "pattern", "window", "couplet", "lantern", "zaojing", "book", "ribbon", "spread", "seal", "scroll", "brush", "chat", "dashboard"];
  SH.S4.tiles = tiles;
  tiles.forEach((n, i) => {
    const col = i % 5, row = Math.floor(i / 5);
    const im = mkImg($("s4wall"), "abs", `left:${(col - 2) * 600 - 288}px;top:${(row - 1) * 348 - 162}px;width:576px;height:324px;object-fit:cover;border-radius:8px;box-shadow:0 20px 50px rgb(0 0 0 / .5)`);
    im.src = `../out/frames/clip-${n}/${String(CLIP_N[n] - 1).padStart(5, "0")}.jpg`;
  });
  // ⑤ folding screen
  SH.S5.panels = [["spread", "墨晕", "ink spreads"], ["seal", "印落", "seal presses"], ["scroll", "卷展", "scroll unrolls"]].map(([n, zh, en], i) => {
    const p = document.createElement("div");
    p.className = "abs";
    Object.assign(p.style, { left: (i - 1) * 560 - 260 + "px", top: "-360px", width: "500px", height: "580px", background: "#5b3b25", padding: "14px", boxSizing: "border-box",
      boxShadow: "0 40px 90px rgb(60 40 20 / .35)", transformOrigin: "50% 50%" });
    const inner = document.createElement("div"); inner.style.cssText = "position:relative;width:100%;height:100%;overflow:hidden;background:#f3ecdd";
    const im = mkImg(inner, "abs", "left:50%;top:50%;width:1100px;height:619px;transform:translate(-50%,-50%) scale(1.25)");
    p.append(inner);
    const lab = document.createElement("div");
    lab.style.cssText = "position:absolute;left:0;right:0;top:606px;text-align:center;font:400 64px/1 var(--brush);color:#1f1a16";
    lab.innerHTML = `${zh}<div style="margin-top:12px;font:400 16px/1 Georgia,serif;letter-spacing:.3em;text-transform:uppercase;color:#8a7f70">${en}</div>`;
    p.append(lab);
    $("s5rig").append(p);
    return { p, im, n, lab };
  });
  // ⑥ screens
  SH.S6.screens = [["writer", -620, -420, 28], ["chat", 0, 0, 0], ["dashboard", 620, -420, -28]].map(([n, x, z, ry]) => {
    const p = document.createElement("div");
    p.className = "abs";
    Object.assign(p.style, { left: "-560px", top: "-315px", width: "1120px", height: "630px", borderRadius: "14px", overflow: "hidden",
      boxShadow: "0 50px 120px rgb(0 0 0 / .6), 0 0 0 10px #2b241d, 0 0 0 11px rgb(239 230 210 / .12)" });
    const im = mkImg(p);
    $("s6rig").append(p);
    return { p, im, n, x, z, ry };
  });
  // 结 hills
  $("s9hills").innerHTML = [[0.18, 990, 160], [0.3, 1030, 110], [0.5, 1070, 60]].map(([o, base, amp], j) =>
    `<path fill="#efe6d2" opacity="${o * 0.25}" d="M0 1080 L0 ${base} ${Array.from({ length: 25 }, (_, i) => { const x = i * 80; return `L${x} ${(base - amp * (0.5 + 0.5 * Math.sin(i * 0.7 + j * 2) * Math.sin(i * 0.23 + j))).toFixed(1)}`; }).join(" ")} L1920 ${base} L1920 1080 Z"/>`).join("");
  // preload every static image
  await Promise.all([...document.images].filter((i) => i.src).map((i) => i.decode().catch(() => {})));
  await document.fonts.ready;
  await Promise.all(["tex/shop-full.jpg", "tex/shop-base.jpg"].map((u) => { const i = new Image(); i.src = u; return i.decode().catch(() => {}); }));
}

// ---------------------------------------------------------------- timeline
const SC = {
  S0: [0, 7.5], S1: [6.5, 18.5], S2: [17.6, 28.6], S3: [28.6, 42.4], S3B: [42.0, 50.9], S4: [50.0, 62.4],
  S5: [61.4, 68.8], S6: [67.8, 74.9], S7: [74.0, 80.2], S8: [79.3, 87.4], S9: [86.4, 98.5],
};
const END = 98.5;

const RENDER = {
  S0(t) {
    const IMP = 0.75;
    const fall = seg(t, 0, IMP), drop = $("s0drop");
    if (t < IMP) { const st = 1 + fall * 0.5; drop.setAttribute("transform", `translate(960 ${lerp(-80, 520, E.in2(fall))}) scale(${1 / Math.sqrt(st)} ${st})`); drop.style.opacity = 1; }
    else drop.style.opacity = 0;
    const sp = E.outExpo(seg(t, IMP, IMP + 2.6));
    $("s0blot").setAttribute("r", (sp * 250).toFixed(1));
    $("s0wash").setAttribute("r", (E.out3(seg(t, IMP, IMP + 3.2)) * 330).toFixed(1));
    $("s0halo").setAttribute("r", (E.out3(seg(t, IMP, IMP + 4.2)) * 430).toFixed(1));
    document.querySelectorAll(".s0lobe").forEach((c) => {
      const k = E.outExpo(seg(t, IMP + 0.1, IMP + 3));
      c.setAttribute("r", (k * 300 * +c.dataset.k).toFixed(1));
      c.setAttribute("cx", 960 + +c.dataset.dx * k); c.setAttribute("cy", 520 + +c.dataset.dy * k);
    });
    $("s0light").setAttribute("opacity", lerp(0, 1, seg(t, 0, 1.2)) * (1 - seg(t, 2, 4)));
    const ti = E.inOut(seg(t, 1.8, 3.3));
    $("s0name").style.opacity = ti * (1 - seg(t, 5.0, 5.5));
    $("s0name").style.filter = `blur(${(1 - ti) * 16}px)`;
    $("s0name").style.letterSpacing = lerp(0.34, 0.04, E.out3(seg(t, 1.8, 3.6))) + "em";
    fadeEl($("s0sub"), t, 2.7, 0.9, 5.0); fadeEl($("s0en"), t, 3.0, 0.9, 5.0);
    const ks = seg(t, 3.5, 3.75);
    $("s0seal").style.opacity = (ks > 0 ? Math.min(1, ks * 3) : 0) * (1 - seg(t, 5.0, 5.4));
    $("s0seal").style.transform = `scale(${lerp(2, 1, E.out3(ks))}) rotate(${lerp(-14, -4, E.out3(ks))}deg)`;
    $("s0fill").setAttribute("r", (E.inOut(seg(t, 5.3, 6.5)) * 1500).toFixed(1));
  },
  S1(lt) {
    // the prompt is written, a drop falls, the page condenses out of the ink
    const txt = $("s1text"), cs = split(txt);
    cs.forEach((c, i) => { const k = E.out3(seg(lt, 0.4 + i * 0.09, 0.75 + i * 0.09)); c.style.opacity = k; c.style.filter = `blur(${(1 - k) * 6}px)`; });
    fadeEl($("s1prompt").firstElementChild, lt, 0.2, 0.6);
    const pk = E.inOut(seg(lt, 2.7, 3.4));
    $("s1prompt").style.transform = `translateY(${-pk * 330}px) scale(${lerp(1, 0.62, pk)})`;
    $("s1prompt").style.opacity = 1 - seg(lt, 3.6, 4.1);
    const fr = $("s1frame");
    tInkLocal(fr, seg(lt, 2.9, 4.1), 576, 380, 4, 1100);
    const P = (k, a, d = 0.7) => E.out3(seg(lt, a, a + d));
    const set = (k, o, tr, blur = 0) => { const e = $("s1p-" + k); e.style.opacity = o; e.style.transform = tr; e.style.filter = blur ? `blur(${blur}px)` : "none"; };
    let k;
    k = P(0, 3.7, 0.6); set("nav", k, `translateY(${(1 - k) * -24}px)`);
    k = P(0, 4.0, 0.9); set("title", k, `scale(${lerp(1.04, 1, k)})`, (1 - k) * 12);
    k = P(0, 4.5); set("lead", k, `translateY(${(1 - k) * 16}px)`, (1 - k) * 6);
    k = P(0, 4.7); set("cta", k, `translateY(${(1 - k) * 16}px)`);
    k = P(0, 4.3, 1.5); set("mountains", k, `translateY(${(1 - k) * 40}px)`, (1 - k) * 10);
    k = E.inOut(seg(lt, 4.9, 6.0)); const pe = $("s1p-poem"); pe.style.opacity = k > 0 ? 1 : 0; pe.style.clipPath = `inset(0 0 ${(1 - k) * 100}% 0)`;
    k = seg(lt, 6.0, 6.25); set("seal", k > 0 ? Math.min(1, k * 3) : 0, `scale(${lerp(2.4, 1, E.out3(k))}) rotate(${lerp(-16, 0, E.out3(k))}deg)`);
    caption("s1", lt, 5.9, 10.2);
    // scroll the finished page
    const sc = E.inOut(seg(lt, 7.3, 9.9));
    $("s1full").style.opacity = lt > 7.2 ? 1 : 0;
    $("s1full").style.backgroundPosition = `0 ${-sc * 1700}px`;
    fr.style.transform = `perspective(2400px) rotateX(${sc * 4 * (1 - seg(lt, 9.9, 10.4))}deg) scale(${lerp(1, 1.03, sc)})`;
  },
  S2(lt) {
    caption("s2", lt, 0.5, 10.0);
    const rig = $("s2rig");
    const arrive = E.out3(seg(lt, 0.7, 2.7)), explode = E.inOut(seg(lt, 5.6, 7.2)), merge = E.inOut(seg(lt, 8.4, 10.2));
    const ex = explode * (1 - merge), um = 1 - merge;
    const rx = lerp(lerp(10, 4, arrive) * um, 52, ex), ry = lerp(lerp(-20, -8, arrive) * um, 0, ex), rz = -28 * ex;
    const z = lerp(-1400, -120, arrive) * um;
    rig.style.transform = `translate3d(${lerp(80, 0, arrive) * um}px, ${ex * 150}px, ${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${lerp(1, 0.64, ex)})`;
    rig.style.opacity = seg(lt, 0.7, 1.4);
    // ink spreads over the Claude page
    const ink = E.inOut(seg(lt, 2.6, 5.2)), R = ink * 1500;
    $("s2mR").setAttribute("r", R.toFixed(1));
    $("s2mO").setAttribute("r", (R + 110 * Math.sin(Math.PI * Math.min(1, ink * 1.05))).toFixed(1));
    $("s2mI").setAttribute("r", Math.max(0, R - 30).toFixed(1));
    // exploded layers: base, tokens, atoms stacked like sheets of paper
    const showL = seg(lt, 5.5, 5.9) * (1 - seg(lt, 9.8, 10.3));
    $("s2fuse").style.opacity = 1 - showL;
    ["s2L0", "s2L1", "s2L2"].forEach((id, i) => {
      const el = $(id);
      el.style.opacity = showL;
      el.style.transform = `translateZ(${(i - 1) * 300 * ex}px)`;
      const lab = SH.S2.labs[i];
      const kl = E.out3(seg(lt, 6.4 + i * 0.4, 7.1 + i * 0.4)) * (1 - seg(lt, 8.2, 8.6));
      lab.style.opacity = kl;
      if (kl > 0) {
        const r = el.getBoundingClientRect();
        lab.style.right = (W - r.left + 50 - (1 - kl) * 30) + "px";
        lab.style.top = (r.top + r.height * 0.42 - 34) + "px";
      }
    });
  },
  S3(lt) {
    const pages = SH.S3.pages;
    // camera: settle back to show the mount, then pan page to page on the beat, then pull back
    const arrive = [0, 3.1, 4.9, 6.7, 8.5, 10.3];
    let pos = 0;
    for (let i = 1; i < 6; i++) pos += E.inOut(seg(lt, arrive[i] - 0.55, arrive[i]));
    const back = E.inOut(seg(lt, 11.0, 12.6));
    const sc = lerp(1, 0.86, E.inOut(seg(lt, 0.2, 1.4))) * lerp(1, 0.2, back);
    const panX = -pos * 1412 * (1 - back) + -(2.5 * 1412) * back;
    $("s3cam").style.transform = `scale(${sc})`;
    $("s3strip").style.transform = `translateX(${panX}px)`;
    // background follows the current theme
    const i0 = Math.min(5, Math.floor(pos)), f = pos - i0, c0 = pages[i0][3], c1 = pages[Math.min(5, i0 + 1)][3];
    const mix = (a, b, k) => { const p = (h) => [1, 3, 5].map((j) => parseInt(h.slice(j, j + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, j) => Math.round(lerp(v, B[j], k))).join(",")})`; };
    $("S3").style.background = `radial-gradient(120% 95% at 50% 42%, ${mix(c0, c1, f)} 0%, #0c0a08 80%)`;
    document.querySelectorAll(".s3name").forEach((n, i) => {
      const d = Math.abs(pos - i), k = clamp(1 - d * 1.4);
      n.style.opacity = (0.25 + 0.75 * k) * (1 - back * 0.4);
      n.style.transform = `translateY(${(1 - k) * 30}px)`;
    });
    $("s3sub").innerHTML = pages.map(([, zh], i) => `<span style="opacity:${(0.3 + 0.7 * clamp(1 - Math.abs(pos - i) * 1.4)).toFixed(2)}">${zh}</span>`).join(" · ");
    caption("s3", lt, 0.4, 12.4);
  },
  S3B(lt) {
    // levels: dianmo → tihua → changjuan (ink bleeds), then dark (brush)
    tInkLocal($("s3b1"), seg(lt, 0.6, 1.5), 900, 230, 5, 1200);
    tInkLocal($("s3b2"), seg(lt, 2.4, 3.3), 300, 560, 8, 1200);
    tBrushLocal($("s3b3"), seg(lt, 4.6, 5.6));
    const labs = [["点墨", "产品界面", 0, 0.6], ["题画", "网站", 0.9, 2.4], ["长卷", "活动页", 2.7, 4.6], ["深色", "夜读", 4.9, 1e9]];
    $("s3blab").innerHTML = labs.map(([a, b, t0, t1]) => {
      const k = E.out3(seg(lt, t0 + 0.2, t0 + 0.7)) * (1 - seg(lt, t1, t1 + 0.3));
      return `<div style="position:absolute;left:0;right:0;opacity:${k.toFixed(3)};transform:translateY(${((1 - k) * 14).toFixed(1)}px);font:400 46px/1 var(--brush);color:var(--ivory)">${a}<span style="font:300 26px/1 var(--serif);letter-spacing:.3em;margin-left:22px;opacity:.75">${b}</span></div>`;
    }).join("");
    inkText($("s3bhl"), lt, 0.2, { out: 6.4 });
    const big = E.out3(seg(lt, 6.7, 7.5));
    $("s3bframe").style.opacity = 1 - 0.75 * big;
    $("s3bframe").style.filter = `blur(${big * 6}px)`;
    $("s3blab").style.opacity = 1 - big;
    $("s3bbig").style.opacity = big; $("s3bbig").style.transform = `scale(${lerp(1.12, 1, big)})`; $("s3bbig").style.filter = `blur(${(1 - big) * 14}px)`;
    fadeEl($("s3bbig2"), lt, 7.1, 0.8);
  },
  S4(lt) {
    const L = SH.S4.list, D = 0.95, t0 = 0.4;
    L.forEach(([n, zh, en, off], i) => {
      const [box, img] = SH.S4.imgs[i];
      const a = t0 + i * D, local = lt - a;
      const vis = lt >= a - 0.3 && (i === L.length - 1 ? lt < 11.5 : lt < a + D + 0.05);
      box.style.display = vis ? "block" : "none";
      if (!vis) return;
      clipFrame(img, n, off + Math.max(0, local) * 1.15);
      const kb = clamp((local + 0.3) / (D + 0.3));
      img.style.transform = `scale(${lerp(1.06, 1.16, kb)}) translate(${lerp(-12, 12, kb) * (i % 2 ? 1 : -1)}px, ${lerp(6, -6, kb)}px)`;
      if (i > 0) tInk(box, seg(lt, a - 0.3, a + 0.12), [600, 1300, 960, 400, 1500, 700, 1200, 500][i % 8], [400, 700, 540, 300, 600, 800, 350, 650][i % 8], i + 3, 2400);
      else box.style.clipPath = "none";
    });
    // labels for the current close-up
    const cur = Math.max(0, Math.min(L.length - 1, Math.floor((lt - t0) / D)));
    const lk = clamp((lt - (t0 + cur * D)) / 0.25) * (1 - seg(lt, 8.6, 8.9));
    const dk = L[cur][4], col = dk ? "#efe6d2" : "#1f1a16", glow = dk ? "rgb(0 0 0 / .6)" : "rgb(250 245 235 / .9)";
    $("s4lab").innerHTML = `<div style="display:flex;align-items:center;gap:18px;opacity:${lk};transform:translateY(${((1 - lk) * 12).toFixed(1)}px)"><span class="seal-sq" style="width:58px;height:58px;font-size:26px">${L[cur][1][0]}</span><div><div style="font:400 84px/1 var(--brush);color:${col};text-shadow:0 0 30px ${glow}">${L[cur][1]}</div><div style="margin-top:12px;font:400 18px/1 Georgia,serif;letter-spacing:.3em;text-transform:uppercase;color:${col};opacity:.6">${L[cur][2]}</div></div></div>`;
    inkText($("s4hl"), lt, 0.5, { out: 2.9 });
    fadeEl($("s4sub"), lt, 1.0, 0.8, 2.9);
    $("s4top").style.opacity = 1 - seg(lt, 2.9, 3.5);
    // wall: pull back from the last close-up
    const wk = E.inOut(seg(lt, 8.95, 10.6));
    const wall = $("s4wall");
    wall.style.opacity = lt >= 8.95 ? 1 : 0;
    // book tile sits at index 7 → col 2,row 1 → centre offset (0, 348*0 ... )
    const tileX = 0, tileY = 0;
    wall.style.transform = `translate(${lerp(-tileX, 0, wk)}px, ${lerp(-tileY, 0, wk)}px) scale(${lerp(1920 / 576, 0.56, wk)}) rotateX(${wk * 14}deg) rotateY(${wk * -10}deg)`;
    if (lt >= 8.95) SH.S4.imgs.forEach(([b]) => (b.style.display = "none"));
    const big = E.out3(seg(lt, 10.2, 11.0));
    $("s4big").style.opacity = big; $("s4big").style.filter = `blur(${(1 - big) * 12}px)`;
    wall.style.filter = `brightness(${1 - big * 0.55}) blur(${big * 3}px)`;
  },
  S5(lt) {
    inkText($("s5hl"), lt, 0.9, { out: 6.4 });
    fadeEl($("s5sub"), lt, 1.6, 0.8, 6.4); fadeEl($("s5en"), lt, 1.9, 0.8, 6.4);
    const rig = $("s5rig");
    rig.style.transform = `translateZ(${lerp(-200, 0, E.out3(seg(lt, 0, 3)))}px) rotateX(${lerp(8, 4, seg(lt, 0, 7))}deg) rotateY(${lerp(-6, 6, E.inOut(seg(lt, 0, 7)))}deg)`;
    SH.S5.panels.forEach(({ p, im, n, lab }, i) => {
      const a = 1.2 + i * 0.8, k = E.outBack(clamp(seg(lt, a, a + 0.7)));
      p.style.opacity = clamp(seg(lt, a, a + 0.3));
      p.style.transform = `translateY(${(1 - k) * 60}px) rotateY(${[22, -22, 22][i]}deg)`;
      clipFrame(im, n, { spread: 0, seal: 0.45, scroll: 0.3 }[n] + Math.max(0, lt - a) * 1.1);
    });
  },
  S6(lt) {
    caption("s6", lt, 0.8, 6.6);
    $("s6rig").style.transform = `translateZ(${lerp(-500, -120, E.out3(seg(lt, 0, 3)))}px) rotateY(${lerp(10, -10, E.inOut(seg(lt, 0, 7.1)))}deg) rotateX(4deg)`;
    SH.S6.screens.forEach(({ p, im, n, x, z, ry }, i) => {
      const k = E.out3(seg(lt, 0.3 + [0.4, 0, 0.6][i], 1.5 + [0.4, 0, 0.6][i]));
      p.style.opacity = k;
      p.style.transform = `translate3d(${x}px, ${(1 - k) * 80}px, ${z}px) rotateY(${ry}deg)`;
      clipFrame(im, n, Math.max(0, lt - 0.3) * (n === "chat" ? 1.15 : 1));
    });
  },
  S7(lt) {
    caption("s7", lt, 0.7, 1e9);
    const b = BOX.exhibit, s = 1344 / 1440, ox = 288, oy = 168;
    const marks = [["cta", "一个主按钮", 2.3, 0, 0], ["seal", "一方印", 3.1, -1, 0], ["em", "一种强调色", 3.9, 1, -30]];
    let svg = "";
    marks.forEach(([key, text, a, side, dy]) => {
      const r = b[key]; if (!r) return;
      const cx = ox + (r.x + r.w / 2) * s, cy = oy + (r.y + r.h / 2) * s, rx = r.w * s / 2 + 34, ry = r.h * s / 2 + 26;
      const k = E.inOut(seg(lt, a, a + 0.55));
      // hand-drawn ellipse that overshoots its start
      const pts = []; for (let i = 0; i <= 64; i++) { const th = -2.2 + (i / 64) * Math.PI * 2.25; const w = 1 + 0.06 * Math.sin(i * 0.9); pts.push([cx + Math.cos(th) * rx * w, cy + Math.sin(th) * ry * w * (1 + i * 0.002)]); }
      const d = "M" + pts.map(([x, y]) => x.toFixed(1) + " " + y.toFixed(1)).join("L");
      svg += `<path d="${d}" fill="none" stroke="#c23a2b" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${(100 - k * 100).toFixed(2)}" opacity=".92"/>`;
      svg += `<path d="${d}" fill="none" stroke="#c23a2b" stroke-width="2.5" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${(100 - k * 100).toFixed(2)}" opacity=".5" transform="translate(4 3)"/>`;
      const kt = E.out3(seg(lt, a + 0.35, a + 0.9));
      const tx = side > 0 ? cx + rx + 28 : side < 0 ? cx - rx - 28 : cx - rx + 10, ty = side === 0 ? cy + ry + 62 : cy + 14 + dy;
      svg += `<text x="${tx}" y="${ty}" text-anchor="${side < 0 ? "end" : "start"}" font-family="LXGW WenKai, serif" font-size="44" fill="#c23a2b" opacity="${kt.toFixed(3)}">${text}</text>`;
    });
    $("s7ink").innerHTML = svg;
    $("s7frame").style.transform = `scale(${lerp(1.04, 1, E.out3(seg(lt, 0, 2)))})`;
  },
  S8(lt) {
    inkText($("s8hl"), lt, 0.3, { out: 1e9 });
    fadeEl($("s8sub"), lt, 1.0, 0.8);
    const vals = [["\"ink\"", 0.6], ["\"qinghua\"", 2.2], ["\"festive\"", 4.3], ["\"dunhuang\"", 6.1]];
    let txt = "";
    for (let i = 0; i < vals.length; i++) {
      const [v, a] = vals[i], next = vals[i + 1];
      if (lt < a) break;
      const typed = Math.min(v.length, Math.floor((lt - a) / 0.05) + 1);
      txt = v.slice(0, typed);
      if (next && lt > next[1] - 0.4) txt = v.slice(0, Math.max(1, Math.floor(v.length * (1 - seg(lt, next[1] - 0.4, next[1] - 0.05)))));
    }
    $("s8val").textContent = txt;
    $("s8caret").style.opacity = Math.floor(lt * 2.5) % 2 ? 0.2 : 1;
    fadeEl($("s8code"), lt, 0.2, 0.6);
    $("s8frame").style.opacity = E.out3(seg(lt, 0.4, 1.2));
    tInkLocal($("s8p1"), seg(lt, 2.5, 3.4), 960 * 0.85, 140, 9, 1100, 960, 600);
    tInkLocal($("s8p2"), seg(lt, 4.6, 5.5), 960 * 0.5, 300, 12, 1100, 960, 600);
    tInkLocal($("s8p3"), seg(lt, 6.4, 7.3), 960 * 0.2, 450, 14, 1100, 960, 600);
  },
  S9(lt) {
    const ks = seg(lt, 0.6, 0.85);
    $("s9seal").style.opacity = ks > 0 ? Math.min(1, ks * 3) : 0;
    $("s9seal").style.transform = `scale(${lerp(2.6, 1, E.out3(ks))}) rotate(${lerp(-16, -4, E.out3(ks))}deg)`;
    const nk = E.inOut(seg(lt, 1.5, 2.8));
    $("s9name").style.opacity = nk; $("s9name").style.filter = `blur(${(1 - nk) * 14}px)`;
    $("s9name").style.letterSpacing = lerp(0.3, 0.04, E.out3(seg(lt, 1.5, 3))) + "em";
    fadeEl($("s9slogan"), lt, 2.4, 0.9);
    const sk = seg(lt, 3.6, 4.6);
    $("s9starP").setAttribute("stroke-dasharray", "100"); $("s9starP").setAttribute("stroke-dashoffset", (100 - E.inOut(sk) * 100).toFixed(2));
    $("s9starF").setAttribute("opacity", (E.out3(seg(lt, 4.4, 5.0)) * 0.9).toFixed(3));
    $("s9star").style.opacity = seg(lt, 3.5, 3.8);
    inkText($("s9cta"), lt, 3.8, { stagger: 0.05 });
    fadeEl($("s9cta2"), lt, 4.8, 0.8);
    fadeEl($("s9repo"), lt, 6.4, 0.9);
    $("S9").querySelector("svg").style.transform = `translateY(${(1 - E.out3(seg(lt, 0, 3))) * 60}px)`;
  },
};

// ink bleed / brush inside a frame (element-local coordinates)
function tInkLocal(el, k, cx, cy, seed, maxR, w = 1152, h = 720) {
  if (k <= 0) { el.style.clipPath = "path('M0 0Z')"; el.style.visibility = "hidden"; return; }
  el.style.visibility = "visible";
  if (k >= 1) { el.style.clipPath = "none"; return; }
  const e = E.inOut(k), R = 10 + e * maxR;
  el.style.clipPath = clipPath(blobPts(cx, cy, R, seed, 0.17 - 0.07 * e, k * 2));
}
function tBrushLocal(el, k) {
  if (k <= 0) { el.style.clipPath = "path('M0 0Z')"; el.style.visibility = "hidden"; return; }
  el.style.visibility = "visible";
  if (k >= 1) { el.style.clipPath = "none"; return; }
  el.style.clipPath = clipPath(brushBand(k, { x0: -200, y0: 640, x1: 1350, y1: 90, w: 340 }).pts);
}

// transitions between scenes: [scene that enters, function(t)]
const TRANS = [
  ["S1", (t) => tBrush($("S1"), seg(t, 6.5, 7.5), { y0: 980, y1: 160 })],
  ["S2", (t) => tDoors(t, 17.0)],
  ["S3B", (t) => tSealCut(t, 41.4, "浓淡")],
  ["S4", (t) => tBrush($("S4"), seg(t, 50.0, 50.9), { x0: 2180, y0: 860, x1: -260, y1: 200 })],
  ["S5", (t) => tScroll($("S5"), t, 61.4, 1.0)],
  ["S6", (t) => tInk($("S6"), seg(t, 67.8, 68.8), 960, 560, 6)],
  ["S7", (t) => tScroll($("S7"), t, 74.0, 0.9, true)],
  ["S8", (t) => tBrush($("S8"), seg(t, 79.3, 80.2), { y0: 160, y1: 980, x0: -260, x1: 2180 })],
  ["S9", (t) => tInk($("S9"), seg(t, 86.4, 87.4), 960, 380, 10)],
];

let ready = null;
window.render = async (t) => {
  if (!ready) ready = setup();
  await ready;
  pending.length = 0;
  for (const [id, [a, b]] of Object.entries(SC)) {
    const el = $(id), on = t >= a && t < b;
    el.style.display = on ? "block" : "none";
    if (on) RENDER[id](t - (id === "S0" ? 0 : a));
  }
  // S2 sits under the doors from the moment they shut
  $("S2").style.clipPath = "none";
  $("rodA").style.display = $("rodB").style.display = "none";
  for (const [, fn] of TRANS) fn(t);
  // the seal cut covers S3 → S3B swap; S3B only appears once the seal fills the frame
  fxFlush();
  $("fade").setAttribute("opacity", (seg(t, 0, 0.5) < 1 ? 1 - seg(t, 0, 0.6) : 0) + seg(t, END - 1.2, END));
  await Promise.all(pending);
};
window.FILM_END = END;
