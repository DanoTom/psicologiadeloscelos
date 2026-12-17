// Los dos videos narrados del 17 de diciembre, en español y en inglés: voz en off (Qwen3-TTS, ver
// narrar.py), música suave de fondo y, a pedido de Daniel, sin su nombre: solo el título del libro y que
// está en Amazon (`autor: false`).
//
// 1. El pañuelo de Otelo (capítulo 1): por qué un detalle mínimo te convence de que te engañan. Cierra con la frase
//    textual del capítulo («No inventa el pañuelo. Inventa el crimen entero a partir del pañuelo.»).
// 2. La mirada de otro (capítulo 2): El curioso impertinente de Cervantes y el deseo triangular de
//    Girard. El cierre resume con otras palabras la imagen del reflector del capítulo; no lleva comillas.
//
// Imágenes: si están las propias (promocion/tiktok/es/imagenes/otelo_1…4 y mirada_1…4), una por
// momento; si no, una ilustración del libro. Música: promocion/video/musica/fondo_suave.mp3, si existe.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "../estilo.mjs";

const img = (base, n) => ["png", "jpg", "jpeg", "webp"].map((x) => `promocion/tiktok/es/imagenes/${base}_${n}.${x}`).find((p) => existsSync(join(ROOT, p)));
const own = (base) => [1, 2, 3, 4].every((n) => img(base, n));
const step = (base, n, extra = {}) => (own(base) ? { ill: img(base, n), ...extra } : {});
const MUSICA = "promocion/video/musica/fondo_suave.mp3";
const common = { voz: true, autor: false, ...(existsSync(join(ROOT, MUSICA)) && { fondo: { file: MUSICA, gain: 0.2 } }) };

const otelo = {
  ...common,
  ill: own("otelo") ? img("otelo", 1) : "aplus/src/ilustraciones/4_amar_sin_garantias.jpg",
  cam: own("otelo") ? { close: [1.6, 0.5, 0.66], open: [1.0, 0.5, 0.5] } : { close: [1.6, 0.62, 0.8], open: [1.0, 0.6, 0.5] },
};
const mirada = {
  ...common,
  ill: own("mirada") ? img("mirada", 1) : "aplus/src/ilustraciones/1_nunca_somos_dos.jpg",
  cam: own("mirada") ? { close: [1.6, 0.64, 0.64], open: [1.0, 0.5, 0.5] } : { close: [1.5, 0.86, 0.6], open: [1.0, 0.6, 0.5] },
};

export const specs = {
  "panuelo-de-otelo": {
    ...otelo, id: "panuelo-de-otelo", lang: "es",
    hook: "¿Por qué un detalle<br>mínimo te convence<br><em>de que te engañan?</em>",
    situation: ["Un mensaje que tarda.<br>Una sonrisa a un extraño.", "Shakespeare lo explicó<br><em>hace más de cuatro siglos.</em>"],
    steps: [
      { label: "La certeza imposible", main: "Otelo exige ver la traición<br><em>con sus propios ojos.</em>", sub: "Pero la fidelidad de otra persona no se ve. Nadie puede mostrarla.", ...step("otelo", 2) },
      { label: "El hueco", main: "Y cualquier resto<br><em>llena el hueco.</em>", sub: "En Otelo, un pañuelo caído al suelo.", ...step("otelo", 3) },
      { label: "El detalle real", main: "El detalle existe.<br><em>El crimen, no.</em>", sub: "Freud lo notó: el celoso ve gestos reales y los arranca de su contexto.", ...step("otelo", 4) },
    ],
    closing: { kind: "quote", lines: ["«No inventa", "el pañuelo.", "Inventa el crimen entero", "<em>a partir del pañuelo.»</em>"], source: "Capítulo 1 · El malentendido de los celos", top: 560 },
  },
  "othellos-handkerchief": {
    ...otelo, id: "othellos-handkerchief", lang: "en",
    hook: "Why does a tiny detail<br>feel like <em>proof?</em>",
    situation: ["A text that takes<br>too long.<br>A smile at a stranger.", "Shakespeare explained<br>why it <em>feels like proof.</em>"],
    steps: [
      { label: "Impossible proof", main: "Othello demands to see it<br><em>with his own eyes.</em>", sub: "But another person’s fidelity can’t be seen. Nobody can show it.", ...step("otelo", 2) },
      { label: "The gap", main: "So any scrap<br><em>fills the gap.</em>", sub: "In Othello, a handkerchief dropped on the floor.", ...step("otelo", 3) },
      { label: "The real detail", main: "The detail is real.<br><em>The crime is not.</em>", sub: "Freud noticed it: jealous people see real gestures and tear them out of context.", ...step("otelo", 4) },
    ],
    closing: { kind: "quote", lines: ["“They don’t invent", "the handkerchief.", "They invent the entire crime", "<em>out of the handkerchief.”</em>"], source: "Chapter 1 · The Misunderstanding of Jealousy", top: 560 },
  },
  "la-mirada-de-otro": {
    ...mirada, id: "la-mirada-de-otro", lang: "es",
    hook: "¿Por qué tu pareja<br>te atrae más<br><em>cuando alguien más<br>la mira?</em>",
    situation: ["En una fiesta,<br>alguien la mira<br>con interés.", "Y de pronto,<br><em>brilla más.</em>"],
    steps: [
      { label: "Un experimento de 1605", main: "Un marido le pide<br>a su mejor amigo<br><em>que intente seducir<br>a su esposa.</em>", sub: "Cervantes lo cuenta en el Quijote. Él dice que es para comprobar si ella le es fiel.", ...step("mirada", 2) },
      { label: "Lo que buscaba", main: "En el fondo,<br>no buscaba eso.<br><em>Buscaba el deseo de otro.</em>", sub: "Necesitaba que otro la deseara para creer que ella valía la pena.", ...step("mirada", 3) },
      { label: "El triángulo", main: "Casi nunca deseamos<br><em>en línea recta.</em>", sub: "René Girard lo mostró: deseamos a través de un tercero, cuya mirada confirma lo que vale.", ...step("mirada", 4) },
    ],
    closing: { kind: "idea", lines: ["La mirada de otro<br>es un reflector.", "Ilumina lo que la rutina<br><em>dejó en penumbra.</em>"], source: "Capítulo 2 · Nunca somos dos" },
  },
  "someone-elses-gaze": {
    ...mirada, id: "someone-elses-gaze", lang: "en",
    hook: "Why does your partner<br>seem more attractive<br><em>when someone else<br>is looking?</em>",
    situation: ["At a party,<br>someone looks at them<br>with interest.", "And suddenly,<br><em>they shine brighter.</em>"],
    steps: [
      { label: "An experiment from 1605", main: "A husband asks<br>his best friend<br><em>to seduce his wife.</em>", sub: "Cervantes tells it in Don Quixote. He says it’s to find out if she’s faithful.", ...step("mirada", 2) },
      { label: "What he was after", main: "Deep down,<br>that wasn’t it.<br><em>He wanted someone<br>else’s desire.</em>", sub: "He needed another man to want her before he could believe she was worth it.", ...step("mirada", 3) },
      { label: "The triangle", main: "We almost never desire<br><em>in a straight line.</em>", sub: "René Girard showed it: we desire through a third person, whose gaze confirms what something is worth.", ...step("mirada", 4) },
    ],
    closing: { kind: "idea", lines: ["Someone else’s gaze<br>is a spotlight.", "It lights up what routine<br><em>left in the shadows.</em>"], source: "Chapter 2 · Never Just Two" },
  },
};
