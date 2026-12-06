// English version of «¿Por qué sientes celos aunque tu pareja no haya hecho nada?» (chapter 1), with
// the didactic template. Same structure as the Spanish model: the alarm, the story, the choice with
// a real five-second countdown, and the chapter's idea, in the wording of the English edition.
// For the English book account (@cozypagefinds).
import { didactico } from "./didactico.mjs";

export const { id, lang, duration, keys, sounds, music, body } = didactico({
  id: "jealous-for-no-reason",
  lang: "en",
  ill: "aplus/src/ilustraciones/4_amar_sin_garantias.jpg",
  // Close on the phone on the table, then open to the couple on the sofa.
  cam: { close: [1.62, 0.6, 0.79], open: [1.0, 0.55, 0.505] },
  intro: "buzz",
  hook: "Why do you feel jealous<br>when your partner<br>hasn’t done anything?",
  hookSize: 84,
  situation: [
    "Their phone buzzes<br>on the table.",
    "And your stomach<br><em>sinks.</em>",
  ],
  situationSounds: [{ type: "buzz", at: 0.45, gain: 0.26 }],
  steps: [
    {
      label: "The alarm",
      main: "That first jolt<br><em>isn’t a choice.</em>",
      sub: "It’s an old alarm,<br>older than words.",
    },
    {
      label: "The story",
      main: "We almost never react<br>to the bare fact.",
      sub: "We react to the story<br>we build around it:",
      notes: ["“Who’s texting at this hour?”", "“Why didn’t they tell me?”"],
    },
    {
      kind: "countdown",
      label: "The choice",
      head: "What you do next<br><em>is</em> a choice.",
      // The first three are the maneuvers of chapter 1; the last two, what chapter 8 proposes.
      opts: ["check their phone", "interrogate them", "punish with silence", "take a pause", "say it without accusing"],
      bad: 3,
    },
  ],
  closing: {
    kind: "idea",
    lines: [
      "The real line isn’t between<br>feeling jealousy<br>and never feeling it.",
      "It’s what you do<br><em>five seconds later.</em>",
    ],
    source: "Chapter 1 · The Misunderstanding of Jealousy",
  },
  follow: "Follow for more book finds",
});
