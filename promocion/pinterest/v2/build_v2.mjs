// Renderiza los pines v2 (1000×1500) y escribe las fichas de publicación.
// Uso: node promocion/pinterest/v2/build_v2.mjs [id …]   (sin ids, todos)
import { createRequire } from "node:module";
import { writeFileSync, mkdirSync, mkdtempSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import { PINS, BOARDS, LINKS, BOOK, CIERRE, CONTROL } from "./pines_v2.mjs";

const { chromium } = createRequire(import.meta.url)("playwright");
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..", "..", "..");
const IMG = (p) => pathToFileURL(join(ROOT, p)).href;
const ACC = "#F2A27E", NAVY = "#16212C", CREAM = "#F3EEE4", RUST = "#B0502C";

const base = `*{margin:0;padding:0;box-sizing:border-box}
body{width:1000px;height:1500px;overflow:hidden;font-family:Inter,sans-serif;position:relative}
.tag{position:absolute;left:0;right:0;bottom:56px;text-align:center;font:600 26px Inter;letter-spacing:.14em;text-transform:uppercase}
.note{position:absolute;left:70px;right:70px;bottom:112px;font:500 30px/1.3 Inter;text-align:center}`;

const T = {
  A: (p, L, pin) => `<style>${base}
    body{background:#000 url(${IMG(pin.img)}) center/cover}
    .sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.80) 0%,rgba(0,0,0,.40) 34%,rgba(0,0,0,0) 55%,rgba(0,0,0,.55) 80%,rgba(0,0,0,.88) 100%)}
    h1{position:absolute;left:70px;right:70px;top:90px;color:#fff;font:900 ${p.size || 112}px/1.02 Inter;letter-spacing:-.02em}
    h1 span{color:${ACC}}
    p{position:absolute;left:70px;right:70px;bottom:150px;color:#fff;font:600 44px/1.25 Inter}
    .tag{color:rgba(255,255,255,.78)}</style>
    <div class="sh"></div><h1>${p.head}</h1><p>${p.sub}</p><div class="tag">${BOOK[L]}</div>`,

  B: (p, L) => `<style>${base}
    body{background:#050505;color:#F4F1EA;display:flex;align-items:center;justify-content:center}
    .q{width:860px;font:500 ${p.size || 88}px/1.17 "EB Garamond";text-align:center;margin-top:-40px}
    .q em{color:#E39271}
    .tag{color:#8b8782;font-weight:500}</style>
    <div class="q">${p.quote}</div><div class="tag">${BOOK[L]}</div>`,

  C: (p, L) => `<style>${base}
    body{background:${CREAM};color:${NAVY};padding:80px 70px}
    .k{font:800 30px Inter;letter-spacing:.16em;color:${RUST}}
    h1{font:900 112px/1.0 Inter;letter-spacing:-.02em;margin:18px 0 44px}
    .q{margin-bottom:28px}
    .q b{display:block;font:800 42px/1.2 Inter;margin-bottom:14px}
    .o{display:flex;gap:16px}
    .o div{flex:1;background:#fff;border:3px solid ${NAVY};border-radius:18px;padding:18px 22px;font:600 34px/1.2 Inter}
    .o i{font-style:normal;color:${RUST};font-weight:900;margin-right:8px}
    .r{position:absolute;left:70px;right:70px;bottom:170px;background:${NAVY};color:${CREAM};border-radius:22px;padding:26px 32px;font:700 38px/1.3 Inter;text-align:center}
    .r span{color:${ACC}}
    .note{color:#5A544B;bottom:112px;font-size:28px}
    .tag{color:#5A544B}</style>
    <div class="k">${p.kicker}</div><h1>${p.head}</h1>
    ${p.qs.map(([q, a, b]) => `<div class="q"><b>${q}</b><div class="o"><div><i>A</i>${a}</div><div><i>B</i>${b}</div></div></div>`).join("")}
    <div class="r">${p.result}</div><div class="note">${p.note}</div><div class="tag">${BOOK[L]}</div>`,

  D: (p, L) => `<style>${base}
    body{background:#111;color:#fff;padding:90px 70px}
    h1{font:900 ${p.size || 118}px/0.98 Inter;letter-spacing:-.025em}
    h1 span{color:${ACC}}
    ul{list-style:none;margin-top:60px}
    li{display:flex;align-items:center;gap:30px;font:800 48px/1.12 Inter;padding:26px 0;border-top:2px solid #333}
    li i{font-style:normal;flex:0 0 72px;height:72px;border-radius:50%;background:${ACC};color:#111;display:flex;align-items:center;justify-content:center;font:900 38px Inter}
    .note{color:#aaa;text-align:left}
    .tag{color:#777}</style>
    <h1>${p.head}</h1><ul>${p.items.map((t, i) => `<li><i>${i + 1}</i>${t}</li>`).join("")}</ul>
    <div class="note">${p.note}</div><div class="tag">${BOOK[L]}</div>`,

  E: (p, L, pin) => pin.variant === "check" ? `<style>${base}
    body{background:${NAVY};color:${CREAM};padding:90px 70px}
    .k{font:800 30px Inter;letter-spacing:.16em;color:${ACC}}
    h1{font:900 120px/1.0 Inter;letter-spacing:-.02em;margin:18px 0 56px}
    li{list-style:none;display:flex;align-items:center;gap:30px;font:800 46px/1.15 Inter;padding:24px 0;border-top:2px solid rgba(243,238,228,.18)}
    li i{flex:0 0 64px;height:64px;border:4px solid ${ACC};border-radius:12px;display:flex;align-items:center;justify-content:center;color:${ACC};font:900 44px Inter;font-style:normal}
    .tag{color:rgba(243,238,228,.6)}</style>
    <div class="k">${p.kicker}</div><h1>${p.head}</h1>
    <ul>${p.tiles.map((t) => `<li><i>✓</i>${t}</li>`).join("")}</ul><div class="tag">${BOOK[L]}</div>`
  : `<style>${base}
    body{background:#EFE6D8;color:${NAVY};padding:80px 60px}
    .k{font:800 30px Inter;letter-spacing:.16em;color:${RUST};text-align:center}
    h1{font:900 104px/1.0 Inter;letter-spacing:-.02em;text-align:center;margin:14px 0 50px}
    .g{display:grid;grid-template-columns:1fr 1fr;gap:22px}
    .g div{border-radius:26px;padding:40px 34px;min-height:290px;display:flex;align-items:center;font:800 46px/1.15 Inter}
    .g div:nth-child(1){background:${NAVY};color:${CREAM}}.g div:nth-child(2){background:${ACC}}
    .g div:nth-child(3){background:#fff}.g div:nth-child(4){background:#C9D3DC}
    .g div:nth-child(5){background:#E8C9A8}.g div:nth-child(6){background:${NAVY};color:${CREAM}}
    .tag{color:#5A544B;bottom:50px}</style>
    <div class="k">${p.kicker}</div><h1>${p.head}</h1>
    <div class="g">${p.tiles.map((t) => `<div>${t}</div>`).join("")}</div><div class="tag">${BOOK[L]}</div>`,
};

const FORMAT = { A: "foto realista + pregunta", B: "frase en negro", C: "test", D: "lista fuerte", E: "temporada" };
const out = (L, slug) => `promocion/pinterest/v2/${L}/${slug}.jpg`;
const fullDesc = (p) => `${p.desc} ${CIERRE[p.cierre]}\n\n${p.tags.join(" ")}`;

// Comprobaciones: largo de título (≤100) y descripción con etiquetas (≤500).
const problems = [];
for (const pin of PINS) for (const L of ["es", "en"]) {
  const p = pin[L];
  if (p.title.length > 100) problems.push(`${pin.id}/${L}: título ${p.title.length}`);
  if (fullDesc(p).length > 500) problems.push(`${pin.id}/${L}: descripción ${fullDesc(p).length}`);
  if (!BOARDS[p.board]) problems.push(`${pin.id}/${L}: tablero ${p.board}`);
}
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }

