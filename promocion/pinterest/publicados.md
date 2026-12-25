# Pinterest del libro · calendario y registro

Lo usan las tareas programadas de los martes (9:37) y de los viernes (9:41), hora de Buenos Aires. Cada sesión publica los pines de su fecha y anota acá el id de cada uno.

**Desde el 22 de diciembre rige la prueba de formatos v2** (aprobada por Daniel el 18 de diciembre; ver `estrategia_v2.md`). Los pines nuevos se publican con lo que dicen `v2/fichas_v2_es.md` y `v2/fichas_v2_en.md`. Los de control (formato anterior) se publican con lo que dicen `fichas_es.md` y `fichas_en.md`.

Los pines con ilustración hecha con IA (las escenas) se publican con la declaración `AI_MODIFIED`.

La imagen se manda como `image_url` con el link crudo de GitHub al commit (el repo es público): Pinterest la descarga y guarda su copia. Es la misma imagen que en base64, sin pasar cientos de KB por la llamada.

**Tableros**

- Celos en la pareja: `1127940737865748351`
- Frases sobre el amor y los celos: `1127940737865748352`
- Jealousy in Relationships: `1127940737865748465`
- Quotes on Love and Jealousy: `1127940737865748464`
- Frases sabias sobre el amor y la vida: `1127940737865777009` (creado el 18 de diciembre, con su OK, para la prueba v2)
- Deep Quotes About Love and Overthinking: `1127940737865777008` (ídem)

**Plataforma de tareas de Daniel:** «Plan de lanzamiento» (artifact `baae1363-f0ef-4c00-998b-94a83288717e`, colección `tareas`). Cada martes: leer qué tildó, marcar como hechas las tareas de Claude de ese día (con `hechoEn`) y sumar las tareas nuevas que salgan de la sesión. Las tareas que él agrega llevan `creadoPor: "vos"`.

**Reglas**

- Para borrar o cambiar un pin ya publicado, preguntarle antes a Daniel.
- No crear tableros nuevos sin su OK. Los seis de arriba ya están creados (los de inglés, el 6 de diciembre; los dos de la prueba v2, el 18 de diciembre; todos con su OK).
- Nada a `main` sin su OK. El registro se guarda en la rama de trabajo.

## Edición en español

