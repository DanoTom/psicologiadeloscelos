// Video «Los cinco segundos» (capítulo 1), 21 s, 1080 × 1920.
//
// Guion visual:
//  0,0–4,4  Gancho. Primer plano del teléfono boca abajo, que vibra dos veces. El texto ya está
//           en pantalla desde el primer cuadro; la cámara se abre a la habitación.
//  4,4–8,0  La escena se oscurece. «El vuelco en el estómago no lo elegiste. Nadie elige eso.»
//  8,0–13,4 Cuenta regresiva real de cinco segundos, con un tic por segundo. Cada segundo aparece
//           algo que se puede hacer: lo que daña se tacha y queda lo que el libro propone.
// 13,4–17,4 La frase textual del libro, sobre hueso.
// 17,4–20,4 El libro.
// 20,4–21,0 Vuelve al primer cuadro, para que el video se repita sin corte.
import { BOOK } from "../piezas.mjs";
import { A, C, TEXTURE, book } from "../estilo.mjs";

export const id = "cinco-segundos";
export const lang = "es";
export const duration = 21.0;

const ILL = "aplus/src/ilustraciones/4_amar_sin_garantias.jpg";

const T = {
  h1: "Deja el teléfono<br>boca abajo.",
  h2: "En cinco segundos ya escribiste <em>la novela entera.</em>",
  b1: "El vuelco en el estómago no lo elegiste.",
  b2: "<em>Nadie elige eso.</em>",
  head: "Lo que viene después,<br><em>sí</em> se elige.",
  opts: ["revisar su teléfono", "interrogar", "enfriarte como castigo", "notar el sobresalto", "volver a mirar a quien está enfrente"],
  quote: ["La frontera real", "pasa entre el sobresalto", "involuntario y lo que", "uno hace", "<em>cinco segundos después.</em>"],
  source: "Capítulo 1 · El malentendido de los celos",
};

// Wrap every word in <span class="w"> so it can be revealed on its own; tags are kept.
const split = (html) => html.split(/(<[^>]+>)/).map((p) => (p.startsWith("<") ? p : p.replace(/[^\s]+/g, (w) => `<span class="w">${w}</span>`))).join("");

export const sounds = [
  { type: "buzz", at: 0.1 }, { type: "buzz", at: 0.55 },
  { type: "whoosh", at: 4.3, gain: 0.22 },
  { type: "thud", at: 6.6 },
  ...[8.4, 9.4, 10.4, 11.4, 12.4].map((at) => ({ type: "tick", at })),
  { type: "whoosh", at: 13.25 },
  { type: "whoosh", at: 17.25, gain: 0.22 },
  { type: "buzz", at: 20.55, gain: 0.18, dur: 0.22 },
];

