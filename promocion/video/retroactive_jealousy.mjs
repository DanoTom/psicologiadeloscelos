// English version of «¿Por qué preguntar por el pasado de tu pareja no te calma?» (chapter 5), with
// the didactic template. The movie that starts rolling, the illusion that knowing everything brings
// peace, the loop, the salt water and the chapter's sentence, verbatim from the English edition.
// For the English book account (@cozypagefinds).
import { didactico } from "./didactico.mjs";

export const { id, lang, duration, keys, sounds, music, body } = didactico({
  id: "retroactive-jealousy",
  lang: "en",
  ill: "aplus/src/ilustraciones/3_el_pasado_y_la_pantalla.jpg",
  // Close on the box of old photos, then open to the bedroom at night.
  cam: { close: [1.55, 0.8, 0.66], open: [1.0, 0.66, 0.5] },
  kicker: "Retroactive jealousy",
  hook: "Why does asking about<br>your partner’s past<br>never calm you down?",
  situation: [
    "They casually mention<br>a trip with their ex.",
    "And an entire movie<br><em>starts rolling<br>in your head.</em>",
  ],
  steps: [
    {
      label: "The illusion",
      main: "You ask questions<br>to calm down.",
      sub: "You swear that knowing everything will bring you peace.",
    },
    {
      kind: "graph",
      label: "The loop",
      main: "Each answer soothes you<br><em>for a few seconds…</em>",
      sub: "…and hatches new questions<br>that didn’t exist before.",
      graph: { y: "Anxiety", x: "Time", dip: "an answer" },
    },
    {
      label: "Salt water",
      main: "It’s like drinking<br><em>salt water</em><br>for thirst.",
      sub: "Every gulp promises relief and leaves you drier than before.",
    },
  ],
  closing: {
    kind: "quote",
    lines: ["“The past does not", "compete with you,", "unless you pull out", "a chair at the table", "and invite it", "<em>to stay for dinner.”</em>"],
    source: "Chapter 5 · The Rival Who Lives in the Past",
    top: 500,
  },
  follow: "Follow for more book finds",
});
