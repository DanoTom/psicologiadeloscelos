// Plantilla de los videos didácticos (el estilo aprobado: divulgación clara, tipo Veritasium, pero
// de psicología). Cada video es un guion en su propio archivo; esta plantilla calcula los tiempos
// según la cantidad de palabras, arma las capas y escribe la línea de tiempo.
//
// Estructura: gancho (pregunta en pantalla desde el primer cuadro, sobre la ilustración) →
// situación en dos frases → pasos numerados con nombre → la idea o la frase del capítulo → el libro
// → vuelta al primer cuadro, para que el video se repita sin corte.
//
// Tipos de paso:
//   text       main, sub y notas opcionales (frases en cursiva, como pensamientos)
//   graph      main, sub y un esquema animado de la angustia que sube en serrucho
//   countdown  head y cinco opciones con cuenta regresiva real; las primeras `bad` se tachan
//
// Idioma: con lang "en" cambian los textos fijos (rótulos del esquema, final) y la tapa del libro.
//
// Imágenes: `ill` es la del gancho y la situación (cualquier proporción, mientras no sea más angosta
// que 9:16). Cada paso puede llevar la suya (`ill`, con `focus: [x, y]` opcional): se ve entera en
// la mitad de abajo, con un acercamiento lento, y el texto queda arriba sobre un velo oscuro. Si lo
// importante de la imagen está muy arriba (una cámara en el techo), `drop` la baja tantos píxeles,
// con el borde de arriba fundido en el fondo oscuro.
//
// Sonido: solo los efectos (vibración, tic, golpe), sin música desde el 8 de diciembre de 2026.
// Narración: con `voz: true`, una voz lee cada texto (Qwen3-TTS, ver narrar.py) y el ritmo del video
// sale de la duración de cada frase, con las palabras apareciendo al compás. Lo que se lee es el texto
// en pantalla sin etiquetas ni comillas; `say: { id: "..." }` cambia lo que se dice en un tramo (ids:
// hook, s1, s2, m0, u0, n0_0, h0 para la cuenta regresiva, c para el cierre, fin para el final).
// `music: true` vuelve a sumar el fondo de piano.
//
// Final: sin `endCard`, la tapa del libro de Daniel. Con `endCard` ({ title, author, year, note }),
// una tarjeta tipográfica para recomendar un libro de otro autor, sin tapa ni disponibilidad.
// Con `autor: false` (lo pidió Daniel el 17 de diciembre para los narrados), ni la voz ni el texto
// del final dicen su nombre: solo el título del libro y que está en Amazon.
//
// Música de fondo desde un archivo: `fondo: { file, gain }` (ruta desde la raíz del repo). Entra y
// sale con un fundido y baja sola cuando habla la voz.
//
// Uso, en un archivo de composición:
//   import { didactico } from "./didactico.mjs";
//   export const { id, lang, duration, keys, sounds, music, body } = didactico({ ... });
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { BOOK } from "../piezas.mjs";
import { A, C, ROOT, book } from "../estilo.mjs";

// Width / height of a PNG or JPEG, read from its header.
function aspect(rel) {
  const b = readFileSync(join(ROOT, rel));
  if (b[0] === 0x89 && b[1] === 0x50) return b.readUInt32BE(16) / b.readUInt32BE(20);
  for (let i = 2; i < b.length - 9;) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return b.readUInt16BE(i + 7) / b.readUInt16BE(i + 5);
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error("No se pudo leer el tamaño de " + rel);
}

