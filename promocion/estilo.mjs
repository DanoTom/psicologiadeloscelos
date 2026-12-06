// Estilo compartido por las piezas (build_promo.mjs) y los videos (video/render_video.mjs):
// la paleta, las texturas y el libro real en 3D, los mismos del A+.
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const A = (p) => pathToFileURL(join(ROOT, p)).href;

export const C = {
  navy: "#16212C", bone: "#EFE9DD", boneText: "#F3EEE4", ink: "#181A1C", muted: "#A2B0BE",
  warm: "#5A544B", accent: "#CC6B49", seam: "#6B7E91", soft: "#D5DCE3",
  emOnDark: "#E39271", emOnLight: "#B0502C",
};
export const TEXTURE = A("design/assets/cover_bg_slate_texture.png");
export const NOISE = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")`;

export const css = (b) => `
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
export function book(w, rot = 24, small = false) {
  const h = Math.round((w * 8.5) / 5.5);
  const s = Math.round((w * 0.405) / 5.5);
  return {
    w, h,
    html: `<div class="book${small ? " sm" : ""}" style="width:${w}px;height:${h}px;transform:rotateY(${rot}deg)">
      <div class="spine" style="width:${s}px;left:${-s}px"></div><div class="front"></div></div>`,
  };
}
export const plain = (html) => html.replace(/<br>/g, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
export const words = (html) => plain(html).split(" ").length;
