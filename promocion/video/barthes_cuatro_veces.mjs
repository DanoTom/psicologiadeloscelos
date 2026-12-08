// Video «¿Por qué los celos duelen tanto?», sobre otro libro: Fragmentos de un discurso amoroso, de
// Roland Barthes (1977). Es el primero de la serie «uno de cada tres, sobre otro libro»: no menciona el
// libro de Daniel ni lleva «Tu marca». Las cuatro razones salen de cómo el capítulo 1 del manuscrito
// cuenta la entrada de Barthes sobre los celos; no hay comillas porque no es la traducción textual.
//
// Imágenes: si están las de ChatGPT (promocion/tiktok/es/imagenes/barthes_1…5), una por momento. Si no,
// sale con la ilustración del A+ como respaldo.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "../estilo.mjs";
import { didactico } from "./didactico.mjs";

const img = (n) => ["png", "jpg", "jpeg", "webp"].map((x) => `promocion/tiktok/es/imagenes/barthes_${n}.${x}`).find((p) => existsSync(join(ROOT, p)));
const own = [1, 2, 3, 4, 5].every((n) => img(n));

export const { id, lang, duration, keys, sounds, music, body } = didactico({
  id: "barthes-cuatro-veces",
  kicker: "Psicología en libros",
  ill: own ? img(1) : "aplus/src/ilustraciones/2_lo_que_el_rival_refleja.jpg",
  // Own image: close on the phone screen, then open. Backup: the reflection in the window, then the room.
  cam: own ? { close: [1.5, 0.55, 0.52], open: [1.0, 0.5, 0.55] } : { close: [1.3, 0.7, 0.48], open: [1.0, 0.56, 0.5] },
  hook: "¿Por qué los celos<br>duelen tanto?",
  situation: [
    "Un libro de 1977<br>lo explicó en una página.",
    "El celoso, dice Barthes,<br><em>sufre cuatro veces.</em>",
  ],
  steps: [
    {
      label: "Excluido",
      main: "Sufre porque<br><em>queda afuera.</em>",
      sub: "Estar celoso es, primero, sentirse excluido.",
      // The lit gap of the door is on the right, and the people at the table sit high: lower the image.
      ...(own && { ill: img(2), focus: [0.9, 0], drop: 420 }),
    },
    {
      label: "El reproche",
      main: "Sufre porque<br>se reprocha<br><em>sentirlo.</em>",
      sub: "Al golpe se le suma la vergüenza de estar celoso.",
      ...(own && { ill: img(3) }),
    },
    {
      label: "El miedo a herir",
      main: "Sufre porque teme<br>que sus celos<br><em>hieran al otro.</em>",
      sub: "Lo que siente puede volverse contra quien quiere.",
      ...(own && { ill: img(4) }),
    },
    {
      label: "Lo común",
      main: "Y sufre porque<br>es <em>tan común.</em>",
      sub: "Se deja arrastrar por la escena más banal del mundo.",
      ...(own && { ill: img(5) }),
    },
  ],
  closing: {
    kind: "idea",
    lines: ["Excluido, agresivo,<br>loco y común.", "<em>Cuatro dolores<br>en un mismo golpe.</em>"],
    source: "Roland Barthes · La entrada sobre los celos",
  },
  endCard: {
    title: "Fragmentos<br>de un discurso<br>amoroso",
    author: "Roland Barthes",
    year: "1977",
    note: "Un pequeño diccionario<br>de escenas íntimas.",
  },
  follow: "Sígueme para más psicología en libros",
});
