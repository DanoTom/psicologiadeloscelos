// Video «¿Las personas seguras no sienten celos?» (capítulo 4), con la plantilla didáctica. Sale de
// «Lo que hacen las personas seguras cuando sienten celos»: la caricatura del apego seguro, el
// estudio de Sharpsteen y Kirkpatrick (1997), con el matiz del libro (lo que contaron al recordar
// episodios reales), el umbral y la respuesta, y al cierre la idea del capítulo.
import { didactico } from "./didactico.mjs";

export const { id, lang, duration, keys, sounds, music, body } = didactico({
  id: "personas-seguras",
  ill: "aplus/src/ilustraciones/4_amar_sin_garantias.jpg",
  // Close on the light of the window, then open to the armchair and the phone face down.
  cam: { close: [1.6, 0.9, 0.3], open: [1.0, 0.6, 0.5] },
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
    },
    {
      label: "Lo que mostró un estudio",
      main: "Ante una amenaza real,<br>sienten celos<br><em>igual de intensos.</em>",
      sub: "Así lo contaron personas con apego seguro, en un estudio de 1997, al recordar episodios reales.",
    },
    {
      label: "La diferencia",
      main: "Cambian el umbral<br>y <em>la respuesta.</em>",
      sub: "No llenan cada silencio con una catástrofe y, si algo duele, lo hablan de frente.",
    },
  ],
  closing: {
    kind: "idea",
    lines: ["El apego seguro<br>no te vuelve inmune<br>a los celos.", "Te deja usarlos<br>como <em>una señal<br>para conversar.</em>"],
    source: "Capítulo 4 · Las dos caras de la inseguridad",
  },
});