// Wrap every word in <span class="w"> so it can be revealed on its own; tags are kept.
const split = (html) => html.split(/(<[^>]+>)/).map((p) => (p.startsWith("<") ? p : p.replace(/[^\s]+/g, (w) => `<span class="w">${w}</span>`))).join("");
// What the voice reads: the text without tags or quotation marks.
const speak = (html = "") => html.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/[«»"“”]/g, "").replace(/\s+/g, " ").trim();
const nwords = (html = "") => html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
const r2 = (x) => Math.round(x * 100) / 100;

// The schematic of the graph step: anguish rises, each answer brings a short dip, then it climbs higher.
const GRAPH = { W: 800, H: 400, pts: [[0, 0.22], [0.2, 0.52], [0.25, 0.34], [0.46, 0.68], [0.51, 0.5], [0.72, 0.84], [0.77, 0.66], [1, 0.97]] };

export function didactico(spec) {
  const lang = spec.lang || "es";
  const B = BOOK[lang];

  // ---------- Narration: what is said in each stretch, and how long the voice takes ----------
  const voz = !!spec.voz;
  const say = spec.say || {};
  const segs = [];
  const seg_ = (id, html) => segs.push({ id, text: say[id] ?? speak(html) });
  if (voz) {
    seg_("hook", spec.hook);
    seg_("s1", spec.situation[0]);
    seg_("s2", spec.situation[1]);
    spec.steps.forEach((st, i) => {
      if ((st.kind || "text") === "countdown") { seg_("h" + i, st.head); return; }
      seg_("m" + i, st.main);
      if (st.sub) seg_("u" + i, st.sub);
      (st.notes || []).forEach((x, k) => seg_(`n${i}_${k}`, x));
    });
    seg_("c", spec.closing.lines.join(" "));
    const follow = spec.follow || (lang === "en" ? "Follow for more." : "Sígueme para más.");
    seg_("fin", spec.endCard
      ? `${speak(spec.endCard.title)}, ${lang === "en" ? "by" : "de"} ${spec.endCard.author}. ${follow}`
      : spec.autor === false
        ? (lang === "en" ? `${B.title}. Available on Amazon.` : `${B.title}. Está en Amazon.`)
        : lang === "en" ? `${B.title}, by Daniel Tommasi. It's on Amazon.` : `${B.title}, de Daniel Tommasi. Está en Amazon.`);
  }
  const vdir = join(ROOT, "promocion/video/voz", spec.id);
  let man = {};
  if (voz) { try { man = JSON.parse(readFileSync(join(vdir, "manifest.json"), "utf8")); } catch {} }
  let pending = false;
  const vstart = {};
  // How long the voice takes for a stretch; an estimate while it has not been generated yet.
  const D = (id) => {
    const sg = segs.find((x) => x.id === id), m = man[id];
    if (m && m.text === sg.text) return m.dur;
    pending = true;
    return nwords(sg.text) / 2.6 + 0.3;
  };
  // Word stagger so the words land with the voice (a touch ahead of it).
  const per = (html, d) => r2(Math.min(0.3, Math.max(0.06, (0.85 * d) / Math.max(1, nwords(html)))));

  // ---------- Timeline, from the amount of text (or from the voice) ----------
  const hookEnd = voz ? r2(Math.max(2.4, 0.3 + D("hook") + 0.5)) : spec.hookDur || 4.0;
  if (voz) vstart.hook = 0.3;
  const sit = { a: hookEnd };
  sit.l1 = sit.a + 0.2;
  if (voz) {
    const d1 = D("s1"), d2 = D("s2");
    vstart.s1 = r2(sit.l1); sit.p1 = per(spec.situation[0], d1);
    sit.l1End = sit.l1 + d1;
    sit.l2 = r2(sit.l1End + 0.35);
    vstart.s2 = sit.l2; sit.p2 = per(spec.situation[1], d2);
    sit.l2End = sit.l2 + d2;
    sit.b = r2(sit.l2End + 0.7);
  } else {
    sit.l1End = sit.l1 + nwords(spec.situation[0]) * 0.12 + 0.3;
    sit.l2 = sit.l1End + 0.8;
    sit.l2End = sit.l2 + nwords(spec.situation[1]) * 0.13 + 0.3;
    sit.b = r2(sit.l2End + 1.7);
  }

  let t = sit.b;
  const steps = spec.steps.map((st, i) => {
    const s = { kind: st.kind || "text", a: r2(t), n: i + 1 };
    if (st.ill) { s.ar = aspect(st.ill); s.focus = st.focus || [0.5, 0.6]; s.drop = st.drop || 0; }
    if (voz) {
      if (s.kind === "countdown") {
        s.head = r2(s.a + 0.2);
        const d = D("h" + i);
        vstart["h" + i] = s.head; s.ph = per(st.head, d);
        s.headEnd = s.head + d;
        s.tick0 = r2(Math.ceil((s.headEnd + 0.4) * 10) / 10);
        s.b = r2(s.tick0 + 5.4);
      } else {
        s.main = r2(s.a + 0.35);
        let d = D("m" + i);
        vstart["m" + i] = s.main; s.pm = per(st.main, d);
        let cur = s.main + d;
        if (st.sub) { s.sub = r2(cur + 0.3); d = D("u" + i); vstart["u" + i] = s.sub; s.pu = per(st.sub, d); cur = s.sub + d; }
        if (s.kind === "graph") { s.g0 = r2(cur + 0.2); s.g1 = r2(s.g0 + 3.6); cur = Math.max(cur, s.g1); }
        s.notes = (st.notes || []).map((x, k) => { const at = r2(cur + 0.3); vstart[`n${i}_${k}`] = at; cur = at + D(`n${i}_${k}`); return at; });
        s.b = r2(cur + 0.7);
      }
    } else if (s.kind === "countdown") {
      s.head = r2(s.a + 0.2);
      s.headEnd = s.head + nwords(st.head) * 0.09 + 0.3;
      s.tick0 = r2(Math.ceil((s.headEnd + 0.4) * 10) / 10);
      s.b = r2(s.tick0 + 5.4);
    } else {
      s.main = r2(s.a + 0.35);
      let cur = s.main + nwords(st.main) * 0.11 + 0.3;
      if (st.sub) { s.sub = r2(cur + 0.7); cur = s.sub + nwords(st.sub) * 0.09 + 0.3; }
      // The graph starts drawing while the sub line is still being read.
      if (s.kind === "graph") { s.g0 = r2((s.sub ?? cur) + 0.5); s.g1 = r2(s.g0 + 3.6); cur = Math.max(cur, s.g1); }
      s.notes = (st.notes || []).map(() => { const at = r2(cur + 0.7); cur = at + 0.45; return at; });
      const words = nwords(st.main) + nwords(st.sub) + (st.notes || []).reduce((k, x) => k + nwords(x), 0);
      s.b = r2(Math.max(cur + 1.5, s.main + words / 3.4 + 0.8));
    }
    t = s.b;
    return s;
  });

  const cl = { a: r2(t), kind: spec.closing.kind };
  if (voz) {
    // One voice line for the whole closing; each line shows up when the voice reaches it.
    const c0 = r2(cl.a + 0.6), d = D("c");
    vstart.c = c0;
    const counts = spec.closing.lines.map((x) => nwords(x)), total = counts.reduce((a, b) => a + b, 0);
    let before = 0;
    cl.lines = counts.map((n) => { const at = r2(c0 + (0.9 * d * before) / total); before += n; return at; });
    cl.pw = per(spec.closing.lines.join(" "), d);
    cl.src = r2(c0 + d + 0.2);
    cl.b = r2(c0 + d + 0.9);
  } else {
    let cur = cl.a + 0.6;
    if (cl.kind === "quote") {
      cl.lines = spec.closing.lines.map(() => { const at = r2(cur); cur += 0.45; return at; });
      cur += 0.4;
    } else {
      cl.lines = spec.closing.lines.map((x) => { const at = r2(cur); cur = at + nwords(x) * 0.09 + 0.6; return at; });
    }
    cl.src = r2(cur + 0.3);
    const words = spec.closing.lines.reduce((k, x) => k + nwords(x), 0);
    cl.b = r2(Math.max(cl.src + 1.4, cl.a + 0.6 + words / (cl.kind === "quote" ? 3.6 : 3.4) + 0.6));
  }
  const bk = { a: cl.b, b: r2(cl.b + 3.2) };
  if (voz) { vstart.fin = r2(bk.a + 0.5); bk.b = r2(Math.max(bk.b, vstart.fin + D("fin") + 0.8)); }
  const loop = bk.b;
  const duration = r2(loop + 0.6);

  const cd = steps.find((s) => s.kind === "countdown");
  const graphStep = steps.find((s) => s.kind === "graph");

  // Graph geometry, computed here so the page only animates it.
  let graph = null;
  if (graphStep) {
    const P = GRAPH.pts.map(([x, y]) => [x * GRAPH.W, (1 - y) * GRAPH.H]);
    const segLen = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1]));
    const total = segLen.reduce((a, b) => a + b, 0);
    const cum = [0];
    segLen.forEach((l, i) => cum.push(cum[i] + l));
    const dips = [2, 4, 6].map((k) => ({ x: P[k][0], y: P[k][1], f: cum[k] / total }));
    graph = { d: "M" + P.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" L"), total: r2(total), dips };
  }

  // ---------- Sound ----------
  const sounds = [];
  if (spec.intro === "buzz") sounds.push({ type: "buzz", at: 0.1 }, { type: "buzz", at: 0.55 });
  else sounds.push({ type: "whoosh", at: 0.05, gain: 0.16, dur: 0.9 });
  sounds.push({ type: "whoosh", at: r2(hookEnd - 0.15), gain: 0.2 });
  for (const sd of spec.situationSounds || []) sounds.push({ ...sd, at: r2(sit.a + sd.at) });
  sounds.push({ type: "whoosh", at: r2(sit.b - 0.2), gain: 0.2 });
  steps.forEach((s, i) => {
    if (i > 0) sounds.push({ type: "whoosh", at: r2(s.a - 0.2), gain: 0.2 });
    if (s.kind === "countdown") for (let k = 0; k < 5; k++) sounds.push({ type: "tick", at: r2(s.tick0 + k) });
    if (s.kind === "graph") graph.dips.forEach((dp) => sounds.push({ type: "tick", at: r2(s.g0 + dp.f * (s.g1 - s.g0)), gain: 0.22 }));
  });
  sounds.push({ type: "whoosh", at: r2(cl.a - 0.15) });
  sounds.push({ type: "whoosh", at: r2(bk.a - 0.15), gain: 0.22 });
  if (spec.intro === "buzz") sounds.push({ type: "buzz", at: r2(loop + 0.15), gain: 0.18, dur: 0.22 });

  // No music by default (Daniel, 8 Dec 2026: the videos work better with the effects alone), so the
  // render gives a single <id>.mp4. `music: true` brings the bed back: the beat lands on the
  // countdown ticks when there is one, and the arpeggio steps back meanwhile.
  const beat0 = cd ? r2(((cd.tick0 % 1) + 1) % 1) : 0.2;
  const music = spec.music ? { beat0, thin: cd ? [[r2(cd.tick0 - 0.2), r2(cd.tick0 + 5.1)]] : [], gain: spec.musicGain || 0.2 } : null;

  // Key frames for the review sheet.
  const keys = [0, 3.0, r2(sit.b - 0.4)];
  steps.forEach((s) => { if (s.kind === "countdown") keys.push(r2(s.tick0 + 1.7)); keys.push(r2(s.b - 0.4)); });
  keys.push(r2(cl.b - 0.4), r2(bk.b - 0.5), r2(duration - 0.03));

  const TL = { hookEnd, sit, steps, cl, bk, loop, cam: spec.cam, ar: aspect(spec.ill), buzz: spec.intro === "buzz", graph, card: !!spec.endCard };

  // ---------- Page ----------
  const bkg = book(470, 24);
  const R = 165, CX = 510, CY = 790, CIRC = 2 * Math.PI * R;
  const marker = (n, label) => `<div class="mk"><span class="mk-n serif">${n}</span><span class="kicker mk-l">${label}</span></div>`;

  // A step's own image: whole frame, veiled at the top where the text sits, clear at the bottom.
  const stepBg = (st, i) => st.ill ? `
    <div id="sb${i}" class="abs" style="left:0;top:0;background:url(${A(st.ill)}) center / 100% 100%${st.drop ? ";-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 260px);mask-image:linear-gradient(180deg,transparent 0,#000 260px)" : ""}"></div>
    <div class="layer" style="background:linear-gradient(180deg, rgba(22,33,44,.94) 0%, rgba(22,33,44,.9) 46%, rgba(22,33,44,.4) 66%, rgba(22,33,44,.1) 100%)"></div>` : "";

  const stepHtml = (st, s, i) => {
    if (s.kind === "countdown") {
      return `
  <div id="S${i}" class="layer dark-em step" style="opacity:0">${stepBg(st, i)}
    <div class="t" style="top:236px">${marker(s.n, st.label)}</div>
    <p id="head${i}" class="t serif" style="top:370px;text-align:center;font-size:74px;line-height:1.12;color:${C.boneText}">${split(st.head)}</p>
    <svg class="abs" style="left:${CX - R - 14}px;top:${CY - R - 14}px" width="${2 * R + 28}" height="${2 * R + 28}">
      <circle cx="${R + 14}" cy="${R + 14}" r="${R}" fill="none" stroke="rgba(239,233,221,.16)" stroke-width="6"/>
      <circle id="ring${i}" cx="${R + 14}" cy="${R + 14}" r="${R}" fill="none" stroke="${C.accent}" stroke-width="8" stroke-linecap="round"
        stroke-dasharray="${CIRC.toFixed(1)}" stroke-dashoffset="0" transform="rotate(-90 ${R + 14} ${R + 14})"/>
    </svg>
    <p id="num${i}" class="abs serif" style="left:${CX - 150}px;top:${CY - 120}px;width:300px;height:240px;text-align:center;font-size:190px;line-height:240px;color:${C.boneText}">5</p>
    <div id="opts${i}" class="t" style="top:1050px">
      ${st.opts.map((o, k) => `<div class="opt serif" style="font-size:58px;line-height:1.3;color:${k >= st.bad ? C.emOnDark : C.boneText};opacity:0"><span>${o}</span>${k < st.bad ? '<span class="strike"></span>' : ""}</div>`).join("")}
    </div>
  </div>`;
    }
    const top = s.kind === "graph" ? 300 : st.top || 400;
    const g = s.kind === "graph" ? `
      <div class="graph" style="margin-top:56px;position:relative;width:${GRAPH.W}px;height:${GRAPH.H + 70}px">
        <p class="kicker g-l" style="position:absolute;left:0;top:-6px;font-size:20px;letter-spacing:.24em;color:${C.muted}">${st.graph?.y || (lang === "en" ? "Anxiety" : "Angustia")}</p>
        <p class="kicker g-l" style="position:absolute;right:0;top:-6px;font-size:18px;letter-spacing:.24em;color:${C.seam}">${st.graph?.tag || (lang === "en" ? "Schematic" : "Esquema")}</p>
        <svg class="abs" style="left:0;top:30px" width="${GRAPH.W}" height="${GRAPH.H + 10}" overflow="visible">
          <line class="g-ax" x1="0" y1="0" x2="0" y2="${GRAPH.H}" stroke="rgba(239,233,221,.35)" stroke-width="2"/>
          <line class="g-ax" x1="0" y1="${GRAPH.H}" x2="${GRAPH.W}" y2="${GRAPH.H}" stroke="rgba(239,233,221,.35)" stroke-width="2"/>
          <path id="gpath" d="${graph.d}" fill="none" stroke="${C.emOnDark}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"
            stroke-dasharray="${graph.total}" stroke-dashoffset="${graph.total}"/>
          ${graph.dips.map((dp, k) => `<circle class="gdot" cx="${dp.x.toFixed(1)}" cy="${dp.y.toFixed(1)}" r="11" fill="${C.boneText}" opacity="0"/>`).join("")}
        </svg>
        <p class="gdl serif" style="position:absolute;left:${(graph.dips[0].x - 20).toFixed(0)}px;top:${(30 + graph.dips[0].y + 22).toFixed(0)}px;font-style:italic;font-size:36px;color:${C.boneText};opacity:0">${st.graph?.dip || (lang === "en" ? "an answer" : "una respuesta")}</p>
        <p class="kicker g-l" style="position:absolute;right:0;top:${GRAPH.H + 46}px;font-size:20px;letter-spacing:.24em;color:${C.muted}">${st.graph?.x || (lang === "en" ? "Time" : "Tiempo")}</p>
      </div>` : "";
    return `
  <div id="S${i}" class="layer dark-em step" style="opacity:0">${stepBg(st, i)}
    <div class="t" style="top:${top}px">
      ${marker(s.n, st.label)}
      <p id="m${i}" class="serif main" style="margin-top:56px">${split(st.main)}</p>
      ${st.sub ? `<p id="u${i}" class="serif sub" style="margin-top:40px">${split(st.sub)}</p>` : ""}
      ${(st.notes || []).map((x, k) => `<p class="note serif" style="margin-top:${k ? 18 : 48}px;font-style:italic;font-size:62px;line-height:1.15;color:${C.emOnDark};opacity:0">${x}</p>`).join("")}
      ${g}
    </div>
  </div>`;
  };

  const closingHtml = cl.kind === "quote"
    ? spec.closing.lines.map((l) => `<p class="cl serif" style="font-style:italic;font-size:70px;line-height:1.2;color:${C.ink};opacity:0">${l}</p>`).join("")
    : spec.closing.lines.map((l, k) => `<p id="c${k}" class="serif" style="${k ? "margin-top:44px;" : ""}font-size:76px;line-height:1.14;color:${C.ink}">${split(l)}</p>`).join("");

  const bookHtml = () => `
    <div id="bk" class="abs persp" style="left:${520 - bkg.w / 2 + 16}px;top:220px;width:${bkg.w}px;height:${bkg.h}px">${bkg.html}</div>
    <div class="t" style="top:${220 + bkg.h + 64}px;text-align:center">
      <p id="e1" class="serif" style="font-style:italic;font-size:46px;line-height:1.25;color:${C.soft};opacity:0">${B.ledeBr}</p>
      <p id="e2" class="kicker" style="margin-top:32px;font-size:23px;letter-spacing:.24em;color:${C.muted};opacity:0">${spec.autor === false ? (lang === "en" ? "Available on Amazon" : "Disponible en Amazon") : `Daniel Tommasi · ${B.role}`}</p>
      <p id="e3" class="kicker" style="margin-top:14px;font-size:23px;letter-spacing:.24em;color:${C.muted};opacity:0">${spec.avail || (lang === "en" ? "Paperback · Kindle · Kindle Unlimited" : "Tapa blanda · Kindle · Kindle Unlimited")}</p>
      <p id="e4" class="serif" style="margin-top:56px;font-size:44px;line-height:1.2;color:${C.emOnDark};opacity:0">${spec.follow || (lang === "en" ? "Follow for more psychology of jealousy" : "Sígueme para más psicología de los celos")}</p>
    </div>`;

  // A typographic card for another author's book: no cover, no availability line.
  const endCardHtml = () => {
    const c = spec.endCard;
    return `
    <div class="t" style="left:110px;right:110px;top:470px;text-align:center">
      <p id="e1" class="kicker" style="font-size:24px;letter-spacing:.26em;color:${C.emOnDark};opacity:0">${c.kicker || (lang === "en" ? "The book" : "El libro")}</p>
      <div id="bk" style="opacity:0">
        <div class="abs" style="left:50%;top:44px;width:120px;height:2px;margin-left:-60px;background:${C.accent}"></div>
        <p class="serif" style="padding-top:96px;font-style:italic;font-size:${c.size || 96}px;line-height:1.06;color:${C.boneText}">${c.title}</p>
      </div>
      <p id="e2" class="kicker" style="margin-top:56px;font-size:25px;letter-spacing:.24em;color:${C.muted};opacity:0">${c.author} · ${c.year}</p>
      <p id="e3" class="serif" style="margin-top:44px;font-style:italic;font-size:46px;line-height:1.25;color:${C.soft};opacity:0">${c.note || ""}</p>
      <p id="e4" class="serif" style="margin-top:96px;font-size:44px;line-height:1.2;color:${C.emOnDark};opacity:0">${spec.follow || (lang === "en" ? "Follow for more psychology in books" : "Sígueme para más psicología en libros")}</p>
    </div>`;
  };

  const body = () => `
<style>
  .stage { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: ${C.navy}; }
  .layer { position: absolute; inset: 0; }
  .w { display: inline-block; opacity: 0; }
  .t { position: absolute; left: 90px; right: 150px; }
  .serif { font-family: "EB Garamond", "EB Garamond 12", serif; font-feature-settings: "lnum" 1; }
  .mk { display: flex; align-items: center; gap: 26px; }
  .mk-n { width: 84px; height: 84px; box-sizing: border-box; border: 3px solid ${C.accent}; border-radius: 50%;
          display: flex; align-items: center; justify-content: center; font-size: 50px; line-height: 1; color: ${C.boneText}; }
  .mk-l { font-size: 26px; letter-spacing: .26em; color: ${C.emOnDark}; }
  .main { font-size: 84px; line-height: 1.1; color: ${C.boneText}; }
  .sub { font-size: 60px; line-height: 1.18; color: ${C.soft}; }
  .opt { position: relative; display: block; margin: 0 auto; width: max-content; max-width: 840px; text-align: center; }
  .opt .strike { position: absolute; left: -8px; top: 54%; height: 4px; width: 0; background: ${C.accent}; border-radius: 2px; }
  .dark-em em { font-style: italic; color: ${C.emOnDark}; }
  .light-em em { font-style: italic; color: ${C.emOnLight}; }
</style>
<div class="stage">
  <div id="A" class="layer">
    <div id="img" class="abs" style="left:0;top:0;background:url(${A(spec.ill)}) center / 100% 100%"></div>
    <div id="shade" class="layer" style="background:${C.navy};opacity:0"></div>
    <div class="layer" style="background:linear-gradient(180deg, rgba(22,33,44,.95) 0%, rgba(22,33,44,.88) 34%, rgba(22,33,44,0) 56%)"></div>
    <div id="hook" class="t" style="top:230px">
      <p class="kicker" style="font-size:26px;letter-spacing:.26em;color:${C.emOnDark}">${spec.kicker || (lang === "en" ? "The psychology of jealousy" : "Psicología de los celos")}</p>
      <p class="serif" style="margin-top:30px;font-size:${spec.hookSize || 88}px;line-height:1.08;color:${C.boneText}">${spec.hook}</p>
    </div>
    <div id="sit" class="t dark-em" style="top:300px">
      <p id="s1" class="serif main">${split(spec.situation[0])}</p>
      <p id="s2" class="serif main" style="margin-top:40px">${split(spec.situation[1])}</p>
    </div>
  </div>
  ${spec.steps.map((st, i) => stepHtml(st, steps[i], i)).join("")}
  <div id="D" class="layer" style="background:${C.bone};clip-path:inset(100% 0 0 0)">
    <div class="noise" style="opacity:.10"></div>
    <div class="abs" style="left:96px;top:500px;width:1.5px;height:780px;background:${C.seam}"></div>
    <div class="abs" style="left:90.5px;top:874px;width:12px;height:12px;border-radius:50%;background:${C.accent}"></div>
    <div id="cbox" class="t light-em" style="left:150px;top:${spec.closing.top || 540}px;transform-origin:left center">
      ${closingHtml}
      <p id="src" class="kicker" style="margin-top:50px;font-size:22px;letter-spacing:.22em;color:${C.warm};opacity:0">${spec.closing.source}</p>
    </div>
  </div>
  <div id="E" class="layer dark" style="clip-path:inset(100% 0 0 0)">
    <div class="layer" style="background:radial-gradient(ellipse 620px 560px at 520px 660px, rgba(239,233,221,.11), rgba(0,0,0,0) 70%)"></div>
    ${spec.endCard ? endCardHtml() : bookHtml()}
  </div>
</div>
<script>
const TL = ${JSON.stringify(TL)};
const CIRC = ${CIRC.toFixed(3)};
window.scene = function (t) {
  const { seg, key, style, $, $$, words } = M;
  const loopIn = seg(t, TL.loop, TL.loop + 0.55, "inOut");
  const live = t < TL.loop;
  const ct = live ? t : 0;
  const S0 = TL.sit.b, CL = TL.cl.a;

  // The illustration as a camera: close, then open to the room, then a slow drift under the steps.
  const [zc, xc, yc] = TL.cam.close, [zo, xo, yo] = TL.cam.open;
  const z = key(ct, [[0, zc], [1.2, zc * 0.985], [4.3, zo, "inOut"], [S0, zo * 1.07, "linear"], [CL, zo * 1.22, "linear"]]);
  const fx = key(ct, [[0, xc], [1.2, xc], [4.3, xo, "inOut"]]);
  const fy = key(ct, [[0, yc], [1.2, yc - 0.005], [4.3, yo, "inOut"]]);
  let shake = 0;
  if (TL.buzz) for (const b of [0.1, 0.55]) if (ct >= b && ct < b + 0.3) shake = 6 * Math.sin(2 * Math.PI * 34 * (ct - b)) * (1 - (ct - b) / 0.3);
  const S = 1920 * z * Math.max(1, 0.5625 / TL.ar), W = S * TL.ar;
  let L = 540 - fx * W, Tp = 960 - fy * S;
  L = Math.min(0, Math.max(1080 - W, L)); Tp = Math.min(0, Math.max(1920 - S, Tp));
  const blur = live ? key(t, [[S0 - 0.2, 0], [S0 + 0.3, 8]]) : 0;
  style($("#img"), { width: W + "px", height: S + "px", transform: "translate(" + (L + shake) + "px," + Tp + "px)", filter: blur > 0.05 ? "blur(" + blur + "px)" : "none" });
  style($("#shade"), { opacity: live ? key(t, [[TL.hookEnd - 0.1, 0], [TL.hookEnd + 0.4, 0.3], [S0 - 0.2, 0.3], [S0 + 0.3, 0.84]]) : 0 });

  // Hook and situation.
  const hookOut = seg(t, TL.hookEnd - 0.15, TL.hookEnd + 0.2, "in");
  style($("#hook"), { opacity: live ? 1 - hookOut : loopIn, transform: "translateY(" + (live ? -40 * hookOut : 0) + "px)" });
  style($("#sit"), { opacity: live ? 1 - seg(t, S0 - 0.25, S0 + 0.05) : 0 });
  words("#s1", TL.sit.l1, TL.sit.p1 || 0.12, 0.32, 24);
  words("#s2", TL.sit.l2, TL.sit.p2 || 0.13, 0.32, 24);

  // Steps.
  TL.steps.forEach((s, i) => {
    const el = $("#S" + i);
    style(el, { opacity: seg(t, s.a, s.a + 0.25) * (1 - seg(t, s.b - 0.25, s.b)) });
    if (s.ar) {
      // The step's own image: a slow push-in over the whole step.
      const zs = 1 + 0.08 * seg(t, s.a, s.b + 0.3, "linear");
      const Ss = 1920 * zs * Math.max(1, 0.5625 / s.ar), Ws = Ss * s.ar;
      const Ls = Math.min(0, Math.max(1080 - Ws, 540 - s.focus[0] * Ws)), Ts = Math.min(0, Math.max(1920 - Ss, 960 - s.focus[1] * Ss));
      style($("#sb" + i), { width: Ws + "px", height: Ss + "px", transform: "translate(" + Ls + "px," + (Ts + s.drop) + "px)" });
    }
    const mk = el.querySelector(".mk");
    const p = seg(t, s.a + 0.1, s.a + 0.45, "outBack");
    style(mk, { opacity: Math.min(1, p * 1.4), transform: "scale(" + (0.82 + 0.18 * p) + ")", transformOrigin: "left center" });
    if (s.kind === "countdown") {
      words("#head" + i, s.head, s.ph || 0.09, 0.3, 20);
      $("#ring" + i).setAttribute("stroke-dashoffset", (CIRC * seg(t, s.tick0, s.tick0 + 5)).toFixed(2));
      const idx = Math.max(0, Math.min(4, Math.floor(t - s.tick0)));
      const local = t - s.tick0 - idx;
      $("#num" + i).textContent = String(5 - idx);
      style($("#num" + i), { opacity: seg(t, s.tick0 - 0.3, s.tick0), transform: "scale(" + (t >= s.tick0 ? key(local, [[0, 1.22], [0.24, 1, "out"]]) : 1) + ")" });
      $$("#opts" + i + " .opt").forEach((o, k) => {
        const at = s.tick0 + k;
        const q = seg(t, at, at + 0.3, "out");
        const st = o.querySelector(".strike");
        const sk = st ? seg(t, at + 0.5, at + 0.82, "inOut") : 0;
        style(o, { opacity: q * (1 - 0.58 * sk), transform: "translateX(" + (1 - q) * -34 + "px)" });
        if (st) st.style.width = "calc((100% + 16px) * " + sk + ")";
      });
      return;
    }
    words("#m" + i, s.main, s.pm || 0.11, 0.32, 24);
    if (s.sub) words("#u" + i, s.sub, s.pu || 0.09, 0.3, 20);
    el.querySelectorAll(".note").forEach((n, k) => {
      const q = seg(t, s.notes[k], s.notes[k] + 0.35, "out");
      style(n, { opacity: q, transform: "translateX(" + (1 - q) * -30 + "px)" });
    });
    if (s.kind === "graph") {
      const gp = seg(t, s.g0, s.g1, "linear");
      style(el.querySelector(".graph"), { opacity: seg(t, s.g0 - 0.5, s.g0) });
      $("#gpath").setAttribute("stroke-dashoffset", (TL.graph.total * (1 - gp)).toFixed(1));
      el.querySelectorAll(".gdot").forEach((d, k) => {
        const f = TL.graph.dips[k].f;
        const q = seg(gp, f, f + 0.05);
        d.setAttribute("opacity", q.toFixed(3));
        d.setAttribute("r", (11 + 8 * (1 - q) * (q > 0 ? 1 : 0)).toFixed(1));
      });
      style(el.querySelector(".gdl"), { opacity: seg(gp, TL.graph.dips[0].f + 0.02, TL.graph.dips[0].f + 0.1) });
    }
  });

  // The idea or the sentence of the chapter.
  const dIn = seg(t, CL, CL + 0.5, "inOut");
  style($("#D"), { clipPath: "inset(" + (1 - dIn) * 100 + "% 0 0 0)", opacity: t < TL.bk.a + 0.8 ? 1 : 0 });
  if (TL.cl.kind === "quote") {
    $$("#cbox .cl").forEach((el, k) => {
      const q = seg(t, TL.cl.lines[k], TL.cl.lines[k] + 0.4, "out");
      style(el, { opacity: q, transform: "translateY(" + (1 - q) * 24 + "px)" });
    });
  } else {
    TL.cl.lines.forEach((at, k) => words("#c" + k, at, TL.cl.pw || 0.08, 0.3, 20));
  }
  style($("#src"), { opacity: seg(t, TL.cl.src, TL.cl.src + 0.4) });
  style($("#cbox"), { transform: "scale(" + (1 + 0.02 * seg(t, CL + 0.5, TL.cl.b)) + ")" });

  // The book, then back to the first frame.
  const a = TL.bk.a;
  const eIn = seg(t, a, a + 0.5, "inOut");
  style($("#E"), { clipPath: "inset(" + (1 - eIn) * 100 + "% 0 0 0)", opacity: 1 - loopIn });
  if (TL.card) {
    style($("#e1"), { opacity: seg(t, a + 0.2, a + 0.5) });
    style($("#bk"), { opacity: seg(t, a + 0.35, a + 0.8), transform: "translateY(" + key(t, [[a + 0.35, 40], [a + 1.0, 0, "out"]]) + "px)" });
    ["#e2", "#e3", "#e4"].forEach((s, i) => style($(s), { opacity: seg(t, a + 0.9 + i * 0.25, a + 1.3 + i * 0.25) }));
  } else {
    style($("#bk"), { opacity: seg(t, a + 0.2, a + 0.6), transform: "translateY(" + key(t, [[a + 0.2, 150], [a + 1.05, 0, "out"]]) + "px)" });
    $("#bk .book").style.transform = "rotateY(" + key(t, [[a + 0.2, 42], [a + 1.2, 24, "out"]]) + "deg)";
    ["#e1", "#e2", "#e3", "#e4"].forEach((s, i) => style($(s), { opacity: seg(t, a + 0.8 + i * 0.22, a + 1.2 + i * 0.22) }));
  }
};
</script>`;

  let voice = null;
  if (voz) {
    mkdirSync(vdir, { recursive: true });
    writeFileSync(join(vdir, "segmentos.json"), JSON.stringify({ language: lang === "en" ? "English" : "Spanish", segments: segs }, null, 1) + "\n");
    voice = { pending, dir: vdir, cues: segs.map((sg) => ({ id: sg.id, at: vstart[sg.id], file: join(vdir, sg.id + ".wav") })) };
  }
  const bed = spec.fondo ? { file: join(ROOT, spec.fondo.file), gain: spec.fondo.gain ?? 0.22 } : null;
  return { id: spec.id, lang, duration, keys, sounds, music, body, voice, bed };
}
