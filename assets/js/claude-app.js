/*
 * claude-app.js — behaviours for claude-app.css. No dependencies. Auto-inits.
 *
 * - Composer (.c-composer textarea): Enter sends, Shift+Enter breaks a line, and Enter is
 *   IGNORED while an IME is composing (isComposing || keyCode 229) — essential for Chinese input.
 *   Auto-grows up to its max-height. Fires `c:send` on the .c-composer with { text }.
 * - Scroll pinning ([data-c-pin] scroll container): follows new content at the bottom, but
 *   never steals the viewport — stops following when the user is > 40px from the bottom,
 *   and ignores content changes within 150ms of a wheel/touch/key input.
 * - Copy ([data-c-copy="#selector"] or inside .c-code): copies text, shows ✓ for 2.5s.
 * - Menus (.c-menu-wrap with a [data-c-menu] trigger): toggle, close on outside click / Esc,
 *   arrow-key roving between .c-menu-item; radio-style items update aria-checked and the trigger label.
 * - Tool cards: buttons with data-verdict="once|always|deny" set data-status and fire `c:verdict`
 *   (detail.done(status) finishes the call; data-c-auto="900" auto-finishes on demo pages).
 * - ClaudeApp.thinking(details) → { done() } writes "已思考 N 秒"; ClaudeApp.stream(el, text) types a reply.
 * - Dialogs: [data-c-dialog="#id"] opens a <dialog class="c-dialog"> with showModal().
 * - Dashboard drawers: [data-c-drawer="side|aside"] toggles .c-app[data-open]; scrim click / Esc closes.
 */