const only = process.argv.slice(2);
const work = mkdtempSync(join(tmpdir(), "pinv2-"));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1000, height: 1500 }, deviceScaleFactor: 1 });
for (const pin of PINS) {
  if (only.length && !only.includes(pin.id)) continue;
  for (const L of ["es", "en"]) {
    const p = pin[L];
    mkdirSync(join(ROOT, `promocion/pinterest/v2/${L}`), { recursive: true });
    const f = join(work, `${p.slug}.html`);
    writeFileSync(f, `<!doctype html><meta charset=utf-8><body>${T[pin.format](p, L, pin)}</body>`);
    await page.goto(pathToFileURL(f).href, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: join(ROOT, out(L, p.slug)), type: "jpeg", quality: 90 });
    console.log(out(L, p.slug));
  }
}
await browser.close();

// Fichas
const fecha = (d, L) => new Date(d + "T12:00:00Z").toLocaleDateString(L === "es" ? "es-AR" : "en-US", { weekday: "long", day: "numeric", month: "long" });
for (const L of ["es", "en"]) {
  const md = [
    `# Pinterest v2 · fichas (${L === "es" ? "español" : "inglés"})`, "",
    "Generado por `node promocion/pinterest/v2/build_v2.mjs` desde `pines_v2.mjs`. No editar a mano.", "",
    "Publicar con `PINTEREST_CREATE_PIN`: imagen (link crudo de GitHub al commit), tablero, link, título, descripción tal cual (con las etiquetas) y texto alternativo. Formato A (foto hecha con IA): `ai_disclosure_values [\"AI_MODIFIED\"]`.", "",
    "## Calendario", "",
    "| Fecha | Día | Pin | Formato | Tablero |", "|---|---|---|---|---|",
  ];
  const rows = [
    ...PINS.map((pin) => ({ date: pin.date, day: pin.day, id: pin.id, fmt: `${pin.format} · ${FORMAT[pin.format]}`, board: BOARDS[pin[L].board].name })),
    ...CONTROL.map((c) => ({ date: c.date, day: c.day, id: c.id, fmt: "control · formato anterior", board: `ver ../fichas_${L}.md` })),
  ].sort((a, b) => (a.date + a.id).localeCompare(b.date + b.id));
  for (const r of rows) md.push(`| ${r.date} | ${r.day} | \`${r.id}\` | ${r.fmt} | ${r.board} |`);
  md.push("");
  for (const pin of PINS) {
    const p = pin[L];
    md.push("---", "", `### ${pin.id} · ${pin.format} (${FORMAT[pin.format]}) · ${fecha(pin.date, "es")}`, "",
      `- **Imagen:** \`${out(L, p.slug)}\``,
      `- **Tablero:** ${BOARDS[p.board].name} (id \`${BOARDS[p.board].id}\`)`,
      `- **Link:** ${LINKS[L]}`,
      `- **IA:** ${pin.ai ? "sí, `AI_MODIFIED`" : "no"}`,
      `- **Fuente:** ${pin.fuente}`, "",
      `**Título** (${p.title.length} caracteres)`, "", p.title, "",
      `**Descripción** (${fullDesc(p).length} caracteres, con etiquetas)`, "", fullDesc(p), "",
      "**Texto alternativo**", "", p.alt, "");
  }
  writeFileSync(join(ROOT, `promocion/pinterest/v2/fichas_v2_${L}.md`), md.join("\n"));
}
console.log("fichas ok");
