// Sonido original del video, sintetizado por código: vibración del teléfono, tic de reloj,
// golpe grave y barrido de aire. No usa grabaciones de terceros, así que no hay licencias que
// cuidar y TikTok lo trata como «sonido original», que se puede promocionar.
import { writeFileSync } from "node:fs";

const SR = 44100;

function noiseGen(seed = 1) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 31 - 1; };
}

const VOICES = {
  // A phone vibrating on a wooden table: motor hum with rattling harmonics.
  buzz(buf, at, { dur = 0.3, gain = 0.32 } = {}) {
    const n = noiseGen(7);
    const i0 = Math.round(at * SR), len = Math.round(dur * SR);
    for (let i = 0; i < len; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.015) * Math.min(1, (dur - t) / 0.04);
      const am = 0.62 + 0.38 * Math.sin(2 * Math.PI * 27 * t);
      const tone = Math.sin(2 * Math.PI * 168 * t) + 0.55 * Math.sin(2 * Math.PI * 336 * t + 0.6)
        + 0.32 * Math.sin(2 * Math.PI * 504 * t + 1.1) + 0.18 * n();
      buf[i0 + i] += gain * env * am * tone;
    }
  },
  // A clock tick: a very short click plus two decaying partials.
  tick(buf, at, { gain = 0.5 } = {}) {
    const n = noiseGen(3);
    const i0 = Math.round(at * SR), len = Math.round(0.09 * SR);
    let prev = 0;
    for (let i = 0; i < len; i++) {
      const t = i / SR;
      const w = n(), click = (w - prev) * Math.exp(-t / 0.0015); prev = w;
      const body = 0.7 * Math.sin(2 * Math.PI * 1850 * t) * Math.exp(-t / 0.008)
        + 0.45 * Math.sin(2 * Math.PI * 940 * t) * Math.exp(-t / 0.02);
      buf[i0 + i] += gain * (0.5 * click + body);
    }
  },
  // A low thud with a falling pitch, with a harmonic so phone speakers can play it.
  thud(buf, at, { gain = 0.62 } = {}) {
    const i0 = Math.round(at * SR), len = Math.round(0.5 * SR);
    let ph = 0;
    for (let i = 0; i < len; i++) {
      const t = i / SR;
      const f = 55 + 70 * Math.exp(-t / 0.05);
      ph += (2 * Math.PI * f) / SR;
      buf[i0 + i] += gain * Math.exp(-t / 0.13) * (Math.sin(ph) + 0.35 * Math.sin(2 * ph));
    }
  },
  // A soft swell of air: filtered noise whose brightness rises and falls.
  whoosh(buf, at, { dur = 0.75, gain = 0.3 } = {}) {
    const n = noiseGen(11);
    const i0 = Math.round(at * SR), len = Math.round(dur * SR);
    let lp = 0, lp2 = 0;
    for (let i = 0; i < len; i++) {
      const x = i / len;
      const bell = Math.sin(Math.PI * x) ** 2;
      const fc = 250 + 2600 * bell;
      const a = 1 - Math.exp((-2 * Math.PI * fc) / SR);
      lp += a * (n() - lp); lp2 += a * (lp - lp2);
      buf[i0 + i] += gain * 2.2 * bell * lp2;
    }
  },
};

export function renderAudio(cues, duration, out) {
  const buf = new Float32Array(Math.ceil((duration + 1) * SR));
  for (const c of cues) VOICES[c.type](buf, c.at, c);
  const len = Math.round(duration * SR);
  let peak = 0;
  for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(buf[i]));
  const norm = peak > 0 ? 0.7 / peak : 1;
  const pcm = Buffer.alloc(44 + len * 2);
  pcm.write("RIFF", 0); pcm.writeUInt32LE(36 + len * 2, 4); pcm.write("WAVE", 8);
  pcm.write("fmt ", 12); pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(1, 22);
  pcm.writeUInt32LE(SR, 24); pcm.writeUInt32LE(SR * 2, 28); pcm.writeUInt16LE(2, 32); pcm.writeUInt16LE(16, 34);
  pcm.write("data", 36); pcm.writeUInt32LE(len * 2, 40);
  for (let i = 0; i < len; i++) {
    const v = Math.max(-1, Math.min(1, buf[i] * norm));
    pcm.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  writeFileSync(out, pcm);
}
