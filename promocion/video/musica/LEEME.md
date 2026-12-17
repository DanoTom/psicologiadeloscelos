# Música de fondo

`fondo_suave.mp3`: pista instrumental original generada el 17/12/2026 con ACE-Step 1.5
(licencia MIT, modelo `acestep-v15-turbo`, sin el modelo de lenguaje), en CPU, semilla 23,
64 s, 68 bpm, Fa mayor. Se usaron los primeros 61 s, dos veces seguidas con un fundido de 4 s
para que se pueda repetir sin corte, con un filtro de graves a 70 Hz, a -18 LUFS.

Pedido al modelo: «Soft, slow, warm instrumental underscore for a calm psychology documentary:
gentle felt piano playing a sparse, tender melody over a soft string pad and a light ambient
texture. Intimate, reflective, hopeful, unhurried. No drums, no percussion, no vocals, low
dynamics, smooth and even, suitable under a narrator's voice.»

Los videos la usan con `fondo: { file: "promocion/video/musica/fondo_suave.mp3", gain }` en la
plantilla didáctica: se repite hasta el largo del video, entra y sale con fundido y baja sola
cuando habla la voz.
