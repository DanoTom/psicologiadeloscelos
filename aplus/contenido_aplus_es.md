# Contenido A+ · *Psicología de las personas celosas* (Amazon.es)

Vista previa completa: `aplus/es/vista_previa_aplus_es.png`
Imágenes: `aplus/es/` (regenerables con `node aplus/build_aplus.mjs es`)

## Criterio

El A+ tiene que parecerse al libro, no a un anuncio. Por eso:

- **Misma familia visual que la portada:** azul noche, hueso, un solo acento terracota, EB Garamond y Lato.
- **El libro siempre es el real.** El mockup se arma con el archivo de tapa, sin redibujar nada con IA. Así el título nunca sale deformado.
- **Nada de lectores inventados.** No usamos fotos generadas de «personas leyendo el libro». En un libro de autor se leen como publicidad de banco de imágenes y pueden sugerir lectores que no existen. Las escenas van sin rostros, en el lenguaje pictórico de la tapa.
- **La foto del autor es real.** Nunca un retrato generado.
- **Poco texto en las imágenes.** El texto largo va en los campos del editor, que Amazon indexa y se lee bien en el móvil.

## Reglas de KDP que cumple

Máximo cinco módulos. Imágenes JPG en RGB y de menos de 2 MB, sin enlaces, sin precios, sin reseñas de clientes, sin datos de contacto y sin frases que manden al lector fuera de Amazon. Por esa última regla, *El Reflejo* no aparece en el A+: va en la biografía de Author Central. Las imágenes están al doble del tamaño mínimo para que se vean nítidas en pantallas de alta resolución. El editor de KDP permite recortarlas si pidiera otra proporción exacta.

El A+ se publica por tienda. Primero Amazon.es. Después, si el editor ofrece español para Amazon.com y Amazon.com.mx, se copia el mismo contenido.

---

## Módulo 1 · Cabecera
**Tipo:** Standard Image Header with Text (970 × 600)
**Imagen:** `01_cabecera_970x600.jpg`
**Texto alternativo:** Libro Psicología de las personas celosas de Daniel Tommasi sobre fondo azul noche

**Titular:**
Un ensayo sobre el miedo a perder a quien amamos

**Texto:**
Los celos tienen mala prensa y poca explicación. Este libro los toma en serio, sin celebrarlos como prueba de amor y sin despacharlos como un defecto. Recorre lo que pasa por dentro cuando aparece la duda, a partir de escenas de la consulta y de lo que la literatura y la investigación saben hoy. Está escrito para leerse como un ensayo, con la claridad de la divulgación y sin recetas.

## Módulo 2 · Cuatro recorridos
**Tipo:** Standard Four Images & Text (220 × 220 cada imagen)
**Titular del módulo:** Cuatro recorridos
**Imágenes:** `02_recorrido_1_220x220.jpg` a `02_recorrido_4_220x220.jpg`, en este orden

1. **Nunca somos dos**
   Por qué la sombra de un tercero aparece incluso en parejas donde nadie traicionó a nadie, y qué tiene que ver el deseo con eso. Capítulos 1 y 2.
   *Alt:* Ilustración de una mesa para dos con una tercera silla vacía
2. **Lo que el rival refleja de nosotros**
   La diferencia entre celos y envidia, y las dos caras de la inseguridad que los alimentan. Capítulos 3 y 4.
   *Alt:* Ilustración de un hombre de espaldas frente a su reflejo en una ventana
3. **El pasado y la pantalla**
   Los celos hacia una historia que ya terminó y la vigilancia cotidiana que habilita el teléfono. Capítulos 5 y 6.
   *Alt:* Ilustración de un teléfono encendido de madrugada junto a fotos viejas
4. **Amar sin garantías**
   Cuándo la duda se vuelve certeza y control, y cómo convivir con el miedo sin obedecerlo. Capítulos 7 y 8.
   *Alt:* Ilustración de un sillón junto a la ventana y un teléfono boca abajo

## Módulo 3 · Cita
**Tipo:** Standard Image & Light Text Overlay (970 × 300), **con los campos de texto vacíos** para que Amazon no superponga su recuadro sobre la cita. Si el editor exigiera texto, se rehace la cita en formato 970 × 600 para un segundo módulo de cabecera.
**Imagen:** `03_cita_970x300.jpg`
**Texto alternativo:** Cita del libro sobre el sobresalto involuntario y los cinco segundos siguientes

La frase es textual del capítulo 1: «La frontera real pasa entre el sobresalto involuntario y lo que uno hace cinco segundos después.»

