// Los narrados de la semana del 28 de diciembre, en español y en inglés, con el formato que aprobó Daniel
// el 17 de diciembre: voz en off (Qwen3-TTS, voz A1, ver narrar.py), música suave de fondo y sin su
// nombre (`autor: false`).
//
// 1. Cuanto más preguntas, más se cierra (capítulo 4, «El baile que multiplica la sospecha»): el
//    circuito entre apego ansioso y evitativo. Cierra con la frase textual del capítulo («Cuanto más
//    pregunta ella, más se cierra él. Cuanto más se cierra él, más convencida queda ella de que le oculta
//    algo.»). No usa a Sebastián ni la persiana: eso ya sale en el carrusel del 23. Martes 29 de diciembre.
// 2. Una vida sin ti (capítulo 8): por qué duele que la pareja tenga un mundo propio. Adam Phillips y la
//    exclusión, la tentación de entrar en todas las habitaciones y la elección. Cierra con la frase
//    textual del capítulo («Solo cuando soportas que el otro exista entero afuera, su elección de quedarse
//    adentro se vuelve real.»). Sábado 2 de enero.
//
// Imágenes: todas de Daniel (promocion/tiktok/es/imagenes), una por momento, reusadas de videos anteriores
// con otro sentido: dos en el sillón cada uno con su teléfono, la cena con el teléfono en la mano, el hombre de
// espaldas en la cama, los fósforos quemados en fila; el teléfono con fotos de una fiesta, la puerta entornada, la cerradura
// y las manos en la mesa. Música:
// promocion/video/musica/fondo_suave.mp3, si existe.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "../estilo.mjs";

const img = (name) => ["jpg", "png"].map((x) => `promocion/tiktok/es/imagenes/${name}.${x}`).find((p) => existsSync(join(ROOT, p)));
const MUSICA = "promocion/video/musica/fondo_suave.mp3";
const common = {
  voz: true, autor: false,
  cam: { close: [1.6, 0.5, 0.62], open: [1.0, 0.5, 0.5] },
  ...(existsSync(join(ROOT, MUSICA)) && { fondo: { file: MUSICA, gain: 0.2 } }),
};

const baile = { ...common, ill: img("dar_2") };
const vida = { ...common, ill: img("barthes_1") };

