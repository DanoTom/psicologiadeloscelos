// Builds the A+ Content images for the Spanish edition from the real cover art.
// Usage: node aplus/build_aplus.mjs
// Output: aplus/es/*.jpg (2x the KDP minimum size, RGB, under 2 MB) and aplus/es/vista_previa_aplus_es.png
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, existsSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const A = (p) => pathToFileURL(join(ROOT, p)).href;
const OUT = join(ROOT, "aplus/es");
const TMP = join(ROOT, "aplus/build_html");
mkdirSync(OUT, { recursive: true });
mkdirSync(TMP, { recursive: true });

const C = {
  navy: "#16212C", bone: "#EFE9DD", boneText: "#F3EEE4", ink: "#181A1C",
  muted: "#A2B0BE", warm: "#5A544B", accent: "#CC6B49", seam: "#6B7E91",
};
const FRONT = A("aplus/src/front_es.jpg");
const SPINE = A("aplus/src/spine_es.jpg");
const TEXTURE = A("design/assets/cover_bg_slate_texture.png");
const NOISE = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")`;

const base = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { background: transparent; }
  .serif { font-family: "EB Garamond", "EB Garamond 12", serif; }
  .sans { font-family: "Lato", sans-serif; }
  .canvas { position: relative; overflow: hidden; }
  .scene { perspective: 1700px; position: absolute; }
  .book { position: relative; transform-style: preserve-3d; }
  .book .front { position: absolute; inset: 0; background: url(${FRONT}) center / 100% 100%;
    box-shadow: 26px 30px 46px rgba(0,0,0,.42), 6px 8px 14px rgba(0,0,0,.30); }
  .book .front::after { content: ""; position: absolute; inset: 0;
    background:
      linear-gradient(90deg, rgba(255,255,255,.16) 0%, rgba(0,0,0,.30) 1.1%, rgba(255,255,255,.10) 2.4%, rgba(0,0,0,0) 6%),
      linear-gradient(100deg, rgba(255,255,255,.05) 0%, rgba(255,255,255,0) 40%, rgba(0,0,0,.12) 100%); }
  .book .spine { position: absolute; top: 0; height: 100%; background: url(${SPINE}) center / 100% 100%;
    transform-origin: right center; transform: rotateY(-90deg); }
  .book .spine::after { content: ""; position: absolute; inset: 0;
    background: linear-gradient(90deg, rgba(0,0,0,.45), rgba(0,0,0,.15) 55%, rgba(255,255,255,.08)); }
  .noise { position: absolute; inset: 0; background-image: ${NOISE}; mix-blend-mode: multiply; }
  .floor-shadow { position: absolute; border-radius: 50%; filter: blur(14px); }
