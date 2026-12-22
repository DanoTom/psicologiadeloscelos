// Ver narrados_29dic.mjs: el guion está ahí, junto con su versión en el otro idioma.
import { didactico } from "./didactico.mjs";
import { specs } from "./narrados_29dic.mjs";

export const { id, lang, duration, keys, sounds, music, body, voice, bed } = didactico(specs["cuanto-mas-preguntas"]);