export const specs = {
  "cuanto-mas-preguntas": {
    ...baile, id: "cuanto-mas-preguntas", lang: "es",
    hook: "¿Por qué cuanto más<br>le preguntas,<br><em>más se cierra?</em>",
    situation: ["Tu pareja llega callada.<br>Tuvo una semana pesada.", "Le preguntas qué le pasa.<br><em>Que nada, que es cansancio.</em>"],
    steps: [
      { label: "El radar", main: "Lees ese silencio<br><em>como desinterés.</em>", sub: "Te acercas, preguntas, insistes. Del otro lado, esa insistencia se siente como un examen.", ill: img("dar_1") },
      { label: "La retirada", main: "Y retrocede<br><em>un paso más.</em>", sub: "Se pone los auriculares, sale a ordenar algo. Y tú lees ese retiro como prueba de que algo cambió.", ill: img("barthes_3") },
      { label: "Ansioso y evitativo", main: "En el fondo,<br><em>los dos tienen miedo.</em>", sub: "Uno teme ser abandonado y se acerca a la fuerza. El otro teme ser absorbido y toma distancia. Cada gesto de uno dispara la alarma del otro.", ill: img("dar_4") },
    ],
    closing: { kind: "quote", lines: ["«Cuanto más pregunta ella,", "más se cierra él.", "Cuanto más se cierra él,", "más convencida queda ella", "<em>de que le oculta algo.»</em>"], source: "Capítulo 4 · Las dos caras de la inseguridad", top: 540 },
  },
  "the-harder-you-ask": {
    ...baile, id: "the-harder-you-ask", lang: "en",
    hook: "Why does the more<br>you ask, <em>the more<br>they shut down?</em>",
    situation: ["Your partner comes home<br>quiet after a rough week.", "You ask what’s wrong.<br><em>“Nothing, just tired.”</em>"],
    steps: [
      { label: "The radar", main: "You read the silence<br><em>as fading interest.</em>", sub: "You move closer, ask, press. On the other side, that pressing feels like an interrogation.", ill: img("dar_1") },
      { label: "The retreat", main: "So they step back<br><em>another foot.</em>", sub: "Headphones on, off to the garage. And you read that retreat as proof that something shifted.", ill: img("barthes_3") },
      { label: "Anxious and avoidant", main: "Underneath,<br><em>both are afraid.</em>", sub: "One fears abandonment and forces closeness. The other fears being swallowed up and pulls away. Every protective move from one sets off the other’s alarm.", ill: img("dar_4") },
    ],
    closing: { kind: "quote", lines: ["“The harder she pursues,", "the tighter he closes.", "The tighter he closes,", "the surer she becomes", "<em>that he is hiding something.”</em>"], source: "Chapter 4 · The Two Faces of Insecurity", top: 540 },
  },
  "una-vida-sin-ti": {
    ...vida, id: "una-vida-sin-ti", lang: "es",
    hook: "¿Por qué te duele<br>que tu pareja tenga<br><em>una vida sin ti?</em>",
    situation: ["Ves sus fotos con amigos.<br>Una cena donde<br>no estabas.", "Y algo se cierra<br><em>en el pecho.</em>"],
    steps: [
      { label: "La puerta cerrada", main: "Es un dolor<br><em>muy antiguo.</em>", sub: "Adam Phillips, retomando a Freud, ve en quedar afuera una pequeña tragedia que forma parte de crecer: la puerta cerrada, la conversación que baja el volumen cuando entramos.", ill: img("barthes_2") },
      { label: "Entrar en todo", main: "La tentación es entrar<br>en todas sus habitaciones<br><em>o pedirle que las cierre.</em>", sub: "Recortarle salidas, vigilar su teléfono, cobrarle cada rato en que disfruta sin ti.", ill: img("mirada_3") },
      { label: "La elección", main: "Pero su mundo propio<br><em>es lo que le da peso<br>a que vuelva contigo.</em>", sub: "Si se queda porque le recortaste el mundo, nunca vas a saber si te elige.", ill: img("seguras_4") },
    ],
    closing: { kind: "quote", lines: ["«Solo cuando soportas", "que el otro exista", "entero afuera,", "su elección de quedarse", "<em>adentro se vuelve real.»</em>"], source: "Capítulo 8 · Amar sin garantías", top: 540 },
  },
  "a-life-without-you": {
    ...vida, id: "a-life-without-you", lang: "en",
    hook: "Why does it hurt<br>that your partner<br><em>has a life without you?</em>",
    situation: ["You see their photos<br>with friends.<br>A dinner you weren’t at.", "And something<br><em>tightens in your chest.</em>"],
    steps: [
      { label: "The closed door", main: "It’s a very<br><em>old ache.</em>", sub: "Adam Phillips, building on Freud, treats being left out as a small tragedy that belongs to growing up: the closed bedroom door, the voices that drop when we walk in.", ill: img("barthes_2") },
      { label: "Every room", main: "The urge is to enter<br>every room of their life<br><em>or shut the doors.</em>", sub: "Narrowing their social circle, checking their phone, charging a price every time they enjoy themselves without you.", ill: img("mirada_3") },
      { label: "The choice", main: "But their own world<br><em>is what gives weight<br>to choosing you.</em>", sub: "If they stay because you shrank their world, you’ll never know if they’re choosing you.", ill: img("seguras_4") },
    ],
    closing: { kind: "quote", lines: ["“Only when you can bear", "your partner existing whole", "outside the relationship", "does their choice", "to stay inside it", "<em>become real.”</em>"], source: "Chapter 8 · Loving Without Guarantees", top: 520 },
  },
};