| Fecha | Pin (id en `piezas.mjs` o en `v2/pines_v2.mjs`) | Tablero | Estado | Id del pin |
|---|---|---|---|---|
| 8 dic 2026 | `celos-envidia` · infografía | Celos en la pareja | publicado | [1127940669227336063](https://www.pinterest.com/pin/1127940669227336063/) |
| 8 dic 2026 | `cinco-segundos` · frase | Frases sobre el amor y los celos | publicado | [1127940669227336197](https://www.pinterest.com/pin/1127940669227336197/) |
| 8 dic 2026 | `telefono-boca-abajo` · escena (IA) | Celos en la pareja | publicado | [1127940669227336196](https://www.pinterest.com/pin/1127940669227336196/) |
| 15 dic 2026 | `celos-retrospectivos` · infografía | Celos en la pareja | publicado | [1127940669227866428](https://www.pinterest.com/pin/1127940669227866428/) |
| 15 dic 2026 | `pasado-asiento` · frase | Frases sobre el amor y los celos | publicado | [1127940669227866431](https://www.pinterest.com/pin/1127940669227866431/) |
| 15 dic 2026 | `rival-en-el-pasado` · escena (IA) | Celos en la pareja | publicado | [1127940669227866430](https://www.pinterest.com/pin/1127940669227866430/) |
| 22 dic 2026 · mar | `celosa-o-inseguridad` · v2 A, foto (IA) | Celos en la pareja | publicado | [1127940669228415453](https://www.pinterest.com/pin/1127940669228415453/) |
| 22 dic 2026 · mar | `frase-acorralar` · v2 B, frase en negro | Frases sabias sobre el amor y la vida | publicado | [1127940669228415452](https://www.pinterest.com/pin/1127940669228415452/) |
| 22 dic 2026 · mar | `sufrir-cuatro-veces` · control, infografía | Celos en la pareja | publicado | [1127940669228415454](https://www.pinterest.com/pin/1127940669228415454/) |
| 25 dic 2026 · vie | `test-celos-envidia` · v2 C, test | Celos en la pareja | publicado | [1127940669228653443](https://www.pinterest.com/pin/1127940669228653443/) |
| 25 dic 2026 · vie | `frase-llaves` · v2 B, frase en negro | Frases sabias sobre el amor y la vida | publicado | [1127940669228653442](https://www.pinterest.com/pin/1127940669228653442/) |
| 25 dic 2026 · vie | `vision-board-2027` · v2 E, temporada | Frases sabias sobre el amor y la vida | publicado | [1127940669228653444](https://www.pinterest.com/pin/1127940669228653444/) |
| 29 dic 2026 · mar | `revisar-redes` · v2 A, foto (IA) | Celos en la pareja | pendiente | |
| 29 dic 2026 · mar | `frase-miedo-a-perder` · v2 B, frase en negro | Frases sabias sobre el amor y la vida | pendiente | |
| 29 dic 2026 · mar | `panuelo` · control, frase | Frases sobre el amor y los celos | pendiente | |
| 1 ene 2027 · vie | `no-son-celos-es-control` · v2 D, lista | Celos en la pareja | pendiente | |
| 1 ene 2027 · vie | `frase-que-te-importe` · v2 B, frase en negro | Frases sabias sobre el amor y la vida | pendiente | |
| 1 ene 2027 · vie | `propositos-2027` · v2 E, temporada | Frases sabias sobre el amor y la vida | pendiente | |

**Semanas 3 y 4 de la prueba** (5 y 8 de enero, 12 y 15 de enero): las arma la sesión del martes 29 de diciembre, con el mismo esquema que las semanas 1 y 2:

- **Martes:** un pin A, uno B y uno de control.
- **Viernes:** un pin C o D, uno B y uno E.

**Fotos para el formato A:** `pin_infiel` y `pin_sobrepensar`, que pide Daniel con `v2/prompts_fotos_semanas_3_y_4.md`. Si no llegan, el A de esa semana usa otra foto suya que ya esté en el repo.

**Control:** `nunca-somos-dos` y `bucle-del-telefono`.

**Cola en pausa** (formato anterior, no se publica durante la prueba): `sospecha-o-paranoia`, `lo-que-refleja-el-rival`, `senales-de-control`, `apego-seguro` y `el-libro`.

## Edición en inglés

Arranca el primer martes después de que Daniel confirme que la ficha se ve en Amazon.com: Amazon responde con un captcha a las comprobaciones automáticas, así que no se puede verificar desde acá. Ese martes, si todavía no lo confirmó, se le pregunta. Cada pin lleva el link de `fichas_en.md`: el Kindle (`B0HV1D5P6Z`), que está en Kindle Unlimited. La ficha que tiene que verse es esa: <https://www.amazon.com/dp/B0HV1D5P6Z>. Se publican el mismo martes que los tres en español.

**Confirmado el 7 de diciembre:** Daniel mostró la ficha en Amazon.com, con Kindle (en Kindle Unlimited) y tapa blanda. Arranca el martes 8.

| Fecha | Pin (id en `piezas.mjs` o en `v2/pines_v2.mjs`) | Tablero | Estado | Id del pin |
|---|---|---|---|---|
| 8 dic 2026 | `celos-envidia` · infografía | Jealousy in Relationships | publicado | [1127940669227336198](https://www.pinterest.com/pin/1127940669227336198/) |
| 8 dic 2026 | `cinco-segundos` · frase | Quotes on Love and Jealousy | publicado | [1127940669227336195](https://www.pinterest.com/pin/1127940669227336195/) |
| 8 dic 2026 | `telefono-boca-abajo` · escena (IA) | Jealousy in Relationships | publicado | [1127940669227336200](https://www.pinterest.com/pin/1127940669227336200/) |
| 15 dic 2026 | `celos-retrospectivos` · infografía | Jealousy in Relationships | publicado | [1127940669227866429](https://www.pinterest.com/pin/1127940669227866429/) |
| 15 dic 2026 | `pasado-asiento` · frase | Quotes on Love and Jealousy | publicado | [1127940669227866437](https://www.pinterest.com/pin/1127940669227866437/) |
| 15 dic 2026 | `rival-en-el-pasado` · escena (IA) | Jealousy in Relationships | publicado | [1127940669227866436](https://www.pinterest.com/pin/1127940669227866436/) |
| 22 dic 2026 · mar | `celosa-o-inseguridad` · v2 A, foto (IA) | Jealousy in Relationships | publicado | [1127940669228415455](https://www.pinterest.com/pin/1127940669228415455/) |
| 22 dic 2026 · mar | `frase-acorralar` · v2 B, frase en negro | Deep Quotes About Love and Overthinking | publicado | [1127940669228415458](https://www.pinterest.com/pin/1127940669228415458/) |
| 22 dic 2026 · mar | `sufrir-cuatro-veces` · control, infografía | Jealousy in Relationships | publicado | [1127940669228415456](https://www.pinterest.com/pin/1127940669228415456/) |
| 25 dic 2026 · vie | `test-celos-envidia` · v2 C, test | Jealousy in Relationships | publicado | [1127940669228653446](https://www.pinterest.com/pin/1127940669228653446/) |
| 25 dic 2026 · vie | `frase-llaves` · v2 B, frase en negro | Deep Quotes About Love and Overthinking | publicado | [1127940669228653449](https://www.pinterest.com/pin/1127940669228653449/) |
| 25 dic 2026 · vie | `vision-board-2027` · v2 E, temporada | Deep Quotes About Love and Overthinking | publicado | [1127940669228653448](https://www.pinterest.com/pin/1127940669228653448/) |
| 29 dic 2026 · mar | `revisar-redes` · v2 A, foto (IA) | Jealousy in Relationships | pendiente | |
| 29 dic 2026 · mar | `frase-miedo-a-perder` · v2 B, frase en negro | Deep Quotes About Love and Overthinking | pendiente | |
| 29 dic 2026 · mar | `panuelo` · control, frase | Quotes on Love and Jealousy | pendiente | |
| 1 ene 2027 · vie | `no-son-celos-es-control` · v2 D, lista | Jealousy in Relationships | pendiente | |
| 1 ene 2027 · vie | `frase-que-te-importe` · v2 B, frase en negro | Deep Quotes About Love and Overthinking | pendiente | |
| 1 ene 2027 · vie | `propositos-2027` · v2 E, temporada | Deep Quotes About Love and Overthinking | pendiente | |


## Seguimiento

**15 de diciembre** (los seis pines del 8, a la semana): 82 impresiones en total, 4 clics en el pin y ningún guardado ni clic a Amazon.

| Tipo | Español | Inglés | Clics en el pin |
|---|---|---|---|
| Infografía (celos y envidia) | 15 | 14 | 3 en español, 1 en inglés |
| Frase (cinco segundos) | 13 | 14 | 0 |
| Escena (teléfono boca abajo) | 13 | 13 | 0 |

Todavía no alcanza para elegir formato: Pinterest reparte un pin nuevo de a poco durante semanas. La infografía es la única que se abre, así que por ahora no se cambia nada. La infografía en español figura como promocionada en la API (`has_been_promoted`), pero Daniel no la impulsó (lo confirmó el 15 de diciembre). Con 15 impresiones no hay señal de distribución paga. Si el martes siguiente sigue marcada y sube de golpe, revisar con él si hay alguna campaña activa en el administrador de anuncios.

### Prueba v2: línea de base y medición

**Línea de base, 18 de diciembre** (datos del 8 al 16 de diciembre):

- **Pines del libro:** 12 pines, 118 impresiones, 5 clics al pin, 0 guardados y 0 clics a Amazon.
- **Pines de las agendas** (misma cuenta y período): 7 pines, 346 impresiones.

**Cada martes**, agregar acá una tabla por formato (A, B, C, D, E y control) y por idioma, con:

- impresiones;
- guardados;
- tasa de guardado (guardados / impresiones);
- clics al pin;
- clics a Amazon.

Los datos salen de `PINTEREST_GET_TOP_PINS` o de `PINTEREST_LIST_PINS` con métricas.

**Martes 22 de diciembre** (datos del 15 al 21 de diciembre; Pinterest los da hasta el día anterior):

Los pines v2 y el primer control salieron hoy, así que la primera lectura por formato llega el martes 29. Esta semana solo hay números del formato anterior, que sirven de base.

| Formato | Idioma | Impresiones | Guardados | Tasa de guardado | Clics al pin | Clics a Amazon |
|---|---|---|---|---|---|---|
| A · foto + pregunta | ES / EN | publicado hoy | | | | |
| B · frase en negro | ES / EN | publicado hoy | | | | |
| C · test, D · lista, E · temporada | ES / EN | salen el viernes 25 y el 1 de enero | | | | |
| Control (`sufrir-cuatro-veces`) | ES / EN | publicado hoy | | | | |
| Formato anterior (6 pines del 8 y del 15 de diciembre) | ES | 40 | 0 | 0 % | 1 | 0 |
| Formato anterior (6 pines del 8 y del 15 de diciembre) | EN | 41 | 0 | 0 % | 0 | 0 |

Lectura: los 12 pines viejos quedaron en unas 7 impresiones por semana cada uno, sin guardados ni clics a Amazon (el único clic fue a la infografía de celos retrospectivos en español). Es la base contra la que se mide la prueba. En la misma semana, el pin de agendas que más rindió tuvo 84 impresiones.

**Decisión el martes 19 de enero:** quedan los dos formatos con mejor tasa de guardado y más clics a Amazon. La lectura final se hace a mediados de febrero.
