// Video «¿Por qué sientes celos aunque tu pareja no haya hecho nada?» (capítulo 1), 35 s, 1080 × 1920.
//
// Versión didáctica de «Los cinco segundos»: la misma escena y el mismo cierre, pero el gancho es
// una pregunta que nombra los celos y la respuesta llega en tres pasos numerados, dichos sin
// metáforas. Cada frase sale del capítulo 1, y las dos opciones sanas, del capítulo 8.
//
// Guion visual:
//  0,0–4,0   Gancho: la pregunta, en pantalla desde el primer cuadro, sobre el teléfono que vibra.
//  4,0–8,4   La situación: «Su teléfono vibra sobre la mesa. Y sientes un vuelco en el estómago.»
//  8,4–13,4  1 · La alarma: el sobresalto no se elige.
// 13,4–19,8  2 · La historia: reaccionamos a lo que armamos alrededor del hecho.
// 19,8–26,6  3 · La elección: cuenta regresiva real de cinco segundos; lo que daña se tacha.
// 26,6–31,2  La idea del capítulo en una frase, sobre hueso.
// 31,2–34,4  El libro y la invitación a seguir la cuenta.
// 34,4–35,0  Vuelve al primer cuadro, para que el video se repita sin corte.
import { BOOK } from "../piezas.mjs";
import { A, C, book } from "../estilo.mjs";

export const id = "celos-sin-motivo";
export const lang = "es";
export const duration = 35.0;
export const keys = [0, 3.0, 7.6, 12.6, 18.9, 22.9, 25.9, 30.6, 33.6, 34.97];

const ILL = "aplus/src/ilustraciones/4_amar_sin_garantias.jpg";

const T = {
  kicker: "Psicología de los celos",
  h1: "¿Por qué sientes celos<br>aunque tu pareja<br>no haya hecho nada?",
  s1: "Su teléfono vibra<br>sobre la mesa.",
  s2: "Y sientes <em>un vuelco<br>en el estómago.</em>",
  st1: { label: "La alarma", main: "Ese primer sobresalto<br><em>no lo eliges.</em>", sub: "Es una alarma vieja,<br>anterior a las palabras." },
  st2: {
    label: "La historia", main: "Casi nunca reaccionamos al hecho.", sub: "Reaccionamos a la historia que armamos a su alrededor:",
    thoughts: ["«¿Quién le escribe a esta hora?»", "«¿Por qué no me lo contó?»"],
  },
  st3: { label: "La elección", head: "Lo que haces después,<br><em>sí</em> lo eliges." },
  // The first three are what the book calls maneuvers (cap. 1); the last two, what it proposes (cap. 8).
  opts: ["revisar su teléfono", "interrogar", "castigar con silencio", "hacer una pausa", "decirlo sin acusar"],
  c1: "La diferencia no está entre sentir celos o no sentirlos.",
  c2: "Está en lo que haces<br><em>cinco segundos después.</em>",
  source: "Capítulo 1 · El malentendido de los celos",
  follow: "Sígueme para más psicología de los celos",
  avail: "Tapa blanda · Kindle · Kindle Unlimited",
};

// Wrap every word in <span class="w"> so it can be revealed on its own; tags are kept.
const split = (html) => html.split(/(<[^>]+>)/).map((p) => (p.startsWith("<") ? p : p.replace(/[^\s]+/g, (w) => `<span class="w">${w}</span>`))).join("");

const TICKS = [21.2, 22.2, 23.2, 24.2, 25.2];

// Original music bed on a one-second beat that lands on the countdown ticks; the arpeggio steps
// back during the countdown so the ticks lead.
export const music = { beat0: 0.2, thin: [[21.0, 26.3]], gain: 0.2 };

export const sounds = [
  { type: "buzz", at: 0.1 }, { type: "buzz", at: 0.55 },
  { type: "whoosh", at: 3.85, gain: 0.2 },
  { type: "buzz", at: 4.45, gain: 0.26 },
  { type: "thud", at: 6.3 },
  { type: "whoosh", at: 8.2, gain: 0.2 },
  { type: "whoosh", at: 13.2, gain: 0.2 },
  { type: "whoosh", at: 19.6, gain: 0.2 },
  ...TICKS.map((at) => ({ type: "tick", at })),
  { type: "whoosh", at: 26.45 },
  { type: "whoosh", at: 31.05, gain: 0.22 },
  { type: "buzz", at: 34.55, gain: 0.18, dur: 0.22 },
];

