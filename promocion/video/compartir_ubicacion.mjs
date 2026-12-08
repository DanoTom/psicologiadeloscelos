// Video «¿Por qué compartir la ubicación no te da paz?» (capítulo 6), con la plantilla didáctica.
// Sale de «La trampa de la transparencia total»: la escena del punto azul quieto catorce minutos,
// la promesa de «quien nada oculta, nada teme», los ángulos ciegos que la mente celosa encuentra
// enseguida, la confianza que cede el lugar al control y, al cierre, la frase textual del capítulo.
import { didactico } from "./didactico.mjs";

export const { id, lang, duration, keys, sounds, music, body } = didactico({
  id: "compartir-ubicacion",
  ill: "aplus/src/ilustraciones/3_el_pasado_y_la_pantalla.jpg",
  // Close on the glowing screen on the nightstand, then open to the bed at night.
  cam: { close: [1.75, 0.5, 0.75], open: [1.0, 0.45, 0.5] },
  hook: "¿Por qué compartir<br>la ubicación<br>no te da paz?",
  situation: [
    "Comparten la ubicación<br>para estar tranquilos.",
    "Y su punto azul<br><em>se queda quieto<br>catorce minutos.</em>",
  ],
  steps: [
    {
      label: "La promesa",
      main: "«Quien nada oculta,<br><em>nada teme.»</em>",
      sub: "Contraseñas, ubicación en vivo, el teléfono desbloqueado: parece la solución.",
    },
    {
      label: "Los ángulos ciegos",
      main: "El alivio<br><em>dura poco.</em>",
      sub: "La mente celosa encuentra enseguida lo que el mapa no muestra:",
      notes: ["«¿Y si borró los chats?»", "«¿Y si tiene otra cuenta?»"],
    },
    {
      label: "El cambio",
      main: "Si lo ves todo,<br>ya no hace falta<br><em>confiar.</em>",
      sub: "La confianza se retira y le deja el lugar al control.",
    },
  ],
  closing: {
    kind: "quote",
    lines: ["«Siempre queda", "un lugar al que", "ninguna aplicación", "puede entrar, la cabeza", "y el deseo", "<em>del otro.»</em>"],
    source: "Capítulo 6 · La pantalla como panóptico",
    top: 500,
  },
});