(function () {
  "use strict";

  /* ---------- composer ---------- */
  function composer(root) {
    const ta = root.querySelector("textarea");
    const send = root.querySelector(".c-send");
    if (!ta || ta.dataset.cInit) return;
    ta.dataset.cInit = "1";
    let composing = false;
    const grow = () => { ta.style.height = "auto"; ta.style.height = ta.scrollHeight + "px"; if (send) send.disabled = !ta.value.trim(); };
    const fire = () => {
      const text = ta.value.trim();
      if (!text) return;
      root.dispatchEvent(new CustomEvent("c:send", { bubbles: true, detail: { text } }));
      ta.value = ""; grow();
    };
    ta.addEventListener("compositionstart", () => (composing = true));
    ta.addEventListener("compositionend", () => (composing = false));
    ta.addEventListener("input", grow);
    ta.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" || e.shiftKey) return;
      if (composing || e.isComposing || e.keyCode === 229) return; // IME guard: let the IME confirm the word
      e.preventDefault();
      fire();
    });
    if (send) send.addEventListener("click", fire);
    grow();
  }

  /* ---------- scroll pinning ---------- */
  function pin(el) {
    if (el.dataset.cPinInit) return;
    el.dataset.cPinInit = "1";
    let pinned = true, lastInput = 0;
    const mark = () => (lastInput = performance.now());
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach((t) => el.addEventListener(t, mark, { passive: true }));
    el.addEventListener("scroll", () => { pinned = el.scrollHeight - el.scrollTop - el.clientHeight <= 40; }, { passive: true });
    new MutationObserver(() => {
      if (!pinned || performance.now() - lastInput <= 150) return;
      el.scrollTop = el.scrollHeight;
    }).observe(el, { childList: true, subtree: true, characterData: true });
  }

  /* ---------- copy ---------- */
  function onCopy(btn) {
    const sel = btn.getAttribute("data-c-copy");
    const target = sel ? document.querySelector(sel) : btn.closest(".c-code")?.querySelector("pre");
    if (!target) return;
    const done = () => { btn.setAttribute("data-copied", ""); const t = btn.textContent; btn.dataset.label ??= t; btn.textContent = btn.dataset.done || "Copied"; setTimeout(() => { btn.removeAttribute("data-copied"); btn.textContent = btn.dataset.label; }, 2600); };
    (navigator.clipboard?.writeText(target.innerText) || Promise.reject()).then(done, done);
  }

  /* ---------- menus ---------- */
  function closeMenus(except) {
    document.querySelectorAll(".c-menu-wrap[data-open]").forEach((w) => { if (w !== except) { w.removeAttribute("data-open"); w.querySelector("[data-c-menu]")?.setAttribute("aria-expanded", "false"); } });
  }
  function toggleMenu(trigger) {
    const wrap = trigger.closest(".c-menu-wrap");
    const open = !wrap.hasAttribute("data-open");
    closeMenus(wrap);
    wrap.toggleAttribute("data-open", open);
    trigger.setAttribute("aria-expanded", String(open));
    if (open) wrap.querySelector(".c-menu-item")?.focus({ preventScroll: true });
  }
  function pick(item) {
    const menu = item.closest(".c-menu");
    if (item.getAttribute("role") === "menuitemradio") {
      const group = item.dataset.group;
      menu.querySelectorAll(`.c-menu-item[role="menuitemradio"]${group ? `[data-group="${group}"]` : ""}`).forEach((i) => i.setAttribute("aria-checked", String(i === item)));
      const label = item.closest(".c-menu-wrap").querySelector("[data-c-menu] [data-c-menu-label]");
      if (label && !group) label.textContent = item.querySelector("b")?.textContent || item.textContent;
    }
    item.dispatchEvent(new CustomEvent("c:pick", { bubbles: true, detail: { value: item.dataset.value } }));
    if (!item.hasAttribute("data-keep-open")) closeMenus();
  }

  /* ---------- tool cards ---------- */
  // Set a card's status from your own code: ClaudeApp.tool(card, "success" | "error" | "running" | "pending").
  // When the call settles (success / error / denied), anything marked data-c-after="#card-id" appears.
  function tool(card, status) {
    card.setAttribute("data-status", status);
    if (card.id && /^(success|error|denied)$/.test(status))
      document.querySelectorAll(`[data-c-after="#${card.id}"]`).forEach((el) => el.setAttribute("data-c-shown", ""));
  }
  function verdict(btn) {
    const card = btn.closest(".c-tool");
    const v = btn.getAttribute("data-verdict");
    tool(card, v === "deny" ? "denied" : "running");
    const ev = new CustomEvent("c:verdict", { bubbles: true, cancelable: true,
      detail: { verdict: v, done: (status = "success") => tool(card, status) } });
    card.dispatchEvent(ev);
    // Demo pages: with data-c-auto="900", once the user ALLOWS the call it completes as success
    // after that many ms (it never approves on its own), unless a c:verdict listener called preventDefault().
    const auto = card.getAttribute("data-c-auto");
    if (v !== "deny" && auto !== null && !ev.defaultPrevented) setTimeout(() => tool(card, "success"), +auto || 900);
  }

  /* ---------- thinking accordion ---------- */
  // const t = ClaudeApp.thinking(detailsEl); … t.done();  → data-state="done", label "已思考 N 秒" / "Thought for Ns".
  function thinking(el, opts = {}) {
    const t0 = performance.now();
    const label = el.querySelector(".c-thinking-label");
    const zh = /^zh/i.test(el.closest("[lang]")?.lang || "");
    el.dataset.state = "thinking";
    label?.classList.add("c-shimmer");
    if (label && opts.label) label.textContent = opts.label;
    return {
      done() {
        const s = Math.max(1, Math.round((performance.now() - t0) / 1000));
        el.dataset.state = "done";
        if (label) { label.classList.remove("c-shimmer"); label.textContent = zh ? `已思考 ${s} 秒` : `Thought for ${s}s`; }
        return s;
      },
    };
  }

  /* ---------- streaming text ---------- */
  // await ClaudeApp.stream(el, "text…", { cps: 40 })  — types text in like a streamed reply.
  // Instant under prefers-reduced-motion. Resolves when finished.
  function stream(el, text, { cps = 40 } = {}) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = text; return Promise.resolve(); }
    const chars = [...text]; let i = 0; el.textContent = "";
    return new Promise((res) => {
      const step = () => {
        const n = Math.max(1, Math.round(cps / 30));
        el.textContent += chars.slice(i, i + n).join(""); i += n;
        i < chars.length ? setTimeout(step, 1000 / 30) : res();
      };
      step();
    });
  }

  /* ---------- wiring ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    const copy = t.closest("[data-c-copy], .c-code .c-copy");
    if (copy) return onCopy(copy);
    const trig = t.closest("[data-c-menu]");
    if (trig) return toggleMenu(trig);
    const item = t.closest(".c-menu-item");
    if (item) return pick(item);
    const v = t.closest(".c-tool [data-verdict]");
    if (v) return verdict(v);
    const drawer = t.closest("[data-c-drawer]");
    if (drawer) {   // dashboard drawers: data-c-drawer="side" | "aside"
      const app = drawer.closest(".c-app") || document.querySelector(".c-app");
      const want = drawer.getAttribute("data-c-drawer");
      app.getAttribute("data-open") === want ? app.removeAttribute("data-open") : app.setAttribute("data-open", want);
      return;
    }
    if (t.matches(".c-app[data-open]")) return t.removeAttribute("data-open");   // scrim click
    const dlg = t.closest("[data-c-dialog]");
    if (dlg) return document.querySelector(dlg.getAttribute("data-c-dialog"))?.showModal();
    const close = t.closest("dialog [data-c-close]");
    if (close) return close.closest("dialog").close(close.value || "");
    if (!t.closest(".c-menu-wrap")) closeMenus();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeMenus(); document.querySelector(".c-app[data-open]")?.removeAttribute("data-open"); }
    const item = e.target.closest?.(".c-menu-item");
    if (item && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      const items = [...item.closest(".c-menu").querySelectorAll(".c-menu-item")];
      items[(items.indexOf(item) + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus();
    }
  });

  function init(root = document) {
    root.querySelectorAll(".c-composer").forEach(composer);
    root.querySelectorAll("[data-c-pin]").forEach(pin);
  }
  // .c-swap: show label `to` (index, or the next one if omitted); the old label leaves upward
  function swap(el, to) {
    const kids = [...el.children];
    const cur = kids.findIndex((k) => k.hasAttribute("data-active"));
    const next = to == null ? (cur + 1) % kids.length : to;
    if (next === cur) return;
    kids.forEach((k) => k.removeAttribute("data-was"));
    if (cur >= 0) { kids[cur].removeAttribute("data-active"); kids[cur].setAttribute("data-was", ""); }
    kids[next].setAttribute("data-active", "");
  }

  window.ClaudeApp = { init, tool, thinking, stream, swap };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => init());
  else init();
})();
