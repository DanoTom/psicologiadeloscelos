// Video «¿Las personas seguras no sienten celos?» (capítulo 4), con la plantilla didáctica. Sale de
// «Lo que hacen las personas seguras cuando sienten celos»: la caricatura del apego seguro, el
// estudio de Sharpsteen y Kirkpatrick (1997), con el matiz del libro (lo que contaron al recordar
// episodios reales), el umbral y la respuesta, y al cierre la idea del capítulo.
// Imágenes propias (promocion/tiktok/es/imagenes/seguras_1…4), una por momento.
import { didactico } from "./didactico.mjs";

export const { id, lang, duration, keys, sounds, music, body } = didactico({
  id: "personas-seguras",
  ill: "promocion/tiktok/es/imagenes/seguras_1.jpg",
  // Close on the mug and the phone face down on the sill, then open to the window.
  cam: { close: [1.6, 0.65, 0.585], open: [1.0, 0.5, 0.5] },
  hook: "¿Las personas seguras<br>no sienten celos?",
  situation: [
    "Te dijeron que alguien<br>seguro no siente celos.",
    "Y tú <em>sí los sientes.</em>",
  ],
  steps: [
    {
      label: "El mito",
      main: "La persona segura<br><em>nunca se inquieta.</em>",
      sub: "Es la caricatura que circula en redes. Los datos la desmienten.",
      ill: "promocion/tiktok/es/imagenes/seguras_2.jpg",
    },
    {
      label: "Lo que mostró un estudio",
      main: "Ante una amenaza real,<br>sienten celos<br><em>igual de intensos.</em>",
      sub: "Así lo contaron personas con apego seguro, en un estudio de 1997, al recordar episodios reales.",
      ill: "promocion/tiktok/es/imagenes/seguras_3.jpg",
    },
    {
      label: "La diferencia",
      main: "Cambian el umbral<br>y <em>la respuesta.</em>",
      sub: "No llenan cada silencio con una catástrofe y, si algo duele, lo hablan de frente.",
      ill: "promocion/tiktok/es/imagenes/seguras_4.jpg", focus: [0.5, 0], drop: 200,
    },
  ],
  closing: {
    kind: "idea",
    lines: ["El apego seguro<br>no te vuelve inmune<br>a los celos.", "Te deja usarlos<br>como <em>una señal<br>para conversar.</em>"],
    source: "Capítulo 4 · Las dos caras de la inseguridad",
  },
});
