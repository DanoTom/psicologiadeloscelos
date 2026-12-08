// Video «¿Por qué algunas personas dan celos a propósito?» (capítulo 2), con la plantilla
// didáctica. Sale de «Jugar con fuego para sentir calor»: la escena de Clara y el excompañero, el
// pudor de pedir atención, el alivio rápido («Todavía le importo», textual), el préstamo con
// intereses impagables y, al cierre, la idea de que el deseo termina respondiendo a la amenaza.
// Imágenes propias (promocion/tiktok/es/imagenes/dar_1…4), una por momento.
import { didactico } from "./didactico.mjs";

export const { id, lang, duration, keys, sounds, music, body } = didactico({
  id: "dar-celos",
  ill: "promocion/tiktok/es/imagenes/dar_1.jpg",
  // Close on her glowing phone, then open to the candlelit table and the partner.
  cam: { close: [1.7, 0.52, 0.61], open: [1.0, 0.5, 0.5] },
  hook: "¿Por qué algunas<br>personas dan celos<br>a propósito?",
  situation: [
    "Menciona al pasar<br>que un excompañero<br>le escribió.",
    "Y sonríe mirando<br>la pantalla <em>un segundo<br>más de la cuenta.</em>",
  ],
  steps: [
    {
      label: "El atajo",
      main: "Pedir atención<br><em>da pudor.</em>",
      sub: "Provocar celos busca una prueba de deseo sin exponerse a pedirla.",
      ill: "promocion/tiktok/es/imagenes/dar_2.jpg", focus: [0.5, 0], drop: 320,
    },
    {
      label: "El efecto",
      main: "Y por un rato<br><em>funciona.</em>",
      sub: "El otro se pone atento, y llega un alivio rápido:",
      notes: ["«Todavía le importo.»", "«Todavía me teme perder.»"],
      ill: "promocion/tiktok/es/imagenes/dar_3.jpg", focus: [0.3, 0], drop: 200,
    },
    {
      label: "Los intereses",
      main: "Es un préstamo<br>con <em>intereses<br>impagables.</em>",
      sub: "Cada vez hace falta más, y queda la duda: ¿me desea o solo teme perderme?",
      ill: "promocion/tiktok/es/imagenes/dar_4.jpg", focus: [0.5, 0], drop: 200,
    },
  ],
  closing: {
    kind: "idea",
    lines: ["Enseña que el deseo<br>responde a la amenaza…", "<em>y no al encuentro.</em>"],
    source: "Capítulo 2 · Nunca somos dos",
  },
});
