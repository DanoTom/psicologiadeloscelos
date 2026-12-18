# Pinterest v2: prueba de formatos (propuesta, 18 dic 2026)

Estado: **aprobada por Daniel el 18 de diciembre.** Arranca el martes 22.

- **Tableros:** los dos nuevos ya están creados.
- **Publicación:** martes (9:37) y viernes (9:41).
- **Pines de las semanas 1 y 2:** están en `v2/`, con datos en `v2/pines_v2.mjs` y fichas en `v2/fichas_v2_es.md` y `v2/fichas_v2_en.md`.
- **Calendario:** en `publicados.md`.
- **Semanas 3 y 4:** las arma la sesión del martes 29 de diciembre.

Maquetas en `promocion/pinterest/prueba_v2/` (solo en español por ahora; no son piezas finales):

- `a_foto_celosa.jpg`
- `b_frase_negro.jpg`
- `c_test_celos_envidia.jpg`
- `d_lista_control.jpg`
- `e_vision_board_2027.jpg`
- `comparacion_feed.jpg`: los pines de hoy y los de la propuesta, al ancho real de una columna del feed (236 px).

## 1. Diagnóstico

Datos de la API, del 8 al 16 de diciembre (último día disponible):

| | Pines | Impresiones | Clics al pin | Guardados | Clics a Amazon |
|---|---|---|---|---|---|
| Pines del libro (ES + EN) | 12 | 118 | 5 | 0 | 0 |
| Pines de las agendas (misma cuenta, mismos 30 días) | 7 | 346 | 3 | 0 | 0 |

- **Por pin, la tanda del 8 de diciembre tuvo 16–18 impresiones en 9 días.** La del 15 tiene 3 cada uno, pero solo hay 2 días de datos.
- **El mejor fue la infografía `celos-envidia` en español:** 18 impresiones y 3 clics.
- **La cuenta tiene alcance; lo que no tracciona son los pines del libro.** Los pines de las agendas reciben unas 3 veces más impresiones.

Tres causas probables:

1. **Están hechos para leer, no para guardar.** Son elegantes, pero tienen texto chico y poco contraste. A 236 px el título casi no se lee (ver `comparacion_feed.jpg`). En Pinterest se guarda lo que se va a usar: una frase para compartir, un fondo de pantalla, una lista, un test.
2. **Las palabras clave apuntan a búsquedas chicas.** «Psicología» tiene 29 de volumen en LatAm y está bajando. Mientras tanto, «celosa», «frases sabias de vida» o «trust issues» están altas y creciendo (sección 2).
3. **Es temprano.** Un pin tarda semanas en indexarse y vive meses. Igual, 0 guardados sobre 118 impresiones ya es una señal sobre el formato.

## 2. Qué dicen las tendencias

### Tus CSV (US mujeres anual; MX, ES y US crecientes a 90 días)

Son generales y de temporada: uñas, elf on the shelf, saludos navideños, banners de TikTok. Lo aprovechable:

- **vision board 2027** (explotando en los tres países).
- **7 deadly sins test** (US, +10.000 %; la envidia es uno de los siete).
- «things I did this year», «frases de navidad originales»: de temporada, poco útiles para el libro.

### Nicho, desde la API de tendencias

Volumen sobre 100; variación interanual salvo que diga otra cosa.

**Español (LatAm = MX + AR + CO + CL)**

- celos: 90 en LatAm, +30 %; 74 en España, +30 %.
- celosa: 91 en LatAm, +70 %; en España, +100 %.
- infiel: 93.
- sobrepensar: 72.
- inseguridades: 46–56; en España, +30 %.
- amor propio mujer: 73.
- vision board amor propio: +700 % mes a mes.

**Frases (el gran motor en español)**

- frases sabias de vida: +300–400 %.
- frases sobre la vida: +400–500 %.
- **frases en negro: +400 %** (frases sobre fondo negro).
- frases piolas (AR): +600 %.
- frases chingonas (MX): +300 %.
- frases verdaderas (ES): +90 %.

**Inglés (US)**

- jealousy: 85, +70 %.
- envy: 95, +50 %.
- trust issues: 98.
- insecure: 98, +20–40 %.
- overthinking: 95.
- jealous boyfriend: 90.
- private relationship aesthetic: 100, +50 %.
- fearful avoidant attachment style: +90 %.

**Calendario**

- jealousy quotes, frases de amor propio y cartas de amor tienen su pico en **enero–febrero**.
- Como Pinterest tarda semanas en mostrar un pin, conviene empezar ya.

### Imágenes con IA

