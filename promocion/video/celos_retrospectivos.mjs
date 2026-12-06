// Video «¿Por qué preguntar por el pasado de tu pareja no te calma?» (capítulo 5), con la
// plantilla didáctica. Todo sale del capítulo 5: la película que se prende sola, la ilusión de
// que saber todo calma, el alivio de pocos segundos que abre diez preguntas nuevas, el agua
// salada y, al cierre, la frase textual del asiento a la mesa.
import { didactico } from "./didactico.mjs";

export const { id, lang, duration, keys, sounds, music, body } = didactico({
  id: "celos-retrospectivos",
  ill: "aplus/src/ilustraciones/3_el_pasado_y_la_pantalla.jpg",
  // Close on the box of old photos, then open to the bedroom at night.
  cam: { close: [1.55, 0.8, 0.66], open: [1.0, 0.66, 0.5] },
  hook: "¿Por qué preguntar por<br>el pasado de tu pareja<br>no te calma?",
  situation: [
    "Menciona, de pasada,<br>un viaje con su ex.",
    "Y una película entera<br><em>se prende sola<br>en tu cabeza.</em>",
  ],
  steps: [
    {
      label: "La ilusión",
      main: "Preguntas<br>para calmarte.",
      sub: "Crees que si conoces toda la verdad, la angustia se va a detener.",
    },
    {
      kind: "graph",
      label: "El bucle",
      main: "Cada respuesta calma<br><em>unos segundos…</em>",
      sub: "…y abre preguntas nuevas<br>que antes no existían.",
      graph: { y: "Angustia", x: "Tiempo", dip: "una respuesta" },
    },
    {
      label: "El agua salada",
      main: "Es como beber<br><em>agua salada</em><br>para quitarse la sed.",
      sub: "Cada trago promete alivio y te deja más seco que el anterior.",
    },
  ],
  closing: {
    kind: "quote",
    lines: ["«El pasado no compite", "contigo, a menos que", "tú mismo le abras", "un asiento a la mesa", "y le pidas que se quede", "<em>a cenar.»</em>"],
    source: "Capítulo 5 · El rival que vive en el pasado",
    top: 500,
  },
});
