// Video «¿Por qué te molesta que tu pareja admire a otra persona?» (capítulo 3), con la plantilla
// didáctica. Sale de la escena de Javier y Valeria: lo que hay de celos (perder el lugar en su
// admiración, tres personas), lo que hay de envidia (la comparación, dos personas), la prueba de la
// garantía de fidelidad y, al cierre, la frase textual del capítulo.
//
// Imágenes: si están las de ChatGPT (promocion/tiktok/es/imagenes/envidia_1…4), una por momento. Si no,
// sale con la ilustración del A+ como respaldo.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "../estilo.mjs";
import { didactico } from "./didactico.mjs";

const img = (n) => ["png", "jpg", "jpeg", "webp"].map((x) => `promocion/tiktok/es/imagenes/envidia_${n}.${x}`).find((p) => existsSync(join(ROOT, p)));
const own = [1, 2, 3, 4].every((n) => img(n));

export const { id, lang, duration, keys, sounds, music, body } = didactico({
  id: "celos-o-envidia",
  ill: own ? img(1) : "aplus/src/ilustraciones/2_lo_que_el_rival_refleja.jpg",
  // Own image: close on the hand around the glass, then open. Backup: the reflection in the window, then the room.
  cam: own ? { close: [1.6, 0.5, 0.62], open: [1.0, 0.5, 0.5] } : { close: [1.3, 0.7, 0.48], open: [1.0, 0.56, 0.5] },
  hook: "¿Por qué te molesta<br>que tu pareja admire<br>a otra persona?",
  situation: [
    "Te habla con entusiasmo<br>de un colega brillante.",
    "Y sientes <em>una pesadez<br>en el pecho.</em>",
  ],
  steps: [
    {
      label: "Lo que hay de celos",
      main: "Temes perder tu lugar<br><em>en su admiración.</em>",
      sub: "Eso son celos: miran el vínculo y necesitan tres personas.",
      ...(own && { ill: img(2) }),
    },
    {
      label: "Lo que hay de envidia",
      main: "Y te comparas<br><em>con ese colega.</em>",
      sub: "Eso es envidia: necesita solo dos, y lo que duele es la ventaja del otro.",
      ...(own && { ill: img(3) }),
    },
    {
      label: "La prueba",
      main: "Si te garantizaran<br>su fidelidad, ¿se iría<br>la molestia?",
      sub: "Si no se va del todo,<br>hay envidia en juego.",
      ...(own && { ill: img(4) }),
    },
  ],
  closing: {
    kind: "quote",
    lines: ["«Los celos miran", "el vínculo amenazado.", "La envidia mira", "la ventaja del otro", "y pregunta por qué", "<em>él sí y yo no.»</em>"],
    source: "Capítulo 3 · Lo que el rival refleja",
    top: 500,
  },
});
