// Renderiza un video vertical cuadro por cuadro: Chrome sin pantalla posiciona la línea de tiempo
// en cada instante (window.__seek), toma la captura y FFmpeg arma el MP4 con el sonido original.
//
// Uso:  node promocion/video/render_video.mjs cinco_segundos [--preview]
//       --preview  solo genera la hoja de cuadros clave, sin el video (más rápido, para revisar)
// Salida: promocion/tiktok/<lang>/videos/<id>.mp4, <id>_portada.jpg y <id>_cuadros.jpg
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { spawn, execFileSync } from "node:child_process";
import { ROOT, css } from "../estilo.mjs";
import { BOOK } from "../piezas.mjs";
import { renderAudio } from "./sonido.mjs";

const { chromium } = createRequire(import.meta.url)("playwright");
const FPS = 30, W = 1080, H = 1920;

const name = process.argv[2];
const preview = process.argv.includes("--preview");
if (!name) { console.error("Falta el nombre de la composición, por ejemplo: cinco_segundos"); process.exit(1); }
const comp = await import(`./${name}.mjs`);
// A narrated video needs its voice lines first (narrar.py); the preview can go ahead with estimates.
if (comp.voice?.pending && !preview) {
  console.error(`Faltan las voces de ${comp.id}. Generalas con:\n  <python del entorno de voz> promocion/video/narrar.py ${comp.voice.dir.replace(ROOT + "/", "")}`);
  process.exit(1);
}

const tmp = join(ROOT, "promocion/build_html");
const outDir = join(ROOT, "promocion/tiktok", comp.lang, "videos");
mkdirSync(tmp, { recursive: true });
mkdirSync(outDir, { recursive: true });

const motor = readFileSync(join(ROOT, "promocion/video/motor.js"), "utf8");
const htmlPath = join(tmp, `video_${comp.id}.html`);
writeFileSync(htmlPath, `<!doctype html><html lang="${comp.lang}"><head><meta charset="utf-8">
<style>${css(BOOK[comp.lang])} html, body { margin: 0; width: ${W}px; height: ${H}px; overflow: hidden; }</style>
<script>${motor}</script></head><body>${comp.body()}</body></html>`);

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
await page.goto(pathToFileURL(htmlPath).href);
await page.evaluate(() => document.fonts.ready);
// Wait until every image (including CSS backgrounds) is decoded before the first capture.
await page.evaluate(async () => {
  const urls = [...document.querySelectorAll("*")].flatMap((el) => [...getComputedStyle(el).backgroundImage.matchAll(/url\("?([^")]+)"?\)/g)].map((m) => m[1]));
  await Promise.all([...new Set(urls)].filter((u) => !u.startsWith("data:")).map((u) => { const i = new Image(); i.src = u; return i.decode().catch(() => {}); }));
});

const shot = async (t) => {
  await page.evaluate((x) => window.__seek(x), t);
  return page.screenshot({ type: "jpeg", quality: 93 });
};

// Key frames for review: a strip of moments across the whole video (a composition can name its own).
const keys = comp.keys ?? [0, 2.6, 5.6, 7.2, 9.0, 11.9, 13.0, 15.6, 18.9, comp.duration - 1 / FPS];
const sheetFiles = [];
for (const [i, t] of keys.entries()) {
  const f = join(tmp, `kf_${comp.id}_${i}.jpg`);
  writeFileSync(f, await shot(t));
  sheetFiles.push(f);
}
const sheet = join(outDir, `${comp.id}_cuadros.jpg`);
execFileSync("python3", ["-c", `
import sys
from PIL import Image, ImageDraw
files = sys.argv[2:]
tw, th, pad = 216, 384, 10
sheet = Image.new("RGB", (len(files) * (tw + pad) + pad, th + 2 * pad + 26), (226, 222, 214))
d = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    sheet.paste(Image.open(f).convert("RGB").resize((tw, th), Image.LANCZOS), (pad + i * (tw + pad), pad))
sheet.save(sys.argv[1], quality=88)
`, sheet, ...sheetFiles]);
console.log(`  ${sheet.replace(ROOT + "/", "")}`);

if (!preview) {
  const silent = join(tmp, `${comp.id}_mudo.mp4`);
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-i", "-",
    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-r", String(FPS), silent]);
  const done = new Promise((res, rej) => ff.on("close", (c) => (c === 0 ? res() : rej(new Error(`ffmpeg ${c}`)))));
  const total = Math.round(comp.duration * FPS);
  const t0 = Date.now();
  for (let i = 0; i < total; i++) {
    const buf = await shot(i / FPS);
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
    if (i % 90 === 0) process.stdout.write(`  cuadro ${i}/${total}\r`);
  }
  ff.stdin.end();
  await done;
  console.log(`  ${total} cuadros en ${Math.round((Date.now() - t0) / 1000)} s`);

  // Two mixes when the composition has music: with the original music bed (to post as is) and
  // with the effects only (to add a track from TikTok's Commercial Music Library in the app).
  // Both are brought to the loudness phones expect (-14 LUFS).
  const mixes = [["", comp.music ? [...comp.sounds, { type: "music", at: 0, end: comp.duration, ...comp.music }] : comp.sounds]];
  if (comp.music) mixes.push(["_sin_musica", comp.sounds]);
  for (const [suffix, cues] of mixes) {
    let wav = join(tmp, `${comp.id}${suffix}.wav`);
    renderAudio(cues, comp.duration, wav);
    if (comp.voice) {
      // The voice on top, each line at its time; the effects go down so it stays in front.
      const mixed = join(tmp, `${comp.id}${suffix}_voz.wav`);
      const cv = comp.voice.cues;
      const parts = cv.map((c, k) => `[${k + 1}]aresample=44100,adelay=${Math.round(c.at * 1000)}:all=1[v${k}]`);
      const graph = [...parts, `[0]volume=${comp.voice.fx ?? 0.35}[fx]`, `[fx]${cv.map((_, k) => `[v${k}]`).join("")}amix=inputs=${cv.length + 1}:normalize=0:duration=first`].join(";");
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", wav, ...cv.flatMap((c) => ["-i", c.file]), "-filter_complex", graph, mixed]);
      wav = mixed;
    }
    if (comp.bed) {
      // A music bed from a file: looped to the length, faded in and out, and ducked under the voice.
      const bedded = join(tmp, `${comp.id}${suffix}_fondo.wav`);
      const D = comp.duration;
      const graph = [
        `[1]aresample=44100,aformat=channel_layouts=stereo,atrim=0:${D},afade=t=in:d=1.2,afade=t=out:st=${Math.max(0, D - 2)}:d=2,volume=${comp.bed.gain}[bed]`,
        `[0]aformat=channel_layouts=stereo,asplit[m][sc]`,
        `[bed][sc]sidechaincompress=threshold=0.04:ratio=5:attack=30:release=500[bd]`,
        `[m][bd]amix=inputs=2:normalize=0:duration=first`,
      ].join(";");
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", wav, "-stream_loop", "-1", "-i", comp.bed.file, "-filter_complex", graph, bedded]);
      wav = bedded;
    }
    const out = join(outDir, `${comp.id}${suffix}.mp4`);
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", silent, "-i", wav, "-c:v", "copy",
      "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "44100", "-c:a", "aac", "-b:a", "160k",
      "-shortest", "-movflags", "+faststart", out]);
    console.log(`  ${out.replace(ROOT + "/", "")} ${comp.duration} s, ${Math.round(statSync(out).size / 1024)} KB`);
  }
  writeFileSync(join(outDir, `${comp.id}_portada.jpg`), await shot(0));
}
await browser.close();
