/**
 * Genera public/og-image.png (1200x630) desde src/data/profile.ts.
 * Uso: npm run og:generate
 * Requiere Google Chrome/Chromium (CHROME_BIN para indicar otro binario) y conexión
 * para descargar Playfair Display e Inter desde Google Fonts.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { profile } from "../src/data/profile.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "public", "og-image.png");
const chrome = process.env.CHROME_BIN || "google-chrome";
const siteUrl = process.env.VITE_SITE_URL || profile.siteUrl;
const host = new URL(siteUrl).host;

const escapeHtml = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;");

const html = `<!doctype html>
<html lang="es"><head><meta charset="utf-8" />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600&family=Playfair+Display:ital,wght@0,400;1,400&display=swap" rel="stylesheet" />
<style>
  :root { --ink:#12151a; --gold:#c9a46c; --cream:#f3eee6; --muted:#a9a59b; }
  * { box-sizing: border-box; margin: 0; }
  body { width:1200px; height:630px; background:var(--ink); color:var(--cream); font-family:'Inter',sans-serif; position:relative; overflow:hidden; }
  .grid { position:absolute; inset:0; background-image:linear-gradient(to right,rgb(255 255 255/.04) 1px,transparent 1px),linear-gradient(to bottom,rgb(255 255 255/.04) 1px,transparent 1px); background-size:56px 56px; mask-image:radial-gradient(ellipse at center,#000 30%,transparent 75%); }
  .glow { position:absolute; right:-160px; top:-140px; width:640px; height:640px; border-radius:50%; background:rgb(201 164 108/.22); filter:blur(120px); }
  .glow.b { right:auto; left:-200px; top:auto; bottom:-220px; width:480px; height:480px; background:rgb(201 164 108/.10); }
  .frame { position:absolute; inset:28px; border:1px solid rgb(201 164 108/.35); border-radius:20px; }
  .content { position:relative; height:100%; padding:84px 96px; display:flex; flex-direction:column; justify-content:space-between; }
  .eyebrow { display:flex; align-items:center; gap:16px; font-size:20px; font-weight:600; letter-spacing:.28em; text-transform:uppercase; color:var(--gold); }
  .eyebrow::before { content:""; width:48px; height:1px; background:var(--gold); }
  .row { display:flex; align-items:center; gap:56px; }
  .mono { flex:none; width:176px; height:176px; border-radius:50%; border:3px solid var(--gold); display:flex; align-items:center; justify-content:center; font-family:'Playfair Display',serif; font-size:80px; color:var(--gold); box-shadow:0 0 80px rgb(201 164 108/.18); }
  h1 { font-family:'Playfair Display',serif; font-weight:400; font-size:92px; line-height:1.04; }
  h1 em { background:linear-gradient(120deg,#f0d9a8,#c9a46c 45%,#a47c3c); -webkit-background-clip:text; background-clip:text; color:transparent; padding-right:.08em; }
  .role { margin-top:22px; font-size:21px; font-weight:500; letter-spacing:.12em; white-space:nowrap; text-transform:uppercase; color:var(--cream); }
  .foot { display:flex; justify-content:space-between; align-items:center; font-size:22px; color:var(--muted); letter-spacing:.06em; border-top:1px solid rgb(201 164 108/.3); padding-top:24px; }
</style></head>
<body>
  <div class="grid"></div><div class="glow"></div><div class="glow b"></div><div class="frame"></div>
  <div class="content">
    <div class="eyebrow">Portfolio</div>
    <div class="row">
      <div class="mono">${escapeHtml(profile.brand.monogram)}</div>
      <div>
        <h1><em>${escapeHtml(profile.name)}</em></h1>
        <p class="role">${escapeHtml(profile.role)}</p>
      </div>
    </div>
    <div class="foot"><span>${escapeHtml(host)}</span><span>${escapeHtml(profile.location)}</span></div>
  </div>
</body></html>`;

const dir = mkdtempSync(path.join(tmpdir(), "og-"));
const file = path.join(dir, "og.html");
writeFileSync(file, html);
try {
  execFileSync(
    chrome,
    [
      "--headless",
      "--no-sandbox",
      "--disable-gpu",
      "--hide-scrollbars",
      "--window-size=1200,630",
      "--virtual-time-budget=15000",
      `--screenshot=${output}`,
      `file://${file}`,
    ],
    { stdio: "ignore" },
  );
  console.log(`✔ ${path.relative(root, output)} generado (1200x630)`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