export function body() {
  const B = BOOK[lang];
  const bk = book(500, 24);
  const R = 190, CIRC = 2 * Math.PI * R;
  return `
<style>
  .stage { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: ${C.navy}; }
  .layer { position: absolute; inset: 0; }
  .w { display: inline-block; opacity: 0; }
  .t { position: absolute; left: 90px; right: 150px; }
  .serif { font-family: "EB Garamond", "EB Garamond 12", serif; }
  .opt { position: relative; display: block; margin: 0 auto; width: max-content; max-width: 840px; text-align: center; }
  .opt .strike { position: absolute; left: -8px; top: 54%; height: 4px; width: 0; background: ${C.accent}; border-radius: 2px; }
</style>
<div class="stage">
  <div id="A" class="layer">
    <div id="img" class="abs" style="left:0;top:0;background:url(${A(ILL)}) center / 100% 100%"></div>
    <div id="shade" class="layer" style="background:${C.navy};opacity:0"></div>
    <div class="layer" style="background:linear-gradient(180deg, rgba(22,33,44,.94) 0%, rgba(22,33,44,.86) 30%, rgba(22,33,44,0) 52%)"></div>
    <div id="hook" class="t" style="top:210px">
      <p id="h1" class="serif" style="font-size:92px;line-height:1.06;color:${C.boneText}">${T.h1}</p>
      <p id="h2" class="serif dark-em" style="margin-top:26px;font-size:76px;line-height:1.1;color:${C.boneText}">${split(T.h2)}</p>
    </div>
  </div>

  <div id="B" class="layer dark-em" style="opacity:0">
    <div class="t" style="top:560px">
      <p id="b1" class="serif" style="font-size:88px;line-height:1.1;color:${C.boneText}">${split(T.b1)}</p>
      <p id="b2" class="serif" style="margin-top:46px;font-size:108px;line-height:1;color:${C.boneText};transform-origin:left center;opacity:0">${T.b2}</p>
    </div>
  </div>

  <div id="C" class="layer dark-em" style="opacity:0">
    <p id="head" class="t serif" style="top:290px;text-align:center;font-size:70px;line-height:1.12;color:${C.boneText}">${split(T.head)}</p>
    <svg class="abs" style="left:${510 - R - 14}px;top:${760 - R - 14}px" width="${2 * R + 28}" height="${2 * R + 28}">
      <circle cx="${R + 14}" cy="${R + 14}" r="${R}" fill="none" stroke="rgba(239,233,221,.16)" stroke-width="6"/>
      <circle id="ring" cx="${R + 14}" cy="${R + 14}" r="${R}" fill="none" stroke="${C.accent}" stroke-width="8" stroke-linecap="round"
        stroke-dasharray="${CIRC.toFixed(1)}" stroke-dashoffset="0" transform="rotate(-90 ${R + 14} ${R + 14})"/>
    </svg>
    <p id="num" class="abs serif" style="left:${510 - 150}px;top:${760 - 130}px;width:300px;height:260px;text-align:center;font-size:230px;line-height:260px;color:${C.boneText}">5</p>
    <div id="opts" class="t" style="top:1030px">
      ${T.opts.map((o, i) => `<div class="opt serif" style="font-size:${i === 4 ? 50 : 56}px;line-height:1.34;color:${i === 4 ? C.emOnDark : C.boneText};opacity:0"><span>${o}</span>${i < 3 ? '<span class="strike"></span>' : ""}</div>`).join("")}
    </div>
  </div>

  <div id="D" class="layer" style="background:${C.bone};clip-path:inset(100% 0 0 0)">
    <div class="noise" style="opacity:.10"></div>
    <div class="abs" style="left:96px;top:520px;width:1.5px;height:720px;background:${C.seam}"></div>
    <div class="abs" style="left:90.5px;top:874px;width:12px;height:12px;border-radius:50%;background:${C.accent}"></div>
    <div id="qbox" class="t light-em" style="left:150px;top:560px;transform-origin:left center">
      ${T.quote.map((l) => `<p class="ql serif" style="font-style:italic;font-size:76px;line-height:1.2;color:${C.ink};opacity:0">${l}</p>`).join("")}
      <p id="src" class="kicker" style="margin-top:44px;font-size:22px;letter-spacing:.22em;color:${C.warm};opacity:0">${T.source}</p>
    </div>
  </div>

  <div id="E" class="layer dark" style="clip-path:inset(100% 0 0 0)">
    <div class="layer" style="background:radial-gradient(ellipse 620px 560px at 520px 700px, rgba(239,233,221,.11), rgba(0,0,0,0) 70%)"></div>
    <div id="bk" class="abs persp" style="left:${520 - bk.w / 2 + 16}px;top:250px;width:${bk.w}px;height:${bk.h}px">${bk.html}</div>
    <div class="t" style="top:${250 + bk.h + 70}px;text-align:center">
      <p id="e1" class="serif" style="font-style:italic;font-size:46px;line-height:1.25;color:${C.soft};opacity:0">${B.ledeBr}</p>
      <p id="e2" class="kicker" style="margin-top:34px;font-size:23px;letter-spacing:.24em;color:${C.muted};opacity:0">Daniel Tommasi · ${B.role}</p>
      <p id="e3" class="kicker" style="margin-top:14px;font-size:23px;letter-spacing:.24em;color:${C.muted};opacity:0">${B.availability}</p>
    </div>
  </div>
</div>
<style>
  .dark-em em { font-style: italic; color: ${C.emOnDark}; }
  .light-em em { font-style: italic; color: ${C.emOnLight}; }
</style>
<script>
const CIRC = ${CIRC.toFixed(3)};
window.scene = function (t) {
  const { seg, key, style, $, $$, words } = M;
  const loopIn = seg(t, 20.4, 20.95, "inOut");
  const ct = t >= 20.4 ? 0 : t;

  // A · the illustration as a camera move: close on the phone, then open to the room.
  const z = key(ct, [[0, 1.62], [1.1, 1.59], [4.7, 1.0, "inOut"]]);
  const fx = key(ct, [[0, 0.6], [1.1, 0.6], [4.7, 0.55, "inOut"]]);
  const fy = key(ct, [[0, 0.86], [1.1, 0.855], [4.7, 0.62, "inOut"]]);
  let shake = 0;
  for (const b of [0.1, 0.55]) if (ct >= b && ct < b + 0.3) shake = 6 * Math.sin(2 * Math.PI * 34 * (ct - b)) * (1 - (ct - b) / 0.3);
  const S = 1920 * z;
  let L = 540 - fx * S, Tp = 1180 - fy * S;
  L = Math.min(0, Math.max(1080 - S, L)); Tp = Math.min(0, Math.max(1920 - S, Tp));
  const blur = t < 20.4 ? key(t, [[4.4, 0], [5.0, 7]]) : 0;
  style($("#img"), { width: S + "px", height: S + "px", transform: "translate(" + (L + shake) + "px," + Tp + "px)", filter: blur > 0.05 ? "blur(" + blur + "px)" : "none" });
  style($("#shade"), { opacity: t < 20.4 ? key(t, [[4.4, 0], [5.0, 0.84]]) : 0 });
  const hookOut = seg(t, 4.4, 4.8, "in");
  style($("#h1"), { opacity: t < 20.4 ? 1 - hookOut : loopIn, transform: "translateY(" + (t < 20.4 ? -40 * hookOut : 0) + "px)" });
  style($("#h2"), { opacity: t < 20.4 ? 1 - hookOut : 0, transform: "translateY(" + (-40 * hookOut) + "px)" });
  words("#h2", 1.45, 0.15, 0.34, 24);

  // B · what nobody chooses.
  style($("#B"), { opacity: seg(t, 4.75, 4.9) * (1 - seg(t, 7.85, 8.15)) });
  words("#b1", 4.95, 0.11, 0.34, 26);
  style($("#b2"), { opacity: seg(t, 6.6, 6.85, "out"), transform: "scale(" + key(t, [[6.6, 1.18], [7.05, 1, "out"]]) + ")" });

  // C · five real seconds.
  style($("#C"), { opacity: seg(t, 8.0, 8.25) * (1 - seg(t, 13.35, 13.7)) });
  words("#head", 8.0, 0.09, 0.3, 20);
  $("#ring").setAttribute("stroke-dashoffset", (CIRC * seg(t, 8.4, 13.4)).toFixed(2));
  const idx = Math.max(0, Math.min(4, Math.floor(t - 8.4)));
  const local = t - 8.4 - idx;
  $("#num").textContent = String(5 - idx);
  style($("#num"), { opacity: seg(t, 8.1, 8.4), transform: "scale(" + (t >= 8.4 ? key(local, [[0, 1.22], [0.24, 1, "out"]]) : 1) + ")" });
  $$("#opts .opt").forEach((el, i) => {
    const at = 8.4 + i;
    const p = seg(t, at, at + 0.3, "out");
    const s = i < 3 ? seg(t, at + 0.5, at + 0.82, "inOut") : 0;
    style(el, { opacity: p * (1 - 0.58 * s), transform: "translateX(" + (1 - p) * -34 + "px)" });
    const st = el.querySelector(".strike");
    if (st) st.style.width = "calc((100% + 16px) * " + s + ")";
  });

  // D · the sentence from the book.
  const dIn = seg(t, 13.4, 13.9, "inOut");
  style($("#D"), { clipPath: "inset(" + (1 - dIn) * 100 + "% 0 0 0)", opacity: t < 18.2 ? 1 : 0 });
  $$("#qbox .ql").forEach((el, i) => {
    const p = seg(t, 13.95 + i * 0.4, 14.35 + i * 0.4, "out");
    style(el, { opacity: p, transform: "translateY(" + (1 - p) * 24 + "px)" });
  });
  style($("#src"), { opacity: seg(t, 16.1, 16.5) });
  style($("#qbox"), { transform: "scale(" + (1 + 0.025 * seg(t, 13.9, 17.4)) + ")" });

  // E · the book, then back to the first frame.
  const eIn = seg(t, 17.4, 17.9, "inOut");
  style($("#E"), { clipPath: "inset(" + (1 - eIn) * 100 + "% 0 0 0)", opacity: 1 - loopIn });
  style($("#bk"), { opacity: seg(t, 17.6, 18.0), transform: "translateY(" + key(t, [[17.6, 150], [18.45, 0, "out"]]) + "px)" });
  $("#bk .book").style.transform = "rotateY(" + key(t, [[17.6, 42], [18.6, 24, "out"]]) + "deg)";
  ["#e1", "#e2", "#e3"].forEach((s, i) => style($(s), { opacity: seg(t, 18.3 + i * 0.22, 18.7 + i * 0.22) }));
};
</script>`;
}
