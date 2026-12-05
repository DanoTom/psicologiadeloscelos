# Plan de lanzamiento

**Estado:** manuscrito **congelado** tras el último pase editorial (diciembre de 2026). Ninguna crítica nueva entra en la primera edición salvo erratas o errores de hecho. Lo que quede pendiente se anota en el apartado 6, para una segunda edición.

---

## 1. Antes de pulsar «Publicar» (edición en español)

1. **Leer completos dos archivos ya generados:** el PDF interior (`build/psicologia_de_las_personas_celosas_kdp_print.pdf`, 162 páginas) y el EPUB en Kindle Previewer. Buscar solo erratas, no reescribir.
2. **Cargar la tapa blanda en KDP** con los datos de `kdp_metadata/kdp_es_amazon_es.md` (título, descripción HTML, 7 palabras clave, 3 categorías, ISBN `9798148776543`, papel crema, 5,5" × 8,5", sin sangrado).
3. **Subir la portada** `build/portada_psicologia_de_las_personas_celosas_kdp_print.pdf` (lomo 0,4050"). Si el validador de KDP indica otro lomo, el conteo de páginas no coincide: avisar y se regenera con `design/build_covers.py --build mirror`.
4. **Pedir una copia de prueba impresa** desde KDP antes de publicar. Revisar márgenes, lomo, legibilidad del cuerpo de texto y cortes de capítulo en papel. Es la única revisión que ningún PDF reemplaza.
5. **Cargar el eBook Kindle** con el mismo título, subtítulo y autor (para que Amazon vincule ambas fichas) y la portada `build/portada_psicologia_de_las_personas_celosas_kindle.jpg`.
6. **Precios:** tapa blanda €13,99 PVP en Amazon.es (regalía ≈ €5,38) y eBook €4,99. KDP Select durante los primeros 90 días.

**Corrección posterior al envío (diciembre de 2026):** en el capítulo 8, la idea de Phillips sobre «quedar afuera» se atribuía a *Monogamy*, pero no pudo verificarse en ese libro. Su fuente segura es el ensayo «On Being Left Out» (*London Review of Books*, 43(10), 2021). Ya está corregida en el manuscrito y en la bibliografía. El PDF interior regenerado tiene las mismas 162 páginas, así que la portada no cambia. Cuando el libro esté publicado, subir el interior nuevo desde «Editar contenido» en KDP. No hace falta un ISBN nuevo.

## 2. Primeras dos semanas

- **Author Central** (`author.amazon.es` y `author.amazon.com`): reclamar el libro, foto, biografía breve y enlace a *El Reflejo*.
- **Contenido A+:** cinco módulos listos en `aplus/contenido_aplus_es.md` (textos, imágenes y vista previa). Faltan las cuatro ilustraciones del módulo 2 y una foto real del autor.
- **Primeras reseñas:** ofrecer el eBook a lectores reales (suscriptores de *El Reflejo*, colegas) pidiendo una reseña honesta, sin condicionarla. Nunca pagar ni intercambiar reseñas: Amazon las elimina y puede sancionar la cuenta. Las de familiares directos suelen ser borradas.

## 3. Promoción orgánica (en orden de prioridad)

1. ***El Reflejo* (Substack) es el activo principal**, porque ya tiene lectores que conocen la voz del autor. Publicar un ensayo propio adaptado de un capítulo, no un fragmento copiado. El mejor candidato es el capítulo 5 (celos retrospectivos): es el más original del libro y un tema con mucha búsqueda y poca oferta seria. Cerrar con un enlace al libro.
2. **Pinterest:** pines tipográficos con frases del libro sobre el fondo y la paleta de la portada, enlazados a la ficha de Amazon. Candidatas: «No inventa el pañuelo. Inventa el crimen entero a partir del pañuelo», «El pasado no compite contigo, a menos que tú mismo le abras un asiento a la mesa», «La frontera decisiva pasa entre el sobresalto involuntario y lo que uno hace cinco segundos después».
3. **TikTok / Reels:** un mecanismo por video, de 45 a 60 segundos, a cámara y sin consejos rápidos. Ideas: los cuatro sufrimientos de Barthes, los cinco segundos, por qué preguntar por el pasado empeora los celos retrospectivos, el teléfono boca abajo. Probarlo de 4 a 6 semanas y medir clics antes de comprometerse más.

## 4. Edición en inglés (después de la española)

- Al crear la tapa blanda en KDP, Amazon asigna un ISBN. Hay que **incrustarlo y regenerar** antes de subir el interior:
  `python3 design/build_books.py --isbn-en <ISBN>`
- Ficha de subida completa y ordenada en `kdp_metadata/kdp_en_amazon_com.md`: campos de KDP, descripción, categorías, palabras clave, precios y declaración de IA.
- Contenido A+ en inglés listo en `aplus/contenido_aplus_en.md` (imágenes en `aplus/en/`).
- Revisión final hecha (diciembre de 2026): erratas y frases ambiguas corregidas en los capítulos 1, 3, 5, 6, 7 y 8, la misma corrección de Phillips y la credencial. «Licenciado en Psicología» no se traduce «licensed psychologist», que en EE. UU. implica una licencia estatal: ahora dice «psychologist, psychotherapist, and writer» en la contratapa, el colofón y la descripción de KDP.
- Si es posible, que un lector nativo de inglés lea el PDF antes de pedir la copia de prueba.

## 5. Qué no hacer

- No pedir más críticas generales a IA sobre el manuscrito. Cada una encontrará algo, y a esta altura el riesgo es limar la voz del autor, que es justamente lo que las críticas valoran.
- No invertir en publicidad pagada (Amazon Ads) hasta tener al menos 10 reseñas: sin ellas la conversión es baja y el gasto se pierde.

## 6. Pendiente para una segunda edición (no bloquea la publicación)

- Si los lectores perciben el patrón de los capítulos como repetitivo (escena → mecanismo → autor → estudio → regreso a la escena), variar la apertura de uno o dos capítulos de la segunda mitad.
