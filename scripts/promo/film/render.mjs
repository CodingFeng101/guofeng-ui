// Render a film scene frame by frame:  node scripts/promo/film/render.mjs <scene> <seconds> [fps] [from-to frames for previews]
// The scene page exposes window.render(t); each frame is one call + one screenshot → out/film/<scene>.mp4
import { chromium, serve, root } from "../lib.mjs";
import { mkdir, readdir, rm } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";

const [scene, seconds, fpsArg, only] = process.argv.slice(2);
const fps = +(fpsArg || 30);
const dir = path.join(root, "scripts", "promo", "out", "film", scene);
await mkdir(dir, { recursive: true });
const start = +(process.env.START || 0); // resume an interrupted render without clearing frames
if (!start) for (const f of await readdir(dir)) await rm(path.join(dir, f), { force: true });
const { server, base } = serve();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.on("pageerror", (e) => console.error("PAGEERR", e.message));
page.on("console", (m) => m.type() === "error" && console.error("CONSOLE", m.text()));
await page.goto(`${base}scripts/promo/film/${scene}.html`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const n = Math.round(+seconds * fps);
const pick = only ? only.split(",").map(Number) : null;
for (let f = start; f < n; f++) {
  if (pick && !pick.includes(f)) continue;
  await page.evaluate((t) => window.render(t), f / fps);
  await page.screenshot({ path: path.join(dir, String(f).padStart(5, "0") + ".png") });
}
await browser.close();
server.close();
if (!pick) {
  const mp4 = path.join(root, "scripts", "promo", "out", "film", scene + ".mp4");
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(fps), "-i", path.join(dir, "%05d.png"),
    "-c:v", "libx264", "-preset", "slow", "-crf", "15", "-pix_fmt", "yuv420p", "-movflags", "+faststart", mp4]);
  console.log("wrote", mp4);
} else console.log("frames", pick.join(","));
