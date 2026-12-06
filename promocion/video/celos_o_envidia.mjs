// Video «¿Por qué te molesta que tu pareja admire a otra persona?» (capítulo 3), con la plantilla
// didáctica. Sale de la escena de Javier y Valeria: lo que hay de celos (perder el lugar en su
// admiración, tres personas), lo que hay de envidia (la comparación, dos personas), la prueba de la
// garantía de fidelidad y, al cierre, la frase textual del capítulo.
import { didactico } from "./didactico.mjs";

export const { id, lang, duration, keys, sounds, music, body } = didactico({
  id: "celos-o-envidia",
  ill: "aplus/src/ilustraciones/2_lo_que_el_rival_refleja.jpg",
  // Close on the reflection in the window, then open to the man and the room.
  cam: { close: [1.3, 0.7, 0.48], open: [1.0, 0.56, 0.5] },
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
    },
    {
      label: "Lo que hay de envidia",
      main: "Y te comparas<br><em>con ese colega.</em>",
      sub: "Eso es envidia: necesita solo dos, y lo que duele es la ventaja del otro.",
    },
    {
      label: "La prueba",
      main: "Si te garantizaran<br>su fidelidad, ¿se iría<br>la molestia?",
      sub: "Si no se va del todo,<br>hay envidia en juego.",
    },
  ],
  closing: {
    kind: "quote",
    lines: ["«Los celos miran", "el vínculo amenazado.", "La envidia mira", "la ventaja del otro", "y pregunta por qué", "<em>él sí y yo no.»</em>"],
    source: "Capítulo 3 · Lo que el rival refleja",
    top: 500,
  },
});
