// Video «¿Son celos o es intuición?» (capítulo 7), con la plantilla didáctica. Sale de «Cuando la
// sospecha no es paranoia»: los cuatro criterios para orientarse (señal o patrón, la historia propia,
// el contenido de las respuestas y la prueba de la falsabilidad) y la aclaración del libro de que son
// preguntas para orientarse y no un instrumento de diagnóstico. Sin frases entre comillas: los pasos
// resumen el capítulo con sus palabras.
//
// Imágenes: si están las de ChatGPT (promocion/tiktok/es/imagenes/intuicion_1…5), una por momento. Si
// no, sale con la ilustración del A+ como respaldo.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "../estilo.mjs";
import { didactico } from "./didactico.mjs";

const img = (n) => ["png", "jpg", "jpeg", "webp"].map((x) => `promocion/tiktok/es/imagenes/intuicion_${n}.${x}`).find((p) => existsSync(join(ROOT, p)));
const own = [1, 2, 3, 4, 5].every((n) => img(n));

export const { id, lang, duration, keys, sounds, music, body } = didactico({
  id: "celos-o-intuicion",
  ill: own ? img(1) : "aplus/src/ilustraciones/4_amar_sin_garantias.jpg",
  // Own image: close on the keys and the phone by the door, then open. Backup: the phone face down on the table, then the room.
  cam: own ? { close: [1.6, 0.5, 0.66], open: [1.0, 0.5, 0.5] } : { close: [1.6, 0.62, 0.8], open: [1.0, 0.6, 0.5] },
  hook: "¿Son celos<br>o es <em>intuición?</em>",
  situation: [
    "Llega tarde otra vez<br>y algo no te cierra.",
    "¿Es tu inseguridad<br>o <em>está pasando algo?</em>",
  ],
  steps: [
    {
      label: "Señal o patrón",
      main: "¿Es un gesto suelto<br>o <em>un patrón?</em>",
      sub: "Los celos arman una novela con un dato mínimo. Lo real se sostiene en el tiempo.",
      ...(own && { ill: img(2) }),
    },
    {
      label: "Tu historia",
      main: "¿Te pasó lo mismo<br><em>con otras parejas?</em>",
      sub: "Si sentiste esta sospecha en tres relaciones distintas, buena parte de la alarma es tuya.",
      ...(own && { ill: img(3) }),
    },
    {
      label: "Las respuestas",
      main: "Mira lo que responde,<br><em>no el tono.</em>",
      sub: "¿Una pregunta concreta recibe una respuesta concreta que después se sostiene?",
      ...(own && { ill: img(4) }),
    },
    {
      label: "La prueba",
      main: "¿Qué te haría<br><em>cambiar de opinión?</em>",
      sub: "Si ninguna respuesta te alcanzaría, ya no buscas la verdad: defiendes una certeza.",
      ...(own && { ill: img(5) }),
    },
  ],
  closing: {
    kind: "idea",
    lines: ["No toda sospecha<br>es paranoia.", "Son preguntas<br>para orientarte,<br><em>no un diagnóstico.</em>"],
    source: "Capítulo 7 · Cuando la duda se vuelve certeza",
  },
});