- **Pinterest marca como «AI modified» las imágenes que detecta como generadas con IA.** Detecta por metadatos o con clasificadores.
- **Permite a los usuarios ver menos pines con IA en algunas categorías:** belleza, arte, moda, decoración y, desde diciembre de 2025, comida y bebida.
- **Pareja y psicología no están en esa lista,** así que las fotos realistas con IA son viables. Las seguimos declarando como ahora (`AI_MODIFIED`).
- Fuentes:
  - [Pinterest Newsroom: Gen AI labels](https://newsroom.pinterest.com/news/introducing-gen-ai-labels)
  - [Pinterest Newsroom: more control over Gen AI content](https://newsroom.pinterest.com/en-ca/news/pinterest-rolls-out-new-tools-to-give-users-more-control-over-gen-ai-content/)
  - [TechCrunch, abril 2025](https://techcrunch.com/2025/04/30/pinterest-launches-new-tools-to-fight-ai-slop)

## 3. Cinco formatos a probar

Reglas comunes a todos los formatos:

- **Diseño:** título legible a 236 px (texto grande, alto contraste) y una sola idea por pin. El nombre del libro va al pie, chico.
- **Contenido:** sale del libro; nada inventado.
- **Título del pin:** primero la búsqueda real («¿Soy celosa o es inseguridad?»), después el gancho.

| | Formato | Búsquedas a las que apunta | Quién hace la imagen |
|---|---|---|---|
| **A** | **Foto realista + pregunta grande.** Escena con IA y una pregunta de 5–8 palabras en letra grande. | celosa, soy celosa, infiel, sobrepensar · jealous boyfriend, trust issues, insecure | Daniel, con mis prompts; yo agrego el texto |
| **B** | **Frase en negro.** Fondo negro, una frase del libro en letra grande; se puede guardar como fondo de pantalla. | frases en negro, frases sabias de vida, frases sobre la vida, frases piolas, frases verdaderas · jealousy quotes, deep quotes, overthinking quotes | Yo |
| **C** | **Test rápido.** 4 preguntas A/B y un resultado. Lleva la aclaración «orientativo, no es un diagnóstico». | ¿celos o envidia?, test de celos · envy vs jealousy, 7 deadly sins test | Yo |
| **D** | **Lista fuerte.** Titular contundente y de 3 a 5 puntos grandes. | señales de control, cómo dejar de sobrepensar · trust issues, how to stop overthinking | Yo |
| **E** | **Temporada.** Vision board 2027 de amor propio y relación sana (ahora); amor sano para San Valentín (desde mediados de enero). | vision board 2027, vision board amor propio, amor propio · 2027 vision board, healthy relationship | Yo |

## 4. Diseño de la prueba: 4 semanas, del 22 de diciembre al 18 de enero

### Volumen

Por semana y por idioma, 6 pines:

- 2 del formato B.
- 1 del formato A.
- 1 del formato C o D.
- 1 del formato E.
- 1 en el formato de hoy, como **grupo de control**. Sale de la cola que ya está armada: sufrir-cuatro-veces, pañuelo, nunca-somos-dos…

Total: 12 pines por semana entre los dos idiomas, el doble que ahora.

Para Daniel son 1 o 2 imágenes por semana (formato A), y la misma imagen sirve para español e inglés.

### Cuándo publicar

Repartido en dos días: **martes** (ya existe) y **viernes** (sería una tarea programada nueva; necesita OK).

Si preferís no sumar el viernes, va todo el martes.

### Comparación

- Donde se pueda, el mismo tema en varios formatos (por ejemplo, celos/envidia como test C, como infografía vieja y como frase B), para que la diferencia sea el formato y no el tema.
- Los pines siguen linkeando a Amazon, igual que hoy:
  - Español: Amazon.com para LatAm y Amazon.es para España.
  - Inglés: Amazon.com.

### Tableros (necesita OK)

Propongo uno nuevo por idioma, con nombre de búsqueda:

- «Frases sabias sobre el amor y la vida»
- «Deep Quotes About Love and Overthinking»

Ahí van los formatos B y E. Los formatos A, C y D van a los tableros de celos que ya existen.

### Medición, cada martes

- Por formato: impresiones, guardados, **tasa de guardado** (guardados / impresiones), clics al pin y clics a Amazon.
- Se registra en `publicados.md`.

### Decisión

- **18–19 de enero:** quedan los 2 formatos con mejor tasa de guardado y más clics a Amazon. Los demás se dejan o se corrigen.
- **Lectura final a las 8 semanas** (mediados de febrero, en pleno pico de San Valentín). Antes de eso, cualquier conclusión es preliminar.

## 5. Expectativas honestas

- **Pinterest es lento:** con 0 seguidores, los resultados se ven a las 4–8 semanas.
- **Esta prueba mide qué se guarda y qué genera clics,** no ventas directas.
- **Los formatos B y C se pueden reutilizar en TikTok** como carrusel de fotos casi sin trabajo extra.
