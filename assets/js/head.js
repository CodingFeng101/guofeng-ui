/* head.js — paste INLINE in <head> (before the CSS) on every page. ~400 bytes.
 * 1. Adds html.js so reveal start states apply only when scripts run (no-JS pages stay readable;
 *    if guofeng.js hasn't started within 3s, the class is removed again).
 * 2. Sets data-mode before first paint: saved choice → system preference. No light flash.
 *    Add data-mode-lock to <html> to keep the data-mode you wrote.
 */
(function (r) {
  r.classList.add("js");
  if (!r.hasAttribute("data-mode-lock")) {
    var m; try { m = localStorage.getItem("c-mode"); } catch (e) {}
    r.setAttribute("data-mode", m || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  }
  setTimeout(function () { if (!window.Guofeng) r.classList.remove("js"); }, 3000);
})(document.documentElement);
