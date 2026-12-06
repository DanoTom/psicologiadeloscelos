// Motor de animación mínimo, sin dependencias, que corre dentro de la página.
// La composición define scene(t), que fija el estado de cada elemento para el segundo t, y el
// renderizador llama window.__seek(t) cuadro por cuadro. Es el mismo método de HyperFrames
// (una línea de tiempo que se puede posicionar en cualquier instante, Chrome sin pantalla y
// FFmpeg): cada cuadro depende solo de t, así que el video sale idéntico cada vez.
(function () {
  const clamp01 = (x) => Math.max(0, Math.min(1, x));
  const ease = {
    linear: (x) => x,
    in: (x) => x * x * x,
    out: (x) => 1 - Math.pow(1 - x, 3),
    inOut: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
    outBack: (x) => { const c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); },
    outExpo: (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x)),
  };
  // Progress from 0 to 1 between a and b.
  const seg = (t, a, b, e = "linear") => ease[e](clamp01((t - a) / (b - a)));
  // Keyframes: [[t0, v0], [t1, v1, "ease"], ...]; the ease of a key shapes the segment that ends there.
  function key(t, keys) {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      const [t1, v1, e] = keys[i];
      const [t0, v0] = keys[i - 1];
      if (t <= t1) return v0 + (v1 - v0) * ease[e || "inOut"]((t - t0) / (t1 - t0));
    }
    return keys[keys.length - 1][1];
  }
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const style = (el, o) => { for (const k in o) el.style[k] = o[k]; };
  // Reveal a run of words one after another: each fades in and rises over `d` seconds.
  function words(sel, start, stagger = 0.14, d = 0.32, rise = 22) {
    $$(sel + " .w").forEach((w, i) => {
      const p = seg(window.__t, start + i * stagger, start + i * stagger + d, "out");
      style(w, { opacity: p, transform: `translateY(${(1 - p) * rise}px)` });
    });
  }
  window.M = { clamp01, ease, seg, key, $, $$, style, words };
  window.__seek = (t) => { window.__t = t; window.scene(t); };
})();
