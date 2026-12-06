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

// --- Original background music ------------------------------------------------------------
// A slow, warm bed: pad chords, a soft bass and a sparse piano-like arpeggio, through a small
// reverb. Everything is synthesized here, so the track is original and can be promoted.
const midi = (m) => 440 * 2 ** ((m - 69) / 12);
const CHORDS = [
  { bass: 38, pad: [53, 57, 60, 64], arp: [62, 65, 69, 72] }, // Dm9
  { bass: 46, pad: [53, 57, 62, 65], arp: [58, 62, 65, 69] }, // Bbmaj7
  { bass: 41, pad: [52, 57, 60, 64], arp: [60, 64, 65, 69] }, // Fmaj7
  { bass: 36, pad: [52, 55, 60, 62], arp: [60, 62, 64, 67] }, // Cadd9
];
const ARP = [[0, 0, 0.9], [1, 2, 0.6], [2, 1, 0.7], [3, 3, 0.55], [4, 0, 0.8], [5, 2, 0.6], [6, 3, 0.65], [7, 1, 0.5]];

function piano(bus, at, m, vel) {
  const f = midi(m), i0 = Math.round(at * SR), len = Math.round(3.2 * SR);
  for (let k = 1; k <= 6; k++) {
    const fk = k * f * Math.sqrt(1 + 0.0004 * k * k);
    if (fk > 5000) break;
    const a = vel / Math.pow(k, 1.3), tau = 1.7 / (0.6 + 0.4 * k);
    for (let i = 0; i < len && i0 + i < bus.length; i++) {
      const t = i / SR;
      bus[i0 + i] += a * Math.min(1, t / 0.004) * Math.exp(-t / tau) * Math.sin(2 * Math.PI * fk * t);
    }
  }
}

function sustained(bus, a, b, f, harm, att, rel, gain, detune = 0) {
  const i0 = Math.max(0, Math.round(a * SR)), i1 = Math.min(bus.length, Math.round((b + rel) * SR));
  for (let i = i0; i < i1; i++) {
    const t = i / SR, lt = t - a;
    const env = Math.min(1, lt / att) * (t > b ? Math.max(0, 1 - (t - b) / rel) : 1);
    let v = 0;
    for (const [k, amp] of harm) {
      v += amp * Math.sin(2 * Math.PI * k * f * (1 + detune) * t);
      if (detune) v += amp * Math.sin(2 * Math.PI * k * f * (1 - detune) * t + 1.3);
    }
    bus[i] += gain * env * v;
  }
}

function reverb(x, wet = 0.26) {
  const combs = [29.7, 37.1, 41.1, 43.7].map((ms) => ({ d: Math.round((ms / 1000) * SR), buf: null, i: 0 }));
  const out = new Float32Array(x.length);
  for (const c of combs) {
    const line = new Float32Array(c.d);
    for (let n = 0; n < x.length; n++) {
      const y = line[c.i];
      line[c.i] = x[n] + 0.8 * y;
      c.i = (c.i + 1) % c.d;
      out[n] += y / combs.length;
    }
  }
  for (const ms of [5.0, 1.7]) {
    const d = Math.round((ms / 1000) * SR), line = new Float32Array(d);
    let j = 0;
    for (let n = 0; n < out.length; n++) {
      const v = line[j], inp = out[n];
      const y = -0.7 * inp + v;
      line[j] = inp + 0.7 * y;
      j = (j + 1) % d;
      out[n] = y;
    }
  }
  for (let n = 0; n < x.length; n++) out[n] = (1 - wet) * x[n] + wet * 2.2 * out[n];
  return out;
}

// cue: { type: "music", at, end, beat0 (time of the first beat), thin: [[a, b], ...], gain }
VOICES.music = function (buf, at, { end, beat0 = 0.2, thin = [], gain = 0.16 } = {}) {
  const bus = new Float32Array(buf.length);
  const chordLen = 8; // beats of one second each
  const nChords = Math.ceil((end - beat0) / chordLen) + 1;
  const thinAt = (t) => {
    let g = 1;
    for (const [a, b] of thin) {
      const r = 0.4;
      if (t > a - r && t < b + r) g = Math.min(g, t < a ? 1 - 0.85 * (t - (a - r)) / r : t > b ? 0.15 + 0.85 * (t - b) / r : 0.15);
    }
    return g;
  };
  for (let c = -1; c < nChords; c++) {
    const ch = CHORDS[((c % 4) + 4) % 4];
    const a = beat0 + c * chordLen, b = a + chordLen;
    if (b < at) continue;
    for (const m of ch.pad) sustained(bus, a, b, midi(m), [[1, 1], [2, 0.28], [3, 0.1]], 1.6, 1.8, 0.05, 0.0012);
    sustained(bus, a, b, midi(ch.bass), [[1, 1], [2, 0.55], [3, 0.22]], 0.35, 1.2, 0.1);
    for (const [beat, idx, vel] of ARP) {
      const t = a + beat;
      if (t < at + 0.6 || t > end - 1.2) continue;
      const g = thinAt(t);
      if (g > 0.01) piano(bus, t, ch.arp[idx], 0.11 * vel * g);
    }
  }
  const wet = reverb(bus);
  const i0 = Math.round(at * SR), i1 = Math.min(buf.length, Math.round(end * SR));
  for (let i = i0; i < i1; i++) {
    const t = i / SR;
    const fade = Math.min(1, (t - at) / 1.2) * Math.min(1, (end - t) / 0.6);
    buf[i] += gain * 5 * fade * wet[i];
  }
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