## Módulo 4 · Para quién es
**Tipo:** Standard Single Left Image (300 × 300)
**Imagen:** `04_libro_300x300.jpg`
**Texto alternativo:** Ejemplar en tapa blanda de Psicología de las personas celosas

**Titular:**
Para quién es este libro

**Texto:**
Para quien sintió celos y se avergonzó de sentirlos, y para quien convive con los celos de otra persona y quiere entender qué hay detrás. No promete eliminarlos en siete pasos. Ofrece algo más duradero, la posibilidad de entender cómo funcionan para dejar de obedecerlos.

Cuando los celos se convierten en control, el libro lo dice con claridad y señala cuándo hace falta ayuda profesional.

## Módulo 5 · Sobre el autor
**Tipo:** Standard Single Right Image (300 × 300)
**Imagen:** `05_autor_300x300.jpg`. Es la foto real, en tamaño discreto dentro de un campo hueso y con un duotono azul noche suave para que entre en la paleta del libro.
**Texto alternativo:** Retrato de Daniel Tommasi, psicólogo y escritor

**Titular:**
Sobre el autor

**Texto:**
Daniel Tommasi es licenciado en Psicología, psicoterapeuta y escritor. En su trabajo clínico y en sus ensayos explora los vínculos contemporáneos, la memoria, el deseo y las emociones incómodas de la vida cotidiana.

---

## Ilustraciones del módulo 2 (hechas)

Las cuatro ilustraciones están en `aplus/src/ilustraciones/` a resolución completa, para reutilizarlas en Pinterest y *El Reflejo*. Estos fueron los prompts.

Cuatro escenas del libro, sin rostros, en el mismo lenguaje pictórico de la tapa. Conviene generarlas con la ilustración de tapa (`design/assets/cover_art_mirror_seam.png`) como referencia de estilo, y si es posible con la misma herramienta con que se hizo. La serie sirve también para pines de Pinterest y cabeceras de *El Reflejo*.

**Estilo común (agregar a cada prompt):**
> Quiet painterly editorial illustration matching the reference image: matte gouache texture, soft paper grain, muted palette of deep navy, warm bone and charcoal with a single terracotta accent. Still, intimate interior with soft window light, in the spirit of Vilhelm Hammershøi. No faces visible, no text, no logos, no readable screens. Square composition with generous negative space.

1. **Nunca somos dos:** A small dining table set for two in a dim room, two plates and two glasses. A third empty chair stands slightly pulled out, and on the wall behind it falls the faint terracotta shadow of a person who is not there.
2. **Lo que el rival refleja de nosotros:** A man seen from behind, standing at a window at dusk, looking at his faint reflection in the glass. Beside his reflection, a blurred terracotta silhouette, as if someone stood just behind him.
3. **El pasado y la pantalla:** A dark bedroom at 2 a.m. A phone lies on the nightstand, its cold glow lighting the edge of an empty pillow. Next to it, an open shoebox of old printed photographs, one of them slipping out face down.
4. **Amar sin garantías:** A worn armchair by a window in late afternoon light, a terracotta throw over its arm. On the low table in front of it, a phone lies face down beside a cup of tea.


## Cómo cargarlo en KDP

1. En KDP, pestaña **Marketing** → **Administrador de contenido A+** → elegir **Amazon.es** → **Comenzar a crear contenido A+**.
2. Nombre interno: «Psicología de las personas celosas · ES». Idioma: español.
3. Agregar los cinco módulos en el orden de arriba. En cada imagen, subir el archivo, aceptar el recorte que propone el editor (ya tienen la proporción exacta) y pegar el texto alternativo.
4. En el módulo 3, dejar vacíos el titular y el texto. Si el editor no lo permite, avisar y se rehace la cita en 970 × 600.
5. **Aplicar ASIN:** agregar los dos ASIN de la edición en español, tapa blanda y Kindle, para que el contenido aparezca en ambas fichas.
6. Revisar la vista previa de escritorio y de móvil y **enviar para revisión**. Amazon suele tardar hasta 7 días.
7. Si después se publica en Amazon.com o Amazon.com.mx, usar **Duplicar** sobre el contenido aprobado y cambiar la tienda.

## Cuándo reemplazar piezas

- **Cabecera:** cuando llegue la copia de prueba, una foto real del libro sobre una mesa (luz natural, sin otros objetos con marca) puede reemplazar el mockup del módulo 4. La cabecera tipográfica conviene mantenerla.
- **Inglés:** el mismo sistema sirve para el A+ de Amazon.com con la tapa y los textos en inglés.
