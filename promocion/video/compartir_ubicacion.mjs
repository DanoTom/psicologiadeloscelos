// Video «¿Por qué compartir la ubicación no te da paz?» (capítulo 6), con la plantilla didáctica.
// Sale de «La trampa de la transparencia total»: la escena del punto azul quieto catorce minutos,
// la promesa de «quien nada oculta, nada teme», los ángulos ciegos que la mente celosa encuentra
// enseguida, la confianza que cede el lugar al control y, al cierre, la frase textual del capítulo.
// Imágenes propias (promocion/tiktok/es/imagenes/ubicacion_1…4), una por momento.
import { didactico } from "./didactico.mjs";

export const spec = {
  id: "compartir-ubicacion",
  ill: "promocion/tiktok/es/imagenes/ubicacion_1.jpg",
  // Close on the map with the blue dot, then open to the dark kitchen.
  cam: { close: [1.7, 0.51, 0.64], open: [1.0, 0.5, 0.5] },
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
      ill: "promocion/tiktok/es/imagenes/ubicacion_2.jpg", focus: [0.5, 0], drop: 160,
    },
    {
      label: "Los ángulos ciegos",
      main: "El alivio<br><em>dura poco.</em>",
      sub: "La mente celosa encuentra enseguida lo que el mapa no muestra:",
      notes: ["«¿Y si borró los chats?»", "«¿Y si tiene otra cuenta?»"],
      ill: "promocion/tiktok/es/imagenes/ubicacion_3.jpg",
    },
    {
      label: "El cambio",
      main: "Si lo ves todo,<br>ya no hace falta<br><em>confiar.</em>",
      sub: "La confianza se retira y le deja el lugar al control.",
      // The camera hangs near the ceiling: lower the image so it shows under the text.
      ill: "promocion/tiktok/es/imagenes/ubicacion_4.jpg", focus: [1.0, 0], drop: 900,
    },
  ],
  closing: {
    kind: "quote",
    lines: ["«Siempre queda", "un lugar al que", "ninguna aplicación", "puede entrar, la cabeza", "y el deseo", "<em>del otro.»</em>"],
    source: "Capítulo 6 · La pantalla como panóptico",
    top: 500,
  },
};

export const { id, lang, duration, keys, sounds, music, body } = didactico(spec);
