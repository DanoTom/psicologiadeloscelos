// Genera las piezas de Pinterest y TikTok a partir de promocion/piezas.mjs, con la paleta,
// la tipografía y el mockup real del libro (los mismos del A+).
//
// Uso:
//   node promocion/build_promo.mjs                 todo
//   node promocion/build_promo.mjs pins es         solo los pines en español
//   node promocion/build_promo.mjs tiktok          solo los carruseles (y sus videos)
//   node promocion/build_promo.mjs pins en --only celos-envidia
//
// Salida:
//   promocion/pinterest/<es|en>/<slug>.jpg          1000 × 1500
//   promocion/pinterest/fichas_<es|en>.md          título, descripción, alt, tablero y link de cada pin
//   promocion/tiktok/<lang>/<id>/NN.jpg             1080 × 1920, para subir como carrusel de fotos
//   promocion/tiktok/<lang>/<id>.mp4                el mismo carrusel como video, sin audio
//   promocion/tiktok/fichas_<lang>.md               texto de cada publicación
//   promocion/vista_previa_*.jpg                    hojas de contacto para revisar de un vistazo
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, statSync, rmSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";
import { BOOK, BOARDS, LINKS, PINS, CAROUSELS } from "./piezas.mjs";

const { chromium } = createRequire(import.meta.url)("playwright");

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const A = (p) => pathToFileURL(join(ROOT, p)).href;
const OUT = join(ROOT, "promocion");
const TMP = join(OUT, "build_html");
mkdirSync(TMP, { recursive: true });

const C = {
  navy: "#16212C", bone: "#EFE9DD", boneText: "#F3EEE4", ink: "#181A1C", muted: "#A2B0BE",
  warm: "#5A544B", accent: "#CC6B49", seam: "#6B7E91", soft: "#D5DCE3",
  emOnDark: "#E39271", emOnLight: "#B0502C",
};
const TEXTURE = A("design/assets/cover_bg_slate_texture.png");
const NOISE = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")`;

const css = (b) => `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { background: ${C.navy}; }
  .serif { font-family: "EB Garamond", "EB Garamond 12", serif; }
  .sans { font-family: "Lato", sans-serif; }
  .canvas { position: relative; overflow: hidden; }
  .abs { position: absolute; }
  .noise { position: absolute; inset: 0; background-image: ${NOISE}; mix-blend-mode: multiply; pointer-events: none; }
  .dark { background: ${C.navy} url(${TEXTURE}) center / cover; }
  .light { background: ${C.bone}; }
  .dark em { font-style: italic; color: ${C.emOnDark}; }
  .light em { font-style: italic; color: ${C.emOnLight}; }
  .kicker { font-family: "Lato", sans-serif; text-transform: uppercase; letter-spacing: .3em; }
  .persp { perspective: 1700px; }
  .book { position: relative; transform-style: preserve-3d; }
  .book .front { position: absolute; inset: 0; background: url(${A(b.front)}) center / 100% 100%;
    box-shadow: 26px 30px 46px rgba(0,0,0,.42), 6px 8px 14px rgba(0,0,0,.30); }
  .book .front::after { content: ""; position: absolute; inset: 0;
    background:
      linear-gradient(90deg, rgba(255,255,255,.16) 0%, rgba(0,0,0,.30) 1.1%, rgba(255,255,255,.10) 2.4%, rgba(0,0,0,0) 6%),
      linear-gradient(100deg, rgba(255,255,255,.05) 0%, rgba(255,255,255,0) 40%, rgba(0,0,0,.12) 100%); }
  .book .spine { position: absolute; top: 0; height: 100%; background: url(${A(b.spine)}) center / 100% 100%;
    transform-origin: right center; transform: rotateY(-90deg); }
  .book .spine::after { content: ""; position: absolute; inset: 0;
    background: linear-gradient(90deg, rgba(0,0,0,.45), rgba(0,0,0,.15) 55%, rgba(255,255,255,.08)); }
  .shadow { position: absolute; border-radius: 50%; filter: blur(14px); }
  .book.sm .front { box-shadow: 5px 7px 12px rgba(0,0,0,.32), 2px 2px 4px rgba(0,0,0,.22); }
`;