`;

function book(w, rot = 26) {
  const h = Math.round(w * 8.5 / 5.5);
  const s = Math.round(w * 0.405 / 5.5);
  return {
    h,
    html: `<div class="book" style="width:${w}px;height:${h}px;transform:rotateY(${rot}deg)">
      <div class="spine" style="width:${s}px;left:${-s}px"></div><div class="front"></div></div>`,
  };
}

// 1. Header banner, KDP "Standard Image Header with Text": 970 x 600
function banner() {
  const b = book(286, 24);
  return `<div class="canvas" style="width:970px;height:600px;background:${C.navy} url(${TEXTURE}) center/cover">
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse 420px 360px at 755px 300px, rgba(239,233,221,.10), rgba(0,0,0,0) 70%), linear-gradient(90deg, rgba(10,16,22,.25), rgba(0,0,0,0) 45%)"></div>
    <div style="position:absolute;left:78px;top:150px;width:470px">
      <p class="sans" style="font-size:14px;letter-spacing:.32em;text-transform:uppercase;color:${C.muted}">Un ensayo de Daniel Tommasi</p>
      <h1 class="serif" style="margin-top:26px;font-weight:400;font-size:62px;line-height:1.06;color:${C.boneText}">Nadie decide<br>volverse celoso.</h1>
      <div style="margin-top:30px;width:72px;height:2px;background:${C.accent}"></div>
      <p class="serif" style="margin-top:26px;font-style:italic;font-size:27px;line-height:1.35;color:#D5DCE3">Un día la duda entra en una habitación y cambia la temperatura del vínculo.</p>
    </div>
    <div class="floor-shadow" style="left:640px;top:522px;width:270px;height:34px;background:rgba(0,0,0,.55)"></div>
    <div class="scene" style="left:620px;top:${300 - b.h / 2 - 6}px">${b.html}</div>
  </div>`;
}

// 3. Quote, KDP "Standard Image & Light Text Overlay" or any 970 x 300 image module
function quote() {
  return `<div class="canvas" style="width:970px;height:300px;background:${C.bone}">
    <div class="noise" style="opacity:.10"></div>
    <div style="position:absolute;left:128px;top:48px;width:1.4px;height:204px;background:${C.seam}"></div>
    <div style="position:absolute;left:123px;top:145px;width:11px;height:11px;border-radius:50%;background:${C.accent}"></div>
    <div style="position:absolute;left:180px;top:0;height:300px;width:700px;display:flex;flex-direction:column;justify-content:center">
      <p class="serif" style="font-style:italic;font-size:40px;line-height:1.24;color:${C.ink}">La frontera real pasa entre el sobresalto involuntario y lo que uno hace cinco segundos después.</p>
      <p class="sans" style="margin-top:22px;font-size:13px;letter-spacing:.28em;text-transform:uppercase;color:${C.warm}">Capítulo 1 · El malentendido de los celos</p>
    </div>
  </div>`;
}

// 4. Square product shot, KDP single-image modules: 300 x 300
function square() {
  const b = book(134, 26);
  return `<div class="canvas" style="width:300px;height:300px;background:${C.bone}">
    <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 42%, rgba(255,255,255,.55), rgba(255,255,255,0) 62%)"></div>
    <div class="noise" style="opacity:.08"></div>
    <div class="floor-shadow" style="left:90px;top:252px;width:140px;height:16px;background:rgba(40,30,20,.35);filter:blur(9px)"></div>
    <div class="scene" style="left:86px;top:${150 - b.h / 2 - 8}px">${b.html}</div>
  </div>`;
}

// 5. Author tile, KDP "Standard Single Right Image": 300 x 300.
// The portrait is kept small on purpose, centred in a quiet bone field.
function author() {
  return `<div class="canvas" style="width:300px;height:300px;background:${C.bone}">
    <div class="noise" style="opacity:.08"></div>
    <div style="position:absolute;left:96px;top:58px;width:108px;height:108px;background:url(${A("aplus/src/autor_duotono.jpg")}) center/cover;box-shadow:0 1px 0 rgba(0,0,0,.04)"></div>
    <div style="position:absolute;left:0;right:0;top:186px;text-align:center">
      <div style="margin:0 auto;width:28px;height:1.5px;background:${C.accent}"></div>
      <p class="sans" style="margin-top:14px;font-size:10.5px;letter-spacing:.3em;text-transform:uppercase;color:${C.ink}">Daniel Tommasi</p>
      <p class="serif" style="margin-top:6px;font-style:italic;font-size:13px;color:${C.warm}">Psicólogo y escritor</p>
    </div>
  </div>`;
}

const PIECES = [
  { file: "01_cabecera_970x600.jpg", w: 970, h: 600, body: banner },
  { file: "03_cita_970x300.jpg", w: 970, h: 300, body: quote },
  { file: "04_libro_300x300.jpg", w: 300, h: 300, body: square, scale: 4 },
  { file: "05_autor_300x300.jpg", w: 300, h: 300, body: author, scale: 4 },
];

// Preview of the whole A+ section as it would sit on the product page.
function preview() {
  const ph = (w, h, label) => `<div style="width:${w}px;height:${h}px;background:#E6E2DA;border:1px dashed #9A948A;display:flex;align-items:center;justify-content:center;text-align:center;padding:14px;font:italic 13px/1.4 Georgia,serif;color:#6A645B">${label}</div>`;
  const h3 = (t) => `<h3 style="font:700 17px/1.3 Arial,sans-serif;color:#0F1111;margin:14px 0 6px">${t}</h3>`;
  const p = (t) => `<p style="font:14px/1.5 Arial,sans-serif;color:#0F1111">${t}</p>`;
  const four = [
    ["Mesa para dos con una tercera silla vacía", "Nunca somos dos", "Por qué la sombra de un tercero aparece incluso en parejas donde nadie traicionó a nadie, y qué tiene que ver el deseo con eso. Capítulos 1 y 2."],
    ["Hombre de espaldas ante una ventana, con un reflejo que no es solo el suyo", "Lo que el rival refleja de nosotros", "La diferencia entre celos y envidia, y las dos caras de la inseguridad que los alimentan. Capítulos 3 y 4."],
    ["Teléfono encendido en la mesa de luz, de madrugada, junto a fotos viejas", "El pasado y la pantalla", "Los celos hacia una historia que ya terminó y la vigilancia cotidiana que habilita el teléfono. Capítulos 5 y 6."],
    ["Sillón junto a la ventana y un teléfono boca abajo sobre la mesa", "Amar sin garantías", "Cuándo la duda se vuelve certeza y control, y cómo convivir con el miedo sin obedecerlo. Capítulos 7 y 8."],
  ];
  return `<div style="width:1050px;background:#fff;padding:28px 40px 48px">
    <h2 style="font:700 21px Arial,sans-serif;color:#0F1111;border-bottom:1px solid #ddd;padding-bottom:10px;margin-bottom:22px">Del editor</h2>
    <img src="${A("aplus/es/01_cabecera_970x600.jpg")}" style="width:970px;display:block">
    ${h3("Un ensayo sobre el miedo a perder a quien amamos")}
    ${p("Los celos tienen mala prensa y poca explicación. Este libro los toma en serio, sin celebrarlos como prueba de amor y sin despacharlos como un defecto. Recorre lo que pasa por dentro cuando aparece la duda, a partir de escenas de la consulta y de lo que la literatura y la investigación saben hoy. Está escrito para leerse como un ensayo, con la claridad de la divulgación y sin recetas.")}
    <div style="height:34px"></div>
    <h3 style="font:700 19px Arial,sans-serif;color:#0F1111;margin-bottom:14px">Cuatro recorridos</h3>
    <div style="display:flex;gap:30px">${four.map(([img, t, d], i) => `<div style="width:220px"><img src="${A(`aplus/es/02_recorrido_${i + 1}_220x220.jpg`)}" style="width:220px;height:220px;display:block">${h3(t)}${p(d)}</div>`).join("")}</div>
    <div style="height:34px"></div>
    <img src="${A("aplus/es/03_cita_970x300.jpg")}" style="width:970px;display:block">
    <div style="height:34px"></div>
    <div style="display:flex;gap:30px;align-items:flex-start"><img src="${A("aplus/es/04_libro_300x300.jpg")}" style="width:300px">
      <div style="width:640px">${h3("Para quién es este libro")}${p("Para quien sintió celos y se avergonzó de sentirlos, y para quien convive con los celos de otra persona y quiere entender qué hay detrás. No promete eliminarlos en siete pasos. Ofrece algo más duradero, la posibilidad de entender cómo funcionan para dejar de obedecerlos.")}<div style="height:8px"></div>${p("Cuando los celos se convierten en control, el libro lo dice con claridad y señala cuándo hace falta ayuda profesional.")}</div></div>
    <div style="height:34px"></div>
    <div style="display:flex;gap:30px;align-items:flex-start">
      <div style="width:640px">${h3("Sobre el autor")}${p("Daniel Tommasi es licenciado en Psicología, psicoterapeuta y escritor. En su trabajo clínico y en sus ensayos explora los vínculos contemporáneos, la memoria, el deseo y las emociones incómodas de la vida cotidiana.")}</div>
      <img src="${A("aplus/es/05_autor_300x300.jpg")}" style="width:300px;display:block"></div>
  </div>`;
}

const page = (body, w, h) => `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${base}</style></head>
<body style="width:${w}px;${h ? `height:${h}px;` : ""}">${body}</body></html>`;

const browser = await chromium.launch();
try {
  for (const pc of PIECES) {
    const htmlPath = join(TMP, pc.file.replace(".jpg", ".html"));
    const k = pc.scale || 2;
    // Scale with CSS zoom instead of deviceScaleFactor: Chromium rasterizes 3D-transformed
    // layers at CSS size, so a zoomed layout keeps the cover sharp.
    writeFileSync(htmlPath, page(`<div style="zoom:${k}">${pc.body()}</div>`, pc.w * k, pc.h * k));
    const ctx = await browser.newContext({ viewport: { width: pc.w * k, height: pc.h * k }, deviceScaleFactor: 1 });
    const pg = await ctx.newPage();
    await pg.goto(pathToFileURL(htmlPath).href);
    await pg.evaluate(() => document.fonts.ready);
    const out = join(OUT, pc.file);
    await pg.screenshot({ path: out, type: "jpeg", quality: 90, clip: { x: 0, y: 0, width: pc.w * k, height: pc.h * k } });
    const kb = Math.round(statSync(out).size / 1024);
    console.log(`[A+] ${pc.file} ${pc.w * k}x${pc.h * k}px ${kb} KB${kb > 2000 ? "  <-- over 2 MB" : ""}`);
    await ctx.close();
  }
  const htmlPath = join(TMP, "vista_previa.html");
  writeFileSync(htmlPath, page(preview(), 1050));
  const ctx = await browser.newContext({ viewport: { width: 1050, height: 900 }, deviceScaleFactor: 1 });
  const pg = await ctx.newPage();
  await pg.goto(pathToFileURL(htmlPath).href);
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: join(OUT, "vista_previa_aplus_es.png"), fullPage: true });
  console.log("[A+] vista_previa_aplus_es.png");
} finally {
  await browser.close();
}
