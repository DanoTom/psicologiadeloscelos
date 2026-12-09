// «¿Por qué compartir la ubicación no te da paz?», versión narrada: el mismo guion, leído por la voz de
// Qwen3-TTS (ver narrar.py), con el texto apareciendo al compás. Es la primera prueba con voz.
import { didactico } from "./didactico.mjs";
import { spec } from "./compartir_ubicacion.mjs";

export const { id, lang, duration, keys, sounds, music, body, voice } = didactico({
  ...spec,
  id: "compartir-ubicacion-voz",
  voz: true,
});