const marker = (n, label) => `
  <div class="mk"><span class="mk-n serif">${n}</span><span class="kicker mk-l">${label}</span></div>`;

export function body() {
  const B = BOOK[lang];
  const bk = book(470, 24);
  const R = 165, CX = 510, CY = 790, CIRC = 2 * Math.PI * R;
  return `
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
    <div id="img" class="abs" style="left:0;top:0;background:url(${A(ILL)}) center / 100% 100%"></div>
    <div id="shade" class="layer" style="background:${C.navy};opacity:0"></div>
    <div id="grad" class="layer" style="background:linear-gradient(180deg, rgba(22,33,44,.95) 0%, rgba(22,33,44,.88) 34%, rgba(22,33,44,0) 56%)"></div>
    <div id="hook" class="t" style="top:230px">
      <p class="kicker" style="font-size:26px;letter-spacing:.26em;color:${C.emOnDark}">${T.kicker}</p>
      <p id="h1" class="serif" style="margin-top:30px;font-size:88px;line-height:1.08;color:${C.boneText}">${T.h1}</p>
    </div>
    <div id="sit" class="t dark-em" style="top:300px">
      <p id="s1" class="serif main">${split(T.s1)}</p>
      <p id="s2" class="serif main" style="margin-top:40px">${split(T.s2)}</p>
    </div>
  </div>

  <div id="S1" class="layer dark-em" style="opacity:0">
    <div class="t" style="top:420px">
      ${marker(1, T.st1.label)}
      <p id="m1" class="serif main" style="margin-top:56px">${split(T.st1.main)}</p>
      <p id="u1" class="serif sub" style="margin-top:44px">${split(T.st1.sub)}</p>
    </div>
  </div>

  <div id="S2" class="layer dark-em" style="opacity:0">
    <div class="t" style="top:340px">
      ${marker(2, T.st2.label)}
      <p id="m2" class="serif main" style="margin-top:56px">${split(T.st2.main)}</p>
      <p id="u2" class="serif sub" style="margin-top:44px">${split(T.st2.sub)}</p>
      ${T.st2.thoughts.map((x, i) => `<p class="th serif" style="margin-top:${i ? 18 : 48}px;font-style:italic;font-size:62px;line-height:1.15;color:${C.emOnDark};opacity:0">${x}</p>`).join("")}
    </div>
  </div>

  <div id="S3" class="layer dark-em" style="opacity:0">
    <div class="t" style="top:236px">${marker(3, T.st3.label)}</div>
    <p id="head" class="t serif" style="top:370px;text-align:center;font-size:74px;line-height:1.12;color:${C.boneText}">${split(T.st3.head)}</p>
    <svg class="abs" style="left:${CX - R - 14}px;top:${CY - R - 14}px" width="${2 * R + 28}" height="${2 * R + 28}">
      <circle cx="${R + 14}" cy="${R + 14}" r="${R}" fill="none" stroke="rgba(239,233,221,.16)" stroke-width="6"/>
      <circle id="ring" cx="${R + 14}" cy="${R + 14}" r="${R}" fill="none" stroke="${C.accent}" stroke-width="8" stroke-linecap="round"
        stroke-dasharray="${CIRC.toFixed(1)}" stroke-dashoffset="0" transform="rotate(-90 ${R + 14} ${R + 14})"/>
    </svg>
    <p id="num" class="abs serif" style="left:${CX - 150}px;top:${CY - 120}px;width:300px;height:240px;text-align:center;font-size:190px;line-height:240px;color:${C.boneText}">5</p>
    <div id="opts" class="t" style="top:1050px">
      ${T.opts.map((o, i) => `<div class="opt serif" style="font-size:58px;line-height:1.3;color:${i > 2 ? C.emOnDark : C.boneText};opacity:0"><span>${o}</span>${i < 3 ? '<span class="strike"></span>' : ""}</div>`).join("")}
    </div>
  </div>

  <div id="D" class="layer" style="background:${C.bone};clip-path:inset(100% 0 0 0)">
    <div class="noise" style="opacity:.10"></div>
    <div class="abs" style="left:96px;top:500px;width:1.5px;height:760px;background:${C.seam}"></div>
    <div class="abs" style="left:90.5px;top:874px;width:12px;height:12px;border-radius:50%;background:${C.accent}"></div>
    <div id="cbox" class="t light-em" style="left:150px;top:540px;transform-origin:left center">
      <p id="c1" class="serif" style="font-size:76px;line-height:1.14;color:${C.ink}">${split(T.c1)}</p>
      <p id="c2" class="serif" style="margin-top:44px;font-size:76px;line-height:1.14;color:${C.ink}">${split(T.c2)}</p>
      <p id="src" class="kicker" style="margin-top:50px;font-size:22px;letter-spacing:.22em;color:${C.warm};opacity:0">${T.source}</p>
    </div>
  </div>

  <div id="E" class="layer dark" style="clip-path:inset(100% 0 0 0)">
    <div class="layer" style="background:radial-gradient(ellipse 620px 560px at 520px 660px, rgba(239,233,221,.11), rgba(0,0,0,0) 70%)"></div>
    <div id="bk" class="abs persp" style="left:${520 - bk.w / 2 + 16}px;top:220px;width:${bk.w}px;height:${bk.h}px">${bk.html}</div>
    <div class="t" style="top:${220 + bk.h + 64}px;text-align:center">
      <p id="e1" class="serif" style="font-style:italic;font-size:46px;line-height:1.25;color:${C.soft};opacity:0">${B.ledeBr}</p>
      <p id="e2" class="kicker" style="margin-top:32px;font-size:23px;letter-spacing:.24em;color:${C.muted};opacity:0">Daniel Tommasi · ${B.role}</p>
      <p id="e3" class="kicker" style="margin-top:14px;font-size:23px;letter-spacing:.24em;color:${C.muted};opacity:0">${T.avail}</p>
      <p id="e4" class="serif" style="margin-top:56px;font-size:44px;line-height:1.2;color:${C.emOnDark};opacity:0">${T.follow}</p>
    </div>
  </div>
</div>
<script>
const CIRC = ${CIRC.toFixed(3)};
const TICKS = ${JSON.stringify(TICKS)};
window.scene = function (t) {
  const { seg, key, style, $, $$, words } = M;
  const loopIn = seg(t, 34.4, 34.95, "inOut");
  const live = t < 34.4;
  const ct = live ? t : 0;

  // A · the illustration as a camera: close on the phone, open to the room, then a slow drift.
  const z = key(ct, [[0, 1.62], [1.2, 1.59], [4.3, 1.0, "inOut"], [8.4, 1.07, "linear"], [26.6, 1.22, "linear"]]);
  const fx = key(ct, [[0, 0.6], [1.2, 0.6], [4.3, 0.55, "inOut"]]);
  const fy = key(ct, [[0, 0.86], [1.2, 0.855], [4.3, 0.62, "inOut"]]);
  let shake = 0;
  for (const [b, a] of [[0.1, 6], [0.55, 6], [4.45, 4]]) if (ct >= b && ct < b + 0.3) shake = a * Math.sin(2 * Math.PI * 34 * (ct - b)) * (1 - (ct - b) / 0.3);
  const S = 1920 * z;
  let L = 540 - fx * S, Tp = 1180 - fy * S;
  L = Math.min(0, Math.max(1080 - S, L)); Tp = Math.min(0, Math.max(1920 - S, Tp));
  const blur = live ? key(t, [[8.2, 0], [8.7, 8]]) : 0;
  style($("#img"), { width: S + "px", height: S + "px", transform: "translate(" + (L + shake) + "px," + Tp + "px)", filter: blur > 0.05 ? "blur(" + blur + "px)" : "none" });
  style($("#shade"), { opacity: live ? key(t, [[3.9, 0], [4.4, 0.3], [8.2, 0.3], [8.7, 0.84]]) : 0 });

  // Hook, readable from the first frame; the situation replaces it word by word.
  const hookOut = seg(t, 3.85, 4.2, "in");
  style($("#hook"), { opacity: live ? 1 - hookOut : loopIn, transform: "translateY(" + (live ? -40 * hookOut : 0) + "px)" });
  style($("#sit"), { opacity: live ? 1 - seg(t, 8.15, 8.45) : 0 });
  words("#s1", 4.2, 0.12, 0.32, 24);
  words("#s2", 5.9, 0.13, 0.32, 24);

  // Steps 1 and 2.
  const step = (sel, a, b) => {
    style($(sel), { opacity: seg(t, a, a + 0.25) * (1 - seg(t, b - 0.25, b)) });
    const mk = $(sel + " .mk");
    const p = seg(t, a + 0.1, a + 0.45, "outBack");
    style(mk, { opacity: Math.min(1, p * 1.4), transform: "scale(" + (0.82 + 0.18 * p) + ")", transformOrigin: "left center" });
  };
  step("#S1", 8.4, 13.4);
  words("#m1", 8.75, 0.11, 0.32, 24);
  words("#u1", 10.3, 0.1, 0.32, 20);
  step("#S2", 13.4, 19.8);
  words("#m2", 13.75, 0.11, 0.32, 24);
  words("#u2", 15.1, 0.09, 0.3, 20);
  $$("#S2 .th").forEach((el, i) => {
    const p = seg(t, 16.7 + i * 1.1, 17.05 + i * 1.1, "out");
    style(el, { opacity: p, transform: "translateX(" + (1 - p) * -30 + "px)" });
  });

  // Step 3 · five real seconds.
  step("#S3", 19.8, 26.6);
  words("#head", 20.0, 0.09, 0.3, 20);
  $("#ring").setAttribute("stroke-dashoffset", (CIRC * seg(t, TICKS[0], TICKS[0] + 5)).toFixed(2));
  const idx = Math.max(0, Math.min(4, Math.floor(t - TICKS[0])));
  const local = t - TICKS[0] - idx;
  $("#num").textContent = String(5 - idx);
  style($("#num"), { opacity: seg(t, 20.9, 21.2), transform: "scale(" + (t >= TICKS[0] ? key(local, [[0, 1.22], [0.24, 1, "out"]]) : 1) + ")" });
  $$("#opts .opt").forEach((el, i) => {
    const at = TICKS[0] + i;
    const p = seg(t, at, at + 0.3, "out");
    const s = i < 3 ? seg(t, at + 0.5, at + 0.82, "inOut") : 0;
    style(el, { opacity: p * (1 - 0.58 * s), transform: "translateX(" + (1 - p) * -34 + "px)" });
    const st = el.querySelector(".strike");
    if (st) st.style.width = "calc((100% + 16px) * " + s + ")";
  });

  // D · the idea of the chapter in one sentence.
  const dIn = seg(t, 26.6, 27.1, "inOut");
  style($("#D"), { clipPath: "inset(" + (1 - dIn) * 100 + "% 0 0 0)", opacity: t < 32.0 ? 1 : 0 });
  words("#c1", 27.2, 0.08, 0.3, 20);
  words("#c2", 28.6, 0.1, 0.32, 20);
  style($("#src"), { opacity: seg(t, 29.6, 30.0) });
  style($("#cbox"), { transform: "scale(" + (1 + 0.02 * seg(t, 27.1, 31.2)) + ")" });

  // E · the book, then back to the first frame.
  const eIn = seg(t, 31.2, 31.7, "inOut");
  style($("#E"), { clipPath: "inset(" + (1 - eIn) * 100 + "% 0 0 0)", opacity: 1 - loopIn });
  style($("#bk"), { opacity: seg(t, 31.4, 31.8), transform: "translateY(" + key(t, [[31.4, 150], [32.25, 0, "out"]]) + "px)" });
  $("#bk .book").style.transform = "rotateY(" + key(t, [[31.4, 42], [32.4, 24, "out"]]) + "deg)";
  ["#e1", "#e2", "#e3", "#e4"].forEach((s, i) => style($(s), { opacity: seg(t, 32.0 + i * 0.22, 32.4 + i * 0.22) }));
};
</script>`;
}