// The real book in 3D, from the print cover (5.5 × 8.5 in, 0.405 in spine).
function book(w, rot = 24, small = false) {
  const h = Math.round((w * 8.5) / 5.5);
  const s = Math.round((w * 0.405) / 5.5);
  return {
    w, h,
    html: `<div class="book${small ? " sm" : ""}" style="width:${w}px;height:${h}px;transform:rotateY(${rot}deg)">
      <div class="spine" style="width:${s}px;left:${-s}px"></div><div class="front"></div></div>`,
  };
}
const plain = (html) => html.replace(/<br>/g, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const words = (html) => plain(html).split(" ").length;

// ---------------------------------------------------------------------------------------------
// Pinterest, 1000 × 1500
// ---------------------------------------------------------------------------------------------
const PW = 1000, PH = 1500;

function pinFooter(lang, source) {
  const b = book(74, 22, true);
  const credit = lang === "es"
    ? `Del libro <i>${BOOK.es.title}</i>`
    : `From <i>${BOOK.en.title}</i>`;
  return `<div class="abs" style="left:84px;right:84px;bottom:64px;height:168px;border-top:1.5px solid rgba(107,126,145,.42);display:flex;align-items:center;gap:34px;padding-top:22px">
      <div class="persp" style="width:${b.w}px;height:${b.h}px;margin-left:16px;position:relative">
${b.html}</div>
      <div>
        <p class="serif" style="font-size:27px;line-height:1.25;color:${C.ink}">${credit}</p>
        <p class="kicker" style="margin-top:10px;font-size:14px;letter-spacing:.22em;color:${C.warm}">Daniel Tommasi · ${source}</p>
      </div>
    </div>`;
}

function infoHead(d) {
  return `<p class="kicker" style="font-size:20px;color:${C.warm}">${d.kicker}</p>
    <h1 class="serif" style="margin-top:22px;font-weight:400;font-size:80px;line-height:1.03;color:${C.ink}">${d.heading}</h1>
    ${d.sub ? `<p class="serif" style="margin-top:16px;font-style:italic;font-size:33px;line-height:1.3;color:${C.warm}">${d.sub}</p>` : ""}
    <div style="margin-top:30px;width:72px;height:3px;background:${C.accent}"></div>`;
}

function infoNote(d) {
  let h = "";
  if (d.note) h += `<div style="margin-top:34px;border-left:3px solid ${C.accent};padding:4px 0 4px 26px">
      <p class="serif" style="font-style:italic;font-size:31px;line-height:1.3;color:${C.ink}">${d.note}</p></div>`;
  if (d.caveat) h += `<p class="sans" style="margin-top:${d.note ? 20 : 30}px;font-size:20px;line-height:1.45;color:${C.warm}">${d.caveat}</p>`;
  return h;
}

function compare(d) {
  const rows = d.rows.map(([lbl, a, b]) => `
    <div style="padding:22px 0;border-top:1px solid rgba(107,126,145,.32)">
      <p class="kicker" style="text-align:center;font-size:15px;letter-spacing:.24em;color:${C.warm}">${lbl}</p>
      <div style="display:flex;align-items:center;margin-top:12px">
        <p class="serif" style="flex:1;text-align:center;font-size:35px;line-height:1.16;color:${C.ink}">${a}</p>
        <div style="width:1.5px;align-self:stretch;background:rgba(107,126,145,.45)"></div>
        <p class="serif" style="flex:1;text-align:center;font-size:35px;line-height:1.16;color:${C.ink}">${b}</p>
      </div>
    </div>`).join("");
  return `<div style="display:flex;align-items:center;padding-bottom:16px">
      <p class="serif" style="flex:1;text-align:center;font-size:56px;color:${C.ink}">${d.cols[0]}</p>
      <div style="width:12px;height:12px;border-radius:50%;background:${C.accent}"></div>
      <p class="serif" style="flex:1;text-align:center;font-size:56px;color:${C.ink}">${d.cols[1]}</p>
    </div>${rows}`;
}

function list(d, compact) {
  const t = compact ? 37 : d.items.length <= 2 ? 46 : 40, s = compact ? 24 : d.items.length <= 2 ? 29 : 26, gap = compact ? 24 : d.items.length <= 2 ? 44 : 34;
  return d.items.map(([title, desc], i) => `
    <div style="display:flex;gap:26px;align-items:flex-start;${i ? `margin-top:${gap}px` : ""}">
      <p class="serif" style="width:44px;flex:none;font-style:italic;font-size:${compact ? 56 : 64}px;line-height:.9;color:${C.accent}">${i + 1}</p>
      <div>
        <p class="serif" style="font-size:${t}px;line-height:1.15;color:${C.ink}">${title}</p>
        <p class="sans" style="margin-top:6px;font-size:${s}px;line-height:1.42;color:${C.warm}">${desc}</p>
      </div>
    </div>`).join("");
}

function loop(d) {
  const S = 640, cx = S / 2, cy = S / 2, R = 228;
  const arrows = [45, 135, 225, 315].map((deg) => {
    const a = (deg * Math.PI) / 180;
    const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
    return `<path d="M -11 -9 L 9 0 L -11 9 Z" fill="${C.accent}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg + 90})"/>`;
  }).join("");
  const pos = [[cx, cy - R], [cx + R, cy], [cx, cy + R], [cx - R, cy]];
  const nodes = d.nodes.map((n, i) => `
    <div class="abs" style="left:${pos[i][0] - 150}px;top:${pos[i][1] - 56}px;width:300px;height:112px;display:flex;align-items:center;justify-content:center;background:${C.bone};border-radius:50px">
      <p class="serif" style="text-align:center;font-size:33px;line-height:1.1;color:${C.ink}">${n}</p></div>`).join("");
  return `<div style="position:relative;width:${S}px;height:${S}px;margin:0 auto">
      <svg class="abs" style="left:0;top:0" width="${S}" height="${S}">
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.seam}" stroke-width="1.6" stroke-dasharray="2 9" stroke-linecap="round"/>
        ${arrows}</svg>
      ${nodes}
      <p class="abs kicker" style="left:0;right:0;top:${cy - 12}px;text-align:center;font-size:19px;letter-spacing:.3em;color:${C.accent}">${d.center}</p>
    </div>`;
}

function pinInfo(pin, lang) {
  const d = pin[lang];
  const body = pin.layout === "compare" ? compare(d) : pin.layout === "loop" ? loop(d) : list(d, pin.compact);
  return `<div class="canvas light" style="width:${PW}px;height:${PH}px">
    <div class="noise" style="opacity:.10"></div>
    <div class="abs main" style="left:84px;right:84px;top:88px;bottom:250px;display:flex;flex-direction:column">
      ${infoHead(d)}
      <div style="flex:1;display:flex;flex-direction:column;justify-content:center;padding-top:26px">${body}${infoNote(d)}</div>
    </div>
    ${pinFooter(lang, d.source)}
  </div>`;
}

function pinQuote(pin, lang) {
  const d = pin[lang];
  const n = plain(d.quote).length;
  const size = n < 80 ? 72 : n < 100 ? 66 : n < 125 ? 60 : 56;
  const b = book(236, 24);
  return `<div class="canvas dark" style="width:${PW}px;height:${PH}px">
    <div class="abs" style="inset:0;background:radial-gradient(ellipse 520px 460px at 720px 1180px, rgba(239,233,221,.10), rgba(0,0,0,0) 70%)"></div>
    <p class="abs kicker" style="left:96px;top:96px;font-size:17px;color:${C.muted}">${BOOK[lang].title}</p>
    <div class="abs" style="left:104px;top:236px;width:1.5px;height:600px;background:${C.seam}"></div>
    <div class="abs" style="left:98.5px;top:530px;width:12px;height:12px;border-radius:50%;background:${C.accent}"></div>
    <div class="abs main" style="left:156px;right:92px;top:200px;height:672px;display:flex;flex-direction:column;justify-content:center">
      <p class="serif" style="font-style:italic;font-size:${size}px;line-height:1.2;color:${C.boneText}">${d.quote}</p>
      <p class="kicker" style="margin-top:36px;font-size:16px;letter-spacing:.24em;color:${C.muted}">${d.source}</p>
    </div>
    <div class="shadow" style="left:636px;top:${1360 - 22}px;width:250px;height:30px;background:rgba(0,0,0,.55)"></div>
    <div class="abs persp" style="left:640px;top:${1360 - b.h}px;width:${b.w}px;height:${b.h}px">${b.html}</div>
    <div class="abs" style="left:96px;top:1236px">
      <div style="width:56px;height:2px;background:${C.accent}"></div>
      <p class="kicker" style="margin-top:22px;font-size:16px;letter-spacing:.24em;color:${C.muted}">Daniel Tommasi</p>
      <p class="serif" style="margin-top:8px;font-style:italic;font-size:24px;color:${C.soft}">${lang === "es" ? "Psicólogo y escritor" : "Psychologist and writer"}</p>
    </div>
  </div>`;
}

function pinScene(pin, lang) {
  const d = pin[lang];
  const tall = pin.aspect === "tall";
  const credit = `<p class="kicker" style="font-size:14px;letter-spacing:.24em;color:${C.muted}">${BOOK[lang].title} · Daniel Tommasi</p>`;
  const text = `<p class="kicker" style="font-size:17px;color:${C.muted}">${d.kicker}</p>
      <div style="margin-top:20px;width:56px;height:2px;background:${C.accent}"></div>
      <p class="serif" style="margin-top:24px;font-size:${tall ? 52 : 48}px;line-height:1.17;color:${C.boneText}">${d.text}</p>`;
  if (tall) {
    return `<div class="canvas dark" style="width:${PW}px;height:${PH}px">
      <div class="abs" style="inset:0;background:url(${A(pin.image)}) center / cover"></div>
      <div class="abs" style="left:0;right:0;bottom:0;height:820px;background:linear-gradient(180deg, rgba(22,33,44,0), rgba(22,33,44,.86) 46%, rgba(22,33,44,.96))"></div>
      <div class="abs main" style="left:84px;right:84px;bottom:150px;max-height:560px">${text}</div>
      <div class="abs" style="left:84px;bottom:72px">${credit}</div>
    </div>`;
  }
  return `<div class="canvas dark" style="width:${PW}px;height:${PH}px">
    <div class="abs" style="left:0;top:0;width:${PW}px;height:1000px;background:url(${A(pin.image)}) center / cover"></div>
    <div class="abs main" style="left:84px;right:84px;top:1052px;height:330px;display:flex;flex-direction:column;justify-content:center">${text}</div>
    <div class="abs" style="left:84px;bottom:58px">${credit}</div>
  </div>`;
}

function pinProduct(pin, lang) {
  const B = BOOK[lang];
  const b = book(392, 24);
  const top = 560;
  return `<div class="canvas dark" style="width:${PW}px;height:${PH}px">
    <div class="abs" style="inset:0;background:radial-gradient(ellipse 560px 520px at 500px ${top + b.h / 2}px, rgba(239,233,221,.11), rgba(0,0,0,0) 70%)"></div>
    <div class="abs" style="left:80px;right:80px;top:118px;text-align:center">
      <p class="kicker" style="font-size:17px;color:${C.muted}">${lang === "es" ? "Un ensayo de Daniel Tommasi" : "An essay by Daniel Tommasi"}</p>
      <h1 class="serif" style="margin-top:28px;font-weight:400;font-size:68px;line-height:1.06;color:${C.boneText}">${B.hookHtml || B.hook}</h1>
      <div style="margin:28px auto 0;width:72px;height:2px;background:${C.accent}"></div>
      <p class="serif" style="margin-top:24px;font-style:italic;font-size:31px;line-height:1.3;color:${C.soft}">${B.lede}</p>
    </div>
    <div class="shadow" style="left:${500 - 150}px;top:${top + b.h - 18}px;width:330px;height:38px;background:rgba(0,0,0,.6)"></div>
    <div class="abs persp" style="left:${500 - b.w / 2 + 14}px;top:${top}px;width:${b.w}px;height:${b.h}px">${b.html}</div>
    <p class="abs kicker" style="left:0;right:0;bottom:84px;text-align:center;font-size:17px;letter-spacing:.26em;color:${C.muted}">${B.availability}</p>
  </div>`;
}

const PIN_RENDER = { infografia: pinInfo, frase: pinQuote, escena: pinScene, producto: pinProduct };

// ---------------------------------------------------------------------------------------------
// TikTok, 1080 × 1920. Safe area for text: x 90–930, y 220–1460 (right column and bottom
// are covered by TikTok's buttons and caption).
// ---------------------------------------------------------------------------------------------
const TW = 1080, TH = 1920;

function slideHook(s, lang) {
  if (s.aspect === "tall") {
    return `<div class="canvas dark" style="width:${TW}px;height:${TH}px">
      <div class="abs" style="inset:0;background:url(${A(s.image)}) center / cover"></div>
      <div class="abs" style="left:0;right:0;top:0;height:860px;background:linear-gradient(0deg, rgba(22,33,44,0), rgba(22,33,44,.88) 42%, rgba(22,33,44,.95))"></div>
      <div class="abs main" style="left:90px;right:150px;top:230px;max-height:520px">
        <p class="kicker" style="font-size:24px;color:${C.muted}">${s.kicker}</p>
        <p class="serif" style="margin-top:26px;font-size:68px;line-height:1.14;color:${C.boneText}">${s.text}</p>
      </div>
    </div>`;
  }
  // Square illustration: the top 18 % (wall and shadow) is cropped so the subject sits above
  // TikTok's caption.
  return `<div class="canvas dark" style="width:${TW}px;height:${TH}px">
    <div class="abs" style="left:0;top:690px;width:${TW}px;height:886px;background:url(${A(s.image)}) center bottom / ${TW}px ${TW}px no-repeat"></div>
    <div class="abs" style="left:0;top:690px;width:${TW}px;height:170px;background:linear-gradient(0deg, rgba(22,33,44,0), ${C.navy})"></div>
    <div class="abs" style="left:0;top:1470px;width:${TW}px;height:110px;background:linear-gradient(180deg, rgba(22,33,44,0), ${C.navy})"></div>
    <div class="abs main" style="left:90px;right:140px;top:190px;height:490px;display:flex;flex-direction:column;justify-content:flex-end">
      <p class="kicker" style="font-size:25px;color:${C.muted}">${s.kicker}</p>
      <p class="serif" style="margin-top:24px;font-size:${words(s.text) > 16 ? 68 : 78}px;line-height:1.1;color:${C.boneText}">${s.text}</p>
    </div>
  </div>`;
}

function slideText(s) {
  const n = words(s.text);
  const size = n <= 10 ? 92 : n <= 16 ? 82 : 74;
  return `<div class="canvas dark" style="width:${TW}px;height:${TH}px">
    <div class="abs main" style="left:100px;right:150px;top:300px;height:1000px;display:flex;flex-direction:column;justify-content:center">
      <div style="width:64px;height:3px;background:${C.accent};margin-bottom:44px"></div>
      <p class="serif" style="font-size:${size}px;line-height:1.16;color:${C.boneText}">${s.text}</p>
    </div>
  </div>`;
}

function slideQuote(s) {
  const n = plain(s.text).length;
  const size = n < 90 ? 80 : n < 115 ? 74 : 68;
  return `<div class="canvas light" style="width:${TW}px;height:${TH}px">
    <div class="noise" style="opacity:.10"></div>
    <div class="abs" style="left:96px;top:420px;width:1.5px;height:820px;background:${C.seam}"></div>
    <div class="abs" style="left:90.5px;top:824px;width:12px;height:12px;border-radius:50%;background:${C.accent}"></div>
    <div class="abs main" style="left:150px;right:150px;top:330px;height:1000px;display:flex;flex-direction:column;justify-content:center">
      <p class="serif" style="font-style:italic;font-size:${size}px;line-height:1.2;color:${C.ink}">${s.text}</p>
      <p class="kicker" style="margin-top:40px;font-size:21px;letter-spacing:.22em;line-height:1.5;color:${C.warm}">${s.source}</p>
    </div>
  </div>`;
}

function slideBook(s, lang) {
  const B = BOOK[lang];
  const b = book(470, 24);
  const top = 260;
  return `<div class="canvas dark" style="width:${TW}px;height:${TH}px">
    <div class="abs" style="inset:0;background:radial-gradient(ellipse 600px 560px at 520px ${top + b.h / 2}px, rgba(239,233,221,.11), rgba(0,0,0,0) 70%)"></div>
    <div class="shadow" style="left:${520 - 180}px;top:${top + b.h - 20}px;width:400px;height:44px;background:rgba(0,0,0,.6)"></div>
    <div class="abs persp" style="left:${520 - b.w / 2 + 16}px;top:${top}px;width:${b.w}px;height:${b.h}px">${b.html}</div>
    <div class="abs" style="left:90px;right:150px;top:${top + b.h + 70}px;text-align:center">
      <p class="serif" style="font-style:italic;font-size:44px;line-height:1.25;color:${C.soft}">${B.ledeBr}</p>
      <div style="margin:30px auto 0;width:64px;height:2px;background:${C.accent}"></div>
      <p class="kicker" style="margin-top:28px;font-size:22px;letter-spacing:.24em;color:${C.muted}">Daniel Tommasi · ${B.role}</p>
      <p class="kicker" style="margin-top:14px;font-size:22px;letter-spacing:.24em;color:${C.muted}">${B.availability}</p>
    </div>
  </div>`;
}

const SLIDE_RENDER = { hook: slideHook, text: slideText, quote: slideQuote, book: slideBook };

// ---------------------------------------------------------------------------------------------
// Render helpers
// ---------------------------------------------------------------------------------------------
const doc = (lang, body, w, h) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>${css(BOOK[lang])}</style></head>
<body style="width:${w}px;height:${h}px">${body}</body></html>`;

async function shoot(browser, lang, body, w, h, out, name) {
  const htmlPath = join(TMP, `${name}.html`);
  writeFileSync(htmlPath, doc(lang, body, w, h));
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const pg = await ctx.newPage();
  await pg.goto(pathToFileURL(htmlPath).href);
  await pg.evaluate(() => document.fonts.ready);
  // Warn when text does not fit its box.
  const over = await pg.evaluate(() => [...document.querySelectorAll(".main")]
    .filter((e) => e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2)
    .map((e) => `${e.scrollHeight}>${e.clientHeight}`));
  await pg.screenshot({ path: out, type: "jpeg", quality: 92, clip: { x: 0, y: 0, width: w, height: h } });
  await ctx.close();
  const kb = Math.round(statSync(out).size / 1024);
  console.log(`  ${out.replace(ROOT + "/", "")} ${kb} KB${over.length ? `  <-- EL TEXTO NO ENTRA (${over.join(", ")})` : ""}`);
  return over.length === 0;
}

function contactSheet(files, out, cols, thumbW) {
  if (!files.length) return;
  const py = `
import sys
from PIL import Image
files = sys.argv[3:]
cols, tw = int(sys.argv[1]), int(sys.argv[2])
ims = [Image.open(f).convert("RGB") for f in files]
th = round(tw * ims[0].height / ims[0].width)
rows = (len(ims) + cols - 1) // cols
pad = 16
sheet = Image.new("RGB", (cols * (tw + pad) + pad, rows * (th + pad) + pad), (226, 222, 214))
for i, im in enumerate(ims):
    im = im.resize((tw, round(tw * im.height / im.width)), Image.LANCZOS)
    sheet.paste(im, (pad + (i % cols) * (tw + pad), pad + (i // cols) * (th + pad)))
sheet.save(OUT, quality=88)
`.replace("OUT", JSON.stringify(out));
  execFileSync("python3", ["-c", py, String(cols), String(thumbW), ...files]);
  console.log(`  ${out.replace(ROOT + "/", "")}`);
}

// The carousel as a vertical video: a slow push-in on the illustration, then each slide held
// long enough to read it, with short crossfades. No audio: the sound is added in TikTok, from
// the Commercial Music Library, so the post can be promoted.
function carouselVideo(slides, files, out) {
  const xf = 0.45;
  const dur = slides.map((s) => {
    if (s.type === "book") return 3.6;
    const n = words(s.type === "hook" ? `${s.kicker} ${s.text}` : s.text);
    return Math.min(7.5, Math.max(3.2, 1.4 + n * 0.3)) + (s.type === "hook" ? 0.4 : 0);
  });
  const args = ["-y", "-loglevel", "error"];
  files.forEach((f, i) => args.push("-framerate", "30", "-loop", "1", "-t", dur[i].toFixed(2), "-i", f));
  const parts = files.map((_, i) => {
    const frames = Math.round(dur[i] * 30);
    const zoom = slides[i].type === "hook"
      ? `scale=2160:3840,zoompan=z='1+0.035*on/${frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=${TW}x${TH}:fps=30,`
      : `fps=30,`;
    return `[${i}:v]${zoom}format=yuv420p,setsar=1[v${i}]`;
  });
  let last = "v0", t = 0;
  for (let i = 1; i < files.length; i++) {
    t += dur[i - 1] - xf;
    parts.push(`[${last}][v${i}]xfade=transition=fade:duration=${xf}:offset=${t.toFixed(2)}[x${i}]`);
    last = `x${i}`;
  }
  args.push("-filter_complex", parts.join(";"), "-map", `[${last}]`, "-c:v", "libx264", "-preset", "medium",
    "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-r", "30", out);
  execFileSync("ffmpeg", args);
  const total = dur.reduce((a, b) => a + b, 0) - xf * (files.length - 1);
  console.log(`  ${out.replace(ROOT + "/", "")} ${total.toFixed(1)} s, ${Math.round(statSync(out).size / 1024)} KB`);
}

// ---------------------------------------------------------------------------------------------
// Fichas (.md)
// ---------------------------------------------------------------------------------------------
function pinDescription(d, lang) {
  return `${d.line} ${BOOK[lang].tail}\n\n${d.tags.join(" ")}`;
}

function pinSheet(lang, pins) {
  const L = [];
  L.push(lang === "es"
    ? `# Pines de Pinterest · edición en español\n\nGenerado por \`node promocion/build_promo.mjs pins es\` desde \`promocion/piezas.mjs\`. No editar a mano: los cambios van en \`piezas.mjs\`.\n`
    : `# Pines de Pinterest · English edition\n\nGenerado por \`node promocion/build_promo.mjs pins en\` desde \`promocion/piezas.mjs\`. No editar a mano.\n\n**Todavía no se publican:** esperan a que la edición inglesa tenga su ficha en Amazon.com.\n`);
  L.push(`## Tableros\n`);
  for (const [key, b] of Object.entries(BOARDS).filter(([, b]) => b.lang === lang)) {
    L.push(`- **${b.name}** (\`${key}\`): ${b.desc}`);
  }
  L.push(`\n## Links\n`);
  for (const [key, l] of Object.entries(LINKS).filter(([k]) => (lang === "es" ? k.startsWith("es") : k === "en"))) {
    L.push(`- \`${key}\` · ${l.label}: ${l.url}`);
  }
  for (const pin of pins) {
    const d = pin[lang];
    const desc = pinDescription(d, lang);
    const warn = [];
    if (d.title.length > 100) warn.push(`título de ${d.title.length} caracteres (máximo 100)`);
    if (desc.length > 500) warn.push(`descripción de ${desc.length} caracteres (máximo 500)`);
    L.push(`\n---\n\n### ${pin.id} · ${pin.type}\n`);
    L.push(`- **Imagen:** \`promocion/pinterest/${lang}/${d.slug}.jpg\``);
    L.push(`- **Tablero:** ${BOARDS[d.board].name}`);
    L.push(`- **Link:** \`${d.link}\` (${LINKS[d.link].label})`);
    if (pin.image) L.push(`- **Ilustración:** \`${pin.image}\` (hecha con IA: Pinterest puede mostrar la etiqueta «AI modified»)`);
    if (warn.length) L.push(`- **ATENCIÓN:** ${warn.join("; ")}`);
    L.push(`\n**Título** (${d.title.length} caracteres)\n\n${d.title}\n`);
    L.push(`**Descripción** (${desc.length} caracteres)\n\n${desc}\n`);
    L.push(`**Texto alternativo**\n\n${d.alt}`);
  }
  writeFileSync(join(OUT, `pinterest/fichas_${lang}.md`), L.join("\n") + "\n");
  console.log(`  promocion/pinterest/fichas_${lang}.md`);
}

function tiktokSheet(lang, carousels) {
  const L = [`# Publicaciones de TikTok · ${lang === "es" ? "español" : "English"}\n`,
    `Generado por \`node promocion/build_promo.mjs tiktok\` desde \`promocion/piezas.mjs\`. No editar a mano.\n`,
    `Cada publicación se puede subir de dos maneras: como **carrusel de fotos** (la carpeta, en orden) o como **video** (el .mp4, sin audio). En los dos casos, el sonido se elige dentro de TikTok, de la **Commercial Music Library**, para que la publicación se pueda promocionar.\n`];
  for (const c of carousels) {
    L.push(`---\n\n## ${c.id}\n`);
    L.push(`- **Carrusel:** \`promocion/tiktok/${lang}/${c.id}/\` (${c.slides.length} imágenes)`);
    L.push(`- **Video:** \`promocion/tiktok/${lang}/${c.id}.mp4\``);
    L.push(`- **Ilustración:** hecha con IA. Si TikTok no la etiqueta solo, activar «Contenido generado por IA» al publicar.\n`);
    L.push(`**Texto de la publicación**\n\n${c.caption}\n\n${c.tags.join(" ")}\n`);
    L.push(`**Diapositivas**\n`);
    c.slides.forEach((s, i) => L.push(`${i + 1}. ${s.type === "book" ? "(el libro)" : plain(s.kicker ? `${s.kicker}: ${s.text}` : s.text)}`));
    L.push("");
  }
  writeFileSync(join(OUT, `tiktok/fichas_${lang}.md`), L.join("\n") + "\n");
  console.log(`  promocion/tiktok/fichas_${lang}.md`);
}

// ---------------------------------------------------------------------------------------------
const args = process.argv.slice(2);
const only = args.includes("--only") ? args[args.indexOf("--only") + 1] : null;
const pos = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--only");
const what = pos.find((a) => a === "pins" || a === "tiktok") || "all";
const langs = pos.find((a) => a === "es" || a === "en") ? [pos.find((a) => a === "es" || a === "en")] : ["es", "en"];

const browser = await chromium.launch();
let ok = true;
try {
  if (what !== "tiktok") {
    for (const lang of langs) {
      console.log(`Pinterest · ${lang}`);
      const dir = join(OUT, "pinterest", lang);
      mkdirSync(dir, { recursive: true });
      const pins = PINS.filter((p) => p[lang] && (!only || p.id === only));
      const files = [];
      for (const pin of pins) {
        const out = join(dir, `${pin[lang].slug}.jpg`);
        ok = (await shoot(browser, lang, PIN_RENDER[pin.type](pin, lang), PW, PH, out, `pin_${lang}_${pin.id}`)) && ok;
        files.push(out);
      }
      if (!only) {
        pinSheet(lang, pins);
        contactSheet(files, join(OUT, `vista_previa_pinterest_${lang}.jpg`), 6, 300);
      }
    }
  }
  if (what !== "pins") {
    for (const lang of langs) {
      const carousels = CAROUSELS.filter((c) => c.lang === lang && (!only || c.id === only));
      if (!carousels.length) continue;
      console.log(`TikTok · ${lang}`);
      const sheet = [];
      for (const c of carousels) {
        const dir = join(OUT, "tiktok", lang, c.id);
        if (existsSync(dir)) rmSync(dir, { recursive: true });
        mkdirSync(dir, { recursive: true });
        const files = [];
        for (const [i, s] of c.slides.entries()) {
          const out = join(dir, `${String(i + 1).padStart(2, "0")}.jpg`);
          ok = (await shoot(browser, lang, SLIDE_RENDER[s.type](s, lang), TW, TH, out, `tt_${lang}_${c.id}_${i + 1}`)) && ok;
          files.push(out);
        }
        carouselVideo(c.slides, files, join(OUT, "tiktok", lang, `${c.id}.mp4`));
        sheet.push(...files);
      }
      if (!only) {
        tiktokSheet(lang, carousels);
        contactSheet(sheet, join(OUT, `vista_previa_tiktok_${lang}.jpg`), 7, 220);
      }
    }
  }
} finally {
  await browser.close();
}
if (!ok) {
  console.error("\nHay piezas donde el texto no entra. Revisar las marcadas arriba.");
  process.exit(1);
}
