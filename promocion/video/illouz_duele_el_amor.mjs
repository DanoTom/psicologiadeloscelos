// Video «¿Por qué los celos te hacen sentir que no alcanzas?», sobre otro libro: Por qué duele el amor,
// de Eva Illouz (Katz Editores, 2012; original de 2011). Es el segundo de la serie «uno de cada tres,
// sobre otro libro»: no menciona el libro de Daniel ni lleva «Tu marca». Los pasos salen de cómo el
// capítulo 3 del manuscrito cuenta el argumento de Illouz (antes, el valor venía fijado desde afuera;
// hoy depende de ser elegido; por eso cada señal de que la mirada del otro se va cae como una sentencia).
// Sin comillas: no es la traducción textual.
//
// Imágenes: si están las de ChatGPT (promocion/tiktok/es/imagenes/illouz_1…4), una por momento. Si no,
// sale con la ilustración del A+ como respaldo.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "../estilo.mjs";
import { didactico } from "./didactico.mjs";

const img = (n) => ["png", "jpg", "jpeg", "webp"].map((x) => `promocion/tiktok/es/imagenes/illouz_${n}.${x}`).find((p) => existsSync(join(ROOT, p)));
const own = [1, 2, 3, 4].every((n) => img(n));

export const { id, lang, duration, keys, sounds, music, body } = didactico({
  id: "illouz-duele-el-amor",
  kicker: "Psicología en libros",
  ill: own ? img(1) : "aplus/src/ilustraciones/1_nunca_somos_dos.jpg",
  // Own image: close on the glass in the hand, then open to the party. Backup: the shadow on the wall, then the table.
  cam: own ? { close: [1.6, 0.5, 0.64], open: [1.0, 0.5, 0.5] } : { close: [1.5, 0.86, 0.6], open: [1.0, 0.6, 0.5] },
  hook: "¿Por qué los celos<br>te hacen sentir<br><em>que no alcanzas?</em>",
  situation: [
    "Tu pareja mira<br>a otra persona<br>un segundo.",
    "Y sientes que<br><em>no fuiste suficiente.</em>",
  ],
  steps: [
    {
      label: "Antes",
      main: "Tu valor venía<br><em>de afuera.</em>",
      sub: "Del linaje, del oficio heredado, de la familia. El matrimonio era una alianza, no un juicio sobre ti.",
      ...(own && { ill: img(2) }),
    },
    {
      label: "Ahora",
      main: "Tu valor depende<br>de <em>que te elijan.</em>",
      sub: "La modernidad nos liberó de los destinos fijos. Ser elegido se volvió la prueba de que valemos.",
      ...(own && { ill: img(3) }),
    },
    {
      label: "La consecuencia",
      main: "Cada mirada a otro<br>cae como<br><em>una sentencia.</em>",
      sub: "Ya no es solo miedo a perder a alguien. Es el vértigo de pensar que no alcanzaste.",
      ...(own && { ill: img(4) }),
    },
  ],
  closing: {
    kind: "idea",
    lines: ["Los celos de hoy<br>no son solo amor herido.", "Son <em>una pregunta<br>por tu valor.</em>"],
    source: "Eva Illouz · Por qué duele el amor",
  },
  endCard: {
    title: "Por qué<br>duele<br>el amor",
    author: "Eva Illouz",
    year: "2011",
    note: "Una explicación sociológica<br>del sufrimiento amoroso.",
  },
  follow: "Sígueme para más psicología en libros",
});
