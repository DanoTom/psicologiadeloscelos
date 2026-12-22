# Estrategia de promoción en Pinterest y TikTok

*Psicología de las personas celosas* y, cuando esté publicada, *Inside the Psychology of Jealous People*. Diciembre de 2026.

## La idea en dos líneas

**Pinterest** sirve para que nos encuentren cuando buscan algo sobre celos. Es gratis, se publica todos los martes y el efecto se acumula durante meses. **TikTok** sirve para llegar a quienes todavía no buscan nada: primero publicamos sin pagar, y solo ponemos unos pocos dólares detrás de lo que ya funciona solo. Las dos redes usan las mismas piezas, con la estética y la voz del libro.

## De dónde partimos

- **Pinterest tarda unas tres semanas** en empezar a mostrar un pin. Los títulos con palabras de búsqueda funcionan mejor. Lo aprendimos con los planners.
- **Pinterest da impresiones, pero pocos clics a Amazon:** con los planners hubo uno en dos meses. Hay que medirlo como un canal lento, que suma vistas y guardados antes que ventas.
- **El español rinde menos en Pinterest:** con los planners, un pin en español tuvo 96 impresiones de promedio y uno en inglés, 247. Igual empezamos por el español, porque es la edición que ya está a la venta. La inglesa se suma cuando tenga su ficha en Amazon.
- **Sin rostros.** Encaja con tu pudor y con el criterio del A+: escenas pictóricas, texto, el libro real y nunca personas generadas por IA.
- **Video o carrusel.** En TikTok, el video llega a más gente nueva y el carrusel de fotos genera más interacción y más guardados ([Buffer](https://buffer.com/resources/data-best-content-format-social-media/), [Metricool](https://metricool.com/tiktok-study/)). Por eso cada publicación sale en los dos formatos, hechos con las mismas imágenes.
- **Diciembre es el mes más caro para la publicidad**, por las compras de fin de año, y enero suele ser de los más baratos. Diciembre es para probar sin pagar, y los impulsos pagos arrancan en enero.
- **La prueba de 2 dólares en tu otra cuenta (libro en inglés) dejó una lección.** Las visualizaciones llegaron rápido y en buena cantidad, pero de hispanohablantes. Promote quedó en automático, con la audiencia predeterminada, y TikTok no se guía por el idioma del libro: se guía sobre todo por la región de la cuenta (desde dónde se creó y se usa, o sea Argentina) y por quiénes interactúan primero ([Tokportal](https://www.tokportal.com/learn/reach-us-tiktok), [Metricool](https://help.metricool.com/en/article/how-location-works-on-tiktok-when-publishing-with-metricool-tlq8xn/)). De ahí salen tres reglas:
  1. **Nunca la audiencia automática.** Siempre «Personalizado», eligiendo países (ya comprobaste que se puede, incluso por ciudad). Los pasos están más abajo.
  2. **Lo orgánico de una cuenta manejada desde Argentina llega sobre todo a hispanohablantes.** Al libro en español eso le conviene; al inglés le juega en contra.
  3. **El libro en inglés empieza por Pinterest**, donde manda lo que la gente busca y no la región de la cuenta. Ahí el inglés ya rindió 2,5 veces más que el español.

## A quién le hablamos

1. **Quien siente celos y se avergüenza de sentirlos.** Es el lector central del libro: los cinco segundos, Barthes, los celos retrospectivos.
2. **Quien convive con los celos de otra persona.** Las señales de control, sospecha o paranoia, celos o envidia.
3. **Lectores de psicología y de ensayo.** Las frases, BookTok, los autores del libro (Barthes, Proust, Freud, Shakespeare).

También están los colegas que ya te siguen en Pinterest por los planners: un psicólogo puede recomendarle el libro a un paciente.

**Regla de tono:** el libro no da recetas, así que la promoción tampoco. Explicamos cómo funcionan los celos, sin «5 tips». Un título puede usar las palabras con que la gente busca («¿celos o intuición?») siempre que el contenido le dé algo real a quien hace clic.

## Las piezas: un solo sistema para las dos redes

| Pieza | Qué es | Quién la hace | Dónde va |
|---|---|---|---|
| **Infografía** | Un mecanismo del libro explicado en una imagen: tabla, lista o bucle | Yo, por código: el texto sale exacto y sin la etiqueta de IA | Pinterest |
| **Frase** | Una frase textual del libro sobre azul noche, con el libro en 3D | Yo | Pinterest y diapositivas de TikTok |
| **Escena** | Una ilustración sin rostros con una situación de celos y una línea de texto | Vos generás la imagen en ChatGPT y yo la compongo | Pinterest y la primera diapositiva de TikTok |
| **Video corto** | Unos 20 segundos con movimiento, texto que entra palabra por palabra, un recurso del libro hecho imagen y sonido propio | Yo | TikTok, y también como pin de video |
| **Carrusel** | Seis o siete diapositivas verticales: escena, mecanismo, frase del libro y el libro | Yo | TikTok |
| **Producto** | El libro en 3D con «Nadie decide volverse celoso» | Yo | Pinterest, una vez por mes |

**Reglas fijas**

- Lo que se presenta como frase del libro es textual. Lo demás es una paráfrasis fiel, y cada pieza indica el capítulo de donde sale.
- El texto en español va con tuteo neutro, como el libro, porque el público está repartido entre España y Latinoamérica.
- El libro que aparece es siempre el real: el mockup se arma con la tapa. Nunca va un libro dibujado por IA.
- Las escenas no muestran rostros: solo figuras de espaldas o en sombra. Las imágenes hechas con IA se declaran como tales; Pinterest y TikTok suelen detectarlas solos por sus metadatos ([TikTok](https://newsroom.tiktok.com/helping-people-spot-and-understand-aigc-on-tiktok?lang=en-150)).
- El contenido sobre control y maltrato siempre cierra indicando que se busque apoyo, y nunca se promociona pagando.

**Todo sale de un solo archivo.** Los textos están en `promocion/piezas.mjs`, y `node promocion/build_promo.mjs` genera las imágenes, los carruseles y las fichas con título, descripción y texto alternativo. Para sumar una pieza, se agrega al archivo y se vuelve a correr el generador. Cada video corto es un archivo propio en `promocion/video/` y se genera con `node promocion/video/render_video.mjs cinco_segundos`.

---

## Pinterest

### Cuenta y tableros

Usamos **la misma cuenta** que los planners, así no arrancamos de cero, y la rutina semanal pasa a esta sesión, los martes mientras la campaña de los planners queda en pausa. Conviene que la biografía del perfil diga las dos cosas, algo como «Psicólogo y autor. Herramientas para el consultorio y ensayos sobre los vínculos». Los tableros siguen siendo de un solo idioma.

| Tablero | Idioma | Qué va |
|---|---|---|
| Celos en la pareja | Español | Infografías, escenas y el libro |
| Frases sobre el amor y los celos | Español | Frases |
| Jealousy in Relationships | Inglés | Lo mismo, cuando salga la edición inglesa |
| Quotes on Love and Jealousy | Inglés | Frases en inglés |

Las descripciones de cada tablero están en `promocion/pinterest/fichas_es.md` y `fichas_en.md`.

### Ritmo

**Tres pines del libro por martes.** Con la campaña de los planners en pausa, son los únicos pines nuevos de la cuenta. Cada semana va una mezcla de formatos, para ver cuál rinde.

**Primeras cinco semanas, en español (listas):**

| Martes | Pin 1 | Pin 2 | Pin 3 |
|---|---|---|---|
| 8 de diciembre | Celos y envidia (infografía) | Los cinco segundos (frase) | El teléfono boca abajo (escena) |
| 15 de diciembre | Celos retrospectivos: el bucle (infografía) | El pasado no compite contigo (frase) | El rival que vive en el pasado (escena) |
| 22 de diciembre | Sufrir cuatro veces (infografía) | El pañuelo (frase) | Nunca somos dos (escena) |
| 29 de diciembre | Sospecha o paranoia (infografía) | El bucle del teléfono (infografía) | Lo que refleja el rival (escena) |
| 5 de enero | Señales de control (infografía) | Apego seguro (infografía) | El libro (producto) |

**Desde el 12 de enero:**

- Entran las escenas nuevas de ChatGPT (ver abajo) e infografías nuevas.
- Es temporada de San Valentín: en enero y febrero suben las búsquedas sobre pareja, así que conviene tener pines andando antes del 14 de febrero.
- **El inglés** arranca el primer martes después de que la edición inglesa tenga su ficha en Amazon.com, con tres pines por semana en el mismo orden. Las 15 piezas en inglés ya están hechas. El español baja entonces a dos pines por semana.
- Cada dos semanas, uno de los videos de TikTok se sube también como pin de video.

### Títulos, descripciones y links

- **Título:** la frase que alguien escribiría en el buscador, de 100 caracteres como máximo. Por ejemplo: «¿Celos o intuición? Cuatro preguntas para distinguir sospecha de paranoia».
- **Descripción:** una idea del capítulo, el libro y su autor, y tres etiquetas. Todas están escritas en las fichas.
- **Texto alternativo:** siempre.
- **Links:** van a la ficha del Kindle, que está en Kindle Unlimited y desde la que también se elige la tapa blanda. El pin del producto va a [Amazon.es](https://www.amazon.es/dp/B0HTKCGZJZ). Las infografías, frases y escenas van a [Amazon.com](https://www.amazon.com/dp/B0HTKCGZJZ), que es la tienda que usa Latinoamérica para el Kindle; el ASIN es el mismo en todas las tiendas. Si más adelante creás etiquetas de **Amazon Attribution** (una por canal, para saber qué vende), reemplazan a estos links en `piezas.mjs`. A las seis semanas se ajusta según los datos.

### Qué miramos

Una vez por mes, en la sesión del martes: impresiones, guardados y clics salientes por pin, y clics y ventas por etiqueta de Attribution. A las ocho semanas comparamos los formatos y le damos más lugar al que junte más guardados y clics.

---

## TikTok

### Cuenta

- **Sin perfil personal: cuentas de libros, una por idioma.** Daniel no quiere un perfil con su nombre.
  - **@cozypagefinds** (nombre visible «bigsisterbookclub») es la cuenta de libros en inglés, donde ya está el libro de Emily J. Winters. Sigue así, en inglés.
  - **Para los libros en español, «Psicología en libros»**, una cuenta nueva, también de libros y sin su nombre. Creada el 6 de diciembre. Su usuario es @psicologiaenlibros.
  - **Los videos no cambian.** El cierre muestra el libro y su autor, como cualquier cuenta que presenta libros. Los textos dicen «el libro… del psicólogo Daniel Tommasi lo explica» en vez de «un psicólogo lo explica».
- **Por qué no los dos idiomas en una cuenta:** TikTok prueba cada video nuevo primero con los seguidores y con gente cercana a la cuenta, por región e idioma. Desde Argentina, un video en inglés se prueba con hispanohablantes y se apaga rápido, como pasó con la prueba de los 2 dólares. Además, quien sigue la cuenta por un idioma se encuentra con videos en el otro. Una cuenta, un idioma.
- **Uno de cada tres videos, sobre otro libro** (acordado con Daniel el 8 de diciembre; arranca el miércoles 9 con Barthes). Una cuenta llamada «Psicología en libros» que solo muestra un libro se lee como un aviso, se sigue menos y llega a menos gente. Salen de la bibliografía comentada y de lo que el manuscrito ya trabaja de cada autor: Barthes (*Fragmentos de un discurso amoroso*), Byung-Chul Han (*La agonía del Eros*), Eva Illouz (*Por qué duele el amor*), Adam Phillips (*Monogamia*) y Alexandra Kohan (*Y sin embargo, el amor*). El formato es el mismo: una pregunta, la idea del libro explicada en pasos y el libro al final, con una tarjeta tipográfica (título, autor y año) en vez de la tapa. Son recomendaciones de verdad: no mencionan el libro de Daniel ni llevan «Tu marca». Las frases entre comillas, solo si son textuales y están verificadas en el manuscrito.
- **Imágenes propias para cada video** (desde el 8 de diciembre): una por momento (el gancho y cada paso), con estética de fotograma de documental de divulgación y una paleta distinta por video. Cada martes van los prompts junto con los guiones (ver `tiktok/es/imagenes/`); Daniel las genera en ChatGPT, un chat por video, sin imagen de referencia, y las manda en un zip.
- **Presentar, no reseñar.** Cuando el libro es propio (o de Emily J. Winters), el video lo presenta («del libro…») y lleva «Tu marca» en la divulgación de contenido. Lo que no conviene es hacerlo pasar por la reseña de un lector independiente: TikTok pide declarar la promoción de lo propio. Si se quiere el aire de cuenta de reseñas, se pueden sumar libros de otros autores que de verdad se recomienden. Eso le da variedad y credibilidad.
- **Por ahora, cuenta personal** (decidido el 7 de diciembre). Pasarla a empresa da, sobre todo, el link en el perfil sin los 1.000 seguidores. Pero con pocos seguidores TikTok pide registrar el negocio: nombre legal, dirección y verificación por llamada o SMS ([Stan](https://stan.store/blog/tiktok-link-bio-requirements-2026-guide/), [Linktree](https://linktr.ee/blog/how-to-add-a-linktree-to-your-tiktok-bio), [Bitly](https://bitly.com/blog/tiktok-link-in-bio/)).
  - **La dirección no decide quién ve los videos.** La cuenta ya es argentina porque la usás desde Argentina (lo mostró la prueba de los 2 dólares). Dar tu dirección real no la hace «más argentina». Inventar una de Estados Unidos va contra las reglas, pone en riesgo la cuenta y no ayudaría.
  - **No nos falta nada sin ella.** Nuestro sonido es original, Promote funciona en cuentas personales y la audiencia «Personalizado» llega a España, México y Estados Unidos igual.
  - **Mientras tanto, el texto dice «Búscalo en Amazon con ese título»** y un comentario fijado da el título completo. La búsqueda funciona: el 7 de diciembre, en Amazon.com, «psychology of jealous people» mostraba la edición inglesa en tercer lugar. Arriba aparece otro libro, de otro autor, con un título casi igual (*The Psychology of Jealous People*). Por eso los textos en inglés dicen siempre «Inside the Psychology of Jealous People» y nombran a Daniel Tommasi. Si en enero, para los impulsos de «Visitas al sitio web», hace falta el link, la registrás con tus datos reales de consultorio (por ejemplo, tu monotributo). A los 1.000 seguidores, el link llega solo.
- **Sin música (decidido el 8 de diciembre).** Daniel prefiere cómo salen los videos solo con los efectos (vibración, tic, golpe), así que desde ahora cada video sale en una sola versión, `<video>.mp4`, y se sube sin agregarle música. Es sonido original, así que se puede promocionar. La plantilla ya no suma el fondo de piano: `music: true` en un guion lo vuelve a poner si algún día hace falta. Los videos ya publicados quedan como están.
- **Música, para el registro:** solo se pueden promocionar videos con sonido original o con música de la Commercial Music Library ([TikTok](https://ads.tiktok.com/help/article/about-promote-on-tiktok?lang=en), [biblioteca](https://ads.tiktok.com/resources/help/article/commercial-music-library)). Hasta el 8 de diciembre cada video salía en dos versiones:
  - **`<video>.mp4`, con música propia:** un fondo suave de piano y acordes compuesto por código para el video, más los efectos (vibración, tic, golpe). Es sonido original: se publica tal cual y se puede promocionar.
  - **`<video>_sin_musica.mp4`, solo con los efectos:** para poner en la app una pista de la biblioteca comercial. Al subirlo, tocá «Agregar sonido», elegí la pista y en «Volumen» dejá el sonido original cerca del 50 % y la música un poco más baja, para que se sigan oyendo el tic y la vibración.
  - **La música de Canva** sirve para publicar, pero si TikTok reconoce la pista puede silenciarla o no dejar promocionar el video. Para lo que se vaya a promocionar, mejor nuestra música o la biblioteca comercial.
- **Biografía de la cuenta en español** (hasta 80 caracteres): «Libros de psicología, explicados en un minuto. Celos, amor y vínculos.». La foto puede ser una de las ilustraciones de los videos.
- **Idioma:** **español primero.** Es tu idioma, es la edición que ya se vende y es el público al que TikTok le muestra una cuenta manejada desde Argentina. No conviene mezclar idiomas en una misma cuenta. Una cuenta del libro en inglés manejada desde Argentina arranca en desventaja, como mostró la prueba de los 2 dólares, así que el inglés queda para Pinterest (ver «El libro en inglés», más abajo).

### Formatos, sin mostrar la cara

1. **Video corto didáctico, el formato principal.** Dura entre 30 y 35 segundos y está hecho con las reglas de abajo. El modelo es «¿Por qué sientes celos aunque tu pareja no haya hecho nada?», listo en `promocion/tiktok/es/videos/celos-sin-motivo.mp4`.
2. **Carrusel de fotos:** seis o siete diapositivas. Escena con gancho → el mecanismo en tres o cuatro frases cortas → la frase textual del libro → el libro. Sirve para alternar, porque junta más guardados.
3. **Opcional, cuando quieras:** tu voz leyendo el texto del video, sin mostrarte. Es el salto de calidad más grande que se puede hacer sin cámara, y un audio propio se puede promocionar. Con tu grabación, saco los subtítulos sincronizados palabra por palabra.

Los videos de 30 a 40 segundos hechos con las diapositivas del carrusel quedan como reserva. Son correctos, pero se mueven poco para TikTok.

### Cómo es un video que retiene sin perder seriedad

**El mensaje primero, con tono didáctico.** La referencia, aprobada por vos, es la divulgación científica al estilo Veritasium, pero de psicología. El prototipo «Los cinco segundos» funcionaba visualmente, pero era elíptico: el gancho («Deja el teléfono boca abajo») se leía como una orden al espectador, nunca aparecía la palabra «celos» y la idea quedaba en metáforas («ya escribiste la novela entera»). Nuestro fuerte es lo que un psicólogo puede explicar con claridad, así que cada video:

- **Nombra el tema en el primer segundo.** «Celos» aparece en el gancho. Además, TikTok funciona mucho como buscador.
- **Hace una pregunta que el espectador se hace y la responde.** Nada de alusiones que haya que descifrar.
- **Explica en pasos numerados con nombre:** 1 · La alarma, 2 · La historia, 3 · La elección.
- **Usa una situación concreta como puerta de entrada**, en una o dos frases. Didáctico no quiere decir abstracto.
- **Explica mecanismos, no da recetas.** La regla del libro sigue valiendo: nada de «5 tips». Cuando aparece qué hacer, sale del libro y se presenta como opción, no como receta.
- **Cierra con la idea del capítulo en una frase**, la fuente y el libro.

**Lo que dice TikTok** en su guía oficial para anunciantes ([buenas prácticas creativas](https://ads.tiktok.com/help/article/creative-best-practices)):

- La propuesta tiene que estar en los primeros 3 segundos y el gancho, en los primeros 6.
- Ayudan el texto en pantalla, las transiciones y los gráficos, y el sonido.
- Formato vertical 9:16, con el texto dentro de la zona segura.
- Rinde más un estilo cercano que uno publicitario demasiado pulido.
- Conviene probar de 3 a 5 piezas bien distintas.

**Cómo lo aplicamos**, con «¿Por qué sientes celos aunque tu pareja no haya hecho nada?» como modelo:

- **Desde el primer cuadro se lee la pregunta y algo se mueve:** el teléfono vibra sobre la mesa, con su sonido. No hay pantalla negra ni logo al principio.
- **La situación, en dos frases:** «Su teléfono vibra sobre la mesa. Y sientes un vuelco en el estómago.»
- **La respuesta, en tres pasos que salen del capítulo 1:**
  1. **La alarma:** ese primer sobresalto no lo eliges. Es una alarma vieja, anterior a las palabras.
  2. **La historia:** casi nunca reaccionamos al hecho, sino a la historia que armamos a su alrededor («¿Quién le escribe a esta hora?»).
  3. **La elección:** lo que haces después, sí lo eliges. Corre una cuenta regresiva real de cinco segundos, con tic de reloj. Se tachan revisar su teléfono, interrogar y castigar con silencio, y quedan hacer una pausa y decirlo sin acusar, las dos salidas que propone el capítulo 8.
- **La idea del capítulo en una frase, con su fuente:** «La diferencia no está entre sentir celos o no sentirlos. Está en lo que haces cinco segundos después.»
- **El libro aparece solo al final**, durante 3 segundos, con una invitación a seguir la cuenta y sin «¡comprá ya!».
- **Algo cambia cada 3 a 5 segundos**, y el texto entra palabra por palabra, al ritmo de lectura.
- **En bucle:** el último cuadro empalma con el primero, así que si alguien lo mira dos veces el corte no se nota.
- **La seriedad la dan la paleta y la tipografía del libro.** Sin emojis, sin voces sintéticas y sin efectos de moda como zooms bruscos o glitch.

**Formatos de gancho que hoy rinden** (biblioteca de Volume, TikTok e Instagram, 3 de diciembre de 2026; datos en inglés):

| Formato | Publicaciones que despegaron | Cómo lo usamos |
|---|---|---|
| «¿Por qué la gente [hábito común]?» | 1.028, de 831 cuentas. Es la muestra más grande | «¿Por qué sientes celos aunque tu pareja no haya hecho nada?» (el modelo) |
| «Si te pasa [situación], tienes que saber esto» | 556, de 474 cuentas | «Si sientes celos y te avergüenzas de sentirlos, tienes que saber esto» |
| «POV: [situación reconocible]» | 342, de 269 cuentas | «POV: su teléfono vibra y en cinco segundos ya imaginaste todo» |
| «Día [N] de [un objetivo]» | 75, de 57 cuentas | Serie: «Pregunta 3 de 30 sobre los celos que nadie te responde». Junta seguidores |
| «Ranking de [opciones] por nivel» | 74, de 57 cuentas | Con cuidado: «De lo esperable a la señal de alarma». Sin diagnosticar |
| «[Algo] antes y después de [un cambio]» | 25, de 24 cuentas | Poco útil para el libro |

Hay que leerlo con cautela: cuenta solo publicaciones que ya despegaron (11 veces o más su alcance habitual), no la probabilidad de que un formato funcione. Aun así, los dos formatos con más casos son los de pregunta y explicación, que es justamente el tono didáctico. En casi todos domina la persona hablando a cámara, y en segundo lugar la voz en off: **tu voz, sin mostrarte, es el paso que más acercaría estos videos a lo que funciona.**

**Probar ganchos.** El cuerpo del video se mantiene y cambian los primeros 4 segundos. Probamos de a uno, con semanas de distancia y no el mismo día, porque TikTok castiga el contenido repetido.

**Cómo se hacen.** Cada video es un guion corto en su propio archivo, y la plantilla `promocion/video/didactico.mjs` calcula los tiempos según la cantidad de texto, arma las capas y los efectos de sonido. Hay pasos de texto, de esquema animado y de cuenta regresiva. Un Chrome sin pantalla captura los 30 cuadros de cada segundo y FFmpeg arma el MP4 con el sonido. Es el mismo método de [HyperFrames](https://github.com/heygen-com/hyperframes), el proyecto de código abierto de HeyGen (96 mil estrellas en GitHub), resuelto sin descargar nada. Las otras referencias que miré:

| Proyecto | Qué es | Para qué nos sirve |
|---|---|---|
| [HyperFrames](https://github.com/heygen-com/hyperframes) | Video escrito en HTML y animado con GSAP. Licencia Apache 2.0 | El método que usamos. Se puede instalar si alguna vez queremos su editor |
| [Remotion](https://github.com/remotion-dev/remotion) | Video escrito en React, 78 mil estrellas. Gratis para personas y equipos de hasta 3 | Su [plantilla de TikTok](https://github.com/remotion-dev/template-tiktok) saca subtítulos de una voz con Whisper: el camino si grabás tu voz |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | Animaciones explicativas con código. MIT | Ideas para infografías animadas |
| [Revideo](https://github.com/redotvideo/revideo) | Variante de Motion Canvas pensada para generar muchos videos. MIT | Plantillas con texto variable |
| [Editly](https://github.com/mifi/editly) | Montaje de clips por línea de comandos. MIT | Montajes simples de imágenes y clips |

**Mejoras posibles:** tu voz con subtítulos sincronizados, e imágenes de ChatGPT en la mayor resolución posible para los primeros planos. En los videos actuales, la ilustración se amplía unas 2,4 veces al principio.

«Los cinco segundos», la versión elíptica, queda como referencia visual y no se publica.

### Ritmo y texto

- **Tres publicaciones por semana**, alternando carrusel y video. Una hora fija ayuda: arrancá a las 20 h de Argentina y a las dos semanas la ajustamos con lo que muestren las estadísticas sobre cuándo está activa tu audiencia.
- **Texto de la publicación:** la primera línea dice el gancho con las palabras que la gente busca (TikTok funciona mucho como buscador). Después, el libro y su capítulo, «Búscalo en Amazon con ese título» y de tres a cinco etiquetas. El link no va en el texto, porque ahí no se puede tocar.
- **Comentarios:** respondé breve. Como psicólogo, mejor no dar indicaciones clínicas a una persona concreta en público. Una respuesta base: «Gracias por contarlo. No puedo opinar sobre un caso sin conocerlo, pero el capítulo 7 trabaja justo esa diferencia».
- **El libro está en Kindle Unlimited** (KDP Select). Hay que decirlo en el final del video o la última diapositiva, y en el texto de la publicación: «Incluido en Kindle Unlimited» convierte mucho mejor que un precio. Ya figura en las descripciones de los pines.

### Cómo se sube cada video

1. **El video** (`<video>.mp4`), que trae solo los efectos de sonido. No le agregues música.
2. **Portada:** «Editar portada» y elegí el primer cuadro, el de la pregunta. Si te deja subir una imagen, usá `<video>_portada.jpg`.
3. **Texto:** pegá el de `<video>_texto.md`, con sus etiquetas.
4. **Más opciones:**
   - «Quién puede ver»: todos. Comentarios, Dúo y Stitch activados.
   - «Contenido generado por IA»: activado. Las ilustraciones de fondo son de IA, y en Pinterest lo declaramos igual.
   - «Divulgación de contenido» → «Tu marca», porque el video presenta tu propio libro. Las reglas de TikTok lo piden, y el video se puede seguir promocionando.
   - «Subir en alta calidad», si aparece, activado. Sin ubicación.
5. **Apenas se publica:** escribí el comentario del `_texto.md` y fijalo. Respondé los comentarios de la primera hora.
6. **No lo borres** aunque arranque lento: TikTok sigue mostrando videos durante días.

Si preferís dejarlos programados, desde la computadora, en TikTok Studio, podés subirlos y programarlos con unos días de anticipación.

**Semana del 7 de diciembre, a las 20 h de Argentina:**

| Día | Video |
|---|---|
| Lunes 7 | ¿Por qué sientes celos aunque tu pareja no haya hecho nada? (`celos-sin-motivo`) |
| Miércoles 9 | ¿Por qué los celos duelen tanto? (`barthes-cuatro-veces`), el primero sobre otro libro: *Fragmentos de un discurso amoroso*, de Barthes. Lo adelantamos a pedido de Daniel, cuando la cuenta pasó los 60 seguidores, para que el follow ya valga la pena. «Celos o envidia» pasa al lunes 21 |
| Viernes 11 | ¿Por qué preguntar por el pasado de tu pareja no te calma? (`celos-retrospectivos`) |

**Semana del 14 de diciembre, a las 20 h de Argentina** (hechos el martes 8):

| Día | Video |
|---|---|
| Lunes 14 | ¿Por qué compartir la ubicación no te da paz? (`compartir-ubicacion`, cap. 6) |
| Miércoles 16 | ¿Por qué algunas personas dan celos a propósito? (`dar-celos`, cap. 2) |
| Viernes 18 | ¿Las personas seguras no sienten celos? (`personas-seguras`, cap. 4) |

El lunes 14 me mandás capturas de las estadísticas de los tres (visualizaciones, tiempo promedio, porcentaje que lo mira completo, visitas al perfil). Con eso elegimos el primero que se promociona y el gancho de los videos siguientes.

**Semana del 21 de diciembre, a las 20 h de Argentina** (hechos el martes 15):

| Día | Video |
|---|---|
| Lunes 21 | ¿Por qué te molesta que tu pareja admire a otra persona? (`celos-o-envidia`, cap. 3) |
| Miércoles 23 | ¿Son celos o es intuición? (`celos-o-intuicion`, cap. 7) |
| Sábado 26 | ¿Por qué los celos te hacen sentir que no alcanzas? (`illouz-duele-el-amor`), el segundo sobre otro libro: *Por qué duele el amor*, de Eva Illouz. El viernes 25 es Navidad y la noche del 24 casi nadie mira el teléfono |

Los tres salieron con una ilustración del libro de respaldo. Las 13 imágenes propias están pedidas en `tiktok/es/imagenes/prompts_semana_21dic.md`: cuando lleguen, se rehacen con el mismo comando.

**Semana del 28 de diciembre** (hechos el martes 22): dos narrados, con la voz A1, música suave y sin el nombre del autor, el formato que aprobó Daniel el 17. Cada uno con su versión en inglés para @cozypagefinds a las 21 h. Esa semana también salen los carruseles diarios de las 13 h (14 h en inglés): los temas de los videos no repiten los pasajes de los carruseles.

| Día | Video |
|---|---|
| Martes 29, 20 h | ¿Por qué cuanto más le preguntas, más se cierra? (`cuanto-mas-preguntas`, en inglés `the-harder-you-ask`): el baile entre el apego ansioso y el evitativo (cap. 4). No usa a Sebastián ni la persiana, que ya salen en el carrusel del 23 |
| Sábado 2 de enero, 20 h | ¿Por qué te duele que tu pareja tenga una vida sin ti? (`una-vida-sin-ti`, en inglés `a-life-without-you`): Adam Phillips y la exclusión, y por qué el mundo propio del otro le da peso a que te elija (cap. 8) |

Guiones en `video/narrados_29dic.mjs`, con imágenes propias ya hechas (reusadas con otro sentido).

**Lote 1, en español (listo):**

| Publicación | Formato | Qué cuenta |
|---|---|---|
| ¿Por qué sientes celos aunque tu pareja no haya hecho nada? | Video didáctico, listo | La alarma, la historia y la elección (cap. 1) |
| ¿Por qué preguntar por el pasado de tu pareja no te calma? | Video didáctico, listo | La ilusión, el bucle (con un esquema animado) y el agua salada (cap. 5) |
| ¿Por qué te molesta que tu pareja admire a otra persona? | Video didáctico, listo (y el carrusel) | Lo que hay de celos, lo que hay de envidia y la prueba de la garantía (cap. 3) |

**Lote 2, en español (listo):**

| Publicación | Formato | Qué cuenta |
|---|---|---|
| ¿Por qué compartir la ubicación no te da paz? | Video didáctico, listo | La promesa, los ángulos ciegos y el cambio de la confianza al control. Cierra con la frase textual de la aplicación que no entra en la cabeza del otro (cap. 6) |
| ¿Por qué algunas personas dan celos a propósito? | Video didáctico, listo | El atajo, el efecto («Todavía le importo», textual) y el préstamo con intereses impagables (cap. 2) |
| ¿Las personas seguras no sienten celos? | Video didáctico, listo | El mito, lo que contaron en el estudio de 1997 y la diferencia: el umbral y la respuesta (cap. 4) |

**Lote 3, en español (listo):**

| Publicación | Formato | Qué cuenta |
|---|---|---|
| ¿Son celos o es intuición? | Video didáctico, listo | Los cuatro criterios para orientarse (señal o patrón, la historia propia, las respuestas, qué te haría cambiar de opinión) y la aclaración de que no son un diagnóstico (cap. 7) |
| ¿Por qué los celos te hacen sentir que no alcanzas? | Video didáctico sobre otro libro, listo | El argumento de Eva Illouz en *Por qué duele el amor*, tal como lo cuenta el capítulo 3: antes el valor venía de afuera, hoy depende de que te elijan, y por eso cada mirada a otro cae como una sentencia |

**Próximos temas** (salen del libro, tres por semana): sufrir cuatro veces; el bucle del teléfono; el mito de «yo no soy celoso» (cap. 4); el juicio del martes (cap. 7); el pañuelo de Otelo; lo que no se dice cambia de lugar (cap. 1); amar sin garantías (cap. 8). El baile que multiplica la sospecha y la exclusión (cap. 8) ya salieron como narrados de la semana del 28.

### Pagar poco y solo detrás de lo que ya funciona

- **Diciembre, sin pagar.** Tres semanas de publicaciones para ver qué gancho retiene.
- **Desde enero, un impulso por semana:** la mejor publicación de la semana anterior, medida a las 72 horas por la retención (cuánto del video se mira) y los guardados. Promote funciona sobre videos: si no te deja promocionar un carrusel, promocioná su versión en video.
- **Presupuesto:** de 3 a 5 dólares por impulso, durante uno o dos días. Son entre 20 y 30 dólares por mes, con un tope de 40.
- **Objetivo:** alternamos dos. Primero «Visitas al sitio web», con el link de Amazon y su propia etiqueta de Attribution, para medir clics y ventas reales. Después «Visualizaciones» o «Visitas al perfil», para sumar seguidores. Con montos tan chicos, una sola prueba no dice mucho: decidimos después de cuatro a seis impulsos.
- **Audiencia: siempre personalizada, nunca la predeterminada.** Es la lección de la prueba de los 2 dólares.
  - **Países:** España, México y Estados Unidos, donde el libro se compra fácil.
  - **Argentina** queda para lo orgánico: el alcance es barato, pero comprar en Amazon desde ahí tiene mucha fricción.
  - **Edad y género:** de 25 a 54 años, todos los géneros.
  - **Intereses:** los más cercanos a libros y lectura, relaciones y educación.
- **No se promociona** el contenido sobre control y maltrato. Se publica igual, sin pagar.

**Cómo armar el impulso, paso a paso** (en la app; los nombres pueden variar un poco según la versión):

1. En el video, tocá los tres puntos (o «Más») y después **Promocionar**.
2. **Objetivo:** el que indique esa semana, «Visitas al sitio web» o «Visualizaciones / Visitas al perfil».
3. **Audiencia:** elegí **«Personalizado»** (en inglés, *Create your own*) y no la predeterminada (*Default audience*). Completá:
   - **Ubicación:** sacá Argentina y sumá España, México y Estados Unidos.
   - **Edad:** 25 a 34, 35 a 44 y 45 a 54.
   - **Género:** todos.
   - **Intereses:** libros y literatura, relaciones, educación.
4. **Presupuesto y duración:** de 3 a 5 dólares, en uno o dos días.
5. Antes de pagar, mirá el resumen: tiene que decir la audiencia personalizada y los tres países.

**Comprobado por vos:** en «Personalizado» se puede elegir país e incluso ciudad, además de edad y género. Así que la segmentación por países funciona desde tu cuenta, y no hace falta Ads Manager, que exige al menos 20 dólares por día.

### El libro en inglés

- **Pinterest primero.** Es la red donde el inglés funciona desde tu cuenta: los pines se muestran según lo que la gente busca, no según desde dónde publicás. Los dos tableros en inglés ya están creados y las 15 piezas, hechas: arrancan el primer martes después de que confirmes que la ficha se ve en Amazon.com (ver `pinterest/publicados.md`). Los pines llevan al Kindle (`B0HV1D5P6Z`, en Kindle Unlimited); la tapa blanda es `B0HV128YTQ`.
- **TikTok en inglés, en @cozypagefinds y con poco esfuerzo.** Una cuenta manejada desde Argentina llega sobre todo a hispanohablantes. Ahí van pocos videos en inglés y cada tanto un impulso pagado con audiencia personalizada en Estados Unidos, Reino Unido, Canadá y Australia, sabiendo que lo orgánico no va a acompañar.
  - **Dos videos listos**, con la misma plantilla y las frases textuales de la edición inglesa: «Why do you feel jealous when your partner hasn’t done anything?» (cap. 1) y «Why does asking about your partner’s past never calm you down?» (cap. 5, celos retrospectivos, que en inglés es un tema muy buscado). Están en `tiktok/en/videos/`, con sus textos.
  - **Cuándo:** el primero, cuando el Kindle en inglés se vea en Amazon.com; el segundo, tres o cuatro días después. A las 21 h de Argentina (19 h en Nueva York). A las 72 horas, 5 dólares al que mejor retenga.
- **Para tu otra cuenta, la del libro en inglés:** no más impulsos con la audiencia predeterminada. La próxima prueba: 5 dólares con audiencia personalizada en Estados Unidos, Reino Unido, Canadá y Australia, y comparamos con la anterior. El texto en pantalla, la descripción y las etiquetas van siempre en inglés, aunque al principio pese más la región que el idioma.

### Qué miramos

- **Cada semana, en TikTok:** visualizaciones, tiempo promedio de reproducción, porcentaje que mira el video completo, visitas al perfil y seguidores nuevos.
- **De cada impulso:** costo, visualizaciones, visitas al perfil y clics.
- **En Amazon:** clics y compras por etiqueta de Attribution, y ventas y páginas leídas de Kindle Unlimited por tienda en el panel de KDP (España, Estados Unidos y México).
- **Decisión a las seis semanas** (mediados de febrero): si los impulsos traen clics a Amazon y seguidores a un costo que baja, seguimos y subimos de a poco. Si después de unos 60 dólares no aparece ninguna venta atribuida y los seguidores no crecen, dejamos de pagar y seguimos solo con lo orgánico.

**Números de «Psicología en libros» al 22 de diciembre** (capturas de Daniel; el resumen es de los últimos 28 días, del 23 de noviembre al 20 de diciembre):

- **Cuenta:** 17,8 mil visualizaciones, 637 me gusta, 58 compartidos, 4 comentarios, 37 visitas al perfil y 60 seguidores. 16 mil espectadores, casi todos nuevos.
- **Por publicación** (total en el perfil el 22): «¿Por qué sientes celos aunque tu pareja no haya hecho nada?», 11,6 mil; «¿Por qué un detalle mínimo te convence de que te engañan?», 2.913; «¿Por qué preguntar por el pasado de tu pareja no te calma?», 1.483; «¿Por qué los celos duelen tanto?» (Barthes), 556; «¿Por qué te molesta que tu pareja admire a otra persona?» (subido el 21), 148; el carrusel «Nunca somos dos», 9 a las dos horas y media. En el perfil no aparecen los carruseles del 19 al 21.
- **Quién mira:** México 68,4 %, España 9,6 %, Argentina 8,5 %, Ecuador 6,3 %. Mujeres 58 %, hombres 42 %.
- **Qué dicen:**
  - **Lo orgánico en español ya llega a México**, no se queda en Argentina. Es un buen público para el libro, que está en Amazon México y en Kindle Unlimited.
  - **Un video hizo casi dos tercios de las visualizaciones.** Es el formato «¿Por qué…?» del modelo.
  - **El punto débil es el paso al perfil:** 37 visitas en 17,8 mil visualizaciones. La gente mira, da me gusta y comparte, pero casi no entra a la cuenta.
- **Primer impulso, decidido por Daniel el 22 de diciembre:** el video de 11,6 mil, no un carrusel. Son 5 dólares en 2 días, con el objetivo «Más seguidores» y audiencia personalizada: México, España y Estados Unidos, de 25 a 54 años, todos los géneros. Al terminar, Daniel pasa costo, visualizaciones pagadas, visitas al perfil y seguidores nuevos, y se comparan con las 37 visitas y los 60 seguidores de partida. Se eligió «Más seguidores» y no «Visualizaciones de perfil» porque el perfil todavía no tiene link: una visita sirve solo si termina en seguimiento, y cada seguidor ve los videos siguientes y acerca los 1.000 que habilitan el link.

---

## La rutina de cada semana

**El martes, en la sesión automática:**

1. Genero las piezas de la semana desde `piezas.mjs`.
2. Publico los tres pines del libro en tu cuenta de Pinterest.
3. Te dejo armado el paquete de TikTok de la semana siguiente: tres publicaciones con imágenes, video y texto.
4. Te paso los números.

**Vos, una vez por semana:**

1. Cuando haga falta, generás una o dos escenas en ChatGPT con los prompts de abajo y me las pasás.
2. Subís las tres publicaciones de TikTok desde el teléfono. Los videos ya traen sus efectos de sonido y van sin música. Son unos dos minutos cada una.
3. Desde enero, lanzás el impulso que te indique, siempre con audiencia personalizada.

**Cómo queda con lo de los planners:** vos pausás la campaña de los planners (la sesión «Campaña pinterest…»), que ya tiene muchas publicaciones, y la rutina de Pinterest pasa a vivir acá, en una tarea programada «Pinterest y TikTok del libro», los martes a las 9:37 de Buenos Aires (la pasamos de jueves a martes para aprovechar la renovación semanal de uso). Ya comprobé que esta sesión llega a tu cuenta de Pinterest: es la misma de los planners, cuenta de empresa, con 8 tableros y 130 pines. Los pines de los planners ya publicados siguen trabajando solos. Si algún día querés retomarlos, se suman a esta misma tarea. **La tarea ya está creada** y corre por primera vez el martes 8 de diciembre. Sigue el calendario y el registro de `promocion/pinterest/publicados.md`.

**La biografía de tu perfil de Pinterest** hoy habla solo de los planners. Antes del primer pin del libro conviene sumarlo (la propuesta está en «Cuenta y tableros»). Eso lo cambiás vos desde la app.

---

## Escenas nuevas para ChatGPT

**Cómo pedirlas:**

- Adjuntá como referencia de estilo la ilustración de tapa (`design/assets/cover_art_mirror_seam.png`) y una de las cuatro del A+.
- Pedí formato **vertical 2:3**. Sirve entero para Pinterest y, recortando los costados, para TikTok.

**Estilo (agregar a cada prompt):**
> Quiet painterly editorial illustration matching the reference images: matte gouache texture, soft paper grain, muted palette of deep navy, warm bone and charcoal with a single terracotta accent. Still, intimate scene with soft light, in the spirit of Vilhelm Hammershøi. No faces visible: people only from behind or in shadow. No text, no logos, no readable screens. Vertical 2:3 composition, main subject in the center, calm empty space at both sides and in the lower third.

| # | Escena (del capítulo) | Prompt | Texto que llevaría |
|---|---|---|---|
| 1 | La notificación en la cena (cap. 1) | A small kitchen at night after dinner: two plates, a bowl of fruit, and a phone lying face up on the table, its screen glowing softly with an unreadable notification. In the background, slightly out of focus, a man sits on a sofa seen from behind, shoulders tense. Warm lamp light against the cool glow of the phone. | Un nombre se ilumina en su pantalla. *El sobresalto no se elige.* |
| 2 | Volver a casa en silencio (cap. 1) | A couple walking home along a quiet city street at night, seen from behind, a small but noticeable gap between them; she walks with her arms crossed. Streetlights reflect on the wet pavement and their shadows stretch ahead. | Él elogió a una colega. Ella sonrió toda la cena. *Camino a casa, el silencio.* |
| 3 | Las tres de la mañana (cap. 1) | A dark bedroom at 3 a.m.: a person sits on the edge of the bed seen from behind, hunched, the cold glow of a phone in their hands lighting the wall. Their partner sleeps under the covers, only a shape. City lights at the window. | Lo que no se dice en voz alta no desaparece. *Se muda a la almohada de las tres de la mañana.* |
| 4 | El juicio del martes (cap. 7) | A kitchen table late at night covered with papers like evidence: a crumpled receipt, a printed bus timetable, a call log printout with highlighted lines, two cold cups of coffee on opposite sides, two chairs pushed back. A single pendant lamp. No readable text. | Tres horas para probar que el martes no pasó nada. *La calma dura dos días.* |
| 5 | El punto azul (cap. 6) | A dim hallway at dusk: on a small console table, a phone glows with an abstract map and a single blue dot, no readable text; keys and a folded coat beside it; an apartment door slightly open lets in warm light. | Sabes dónde está y a qué hora se conectó. *¿Y estás más tranquilo?* |
| 6 | La buena noticia que se enfría (cap. 3) | A small celebration at home: a cake with one lit candle and two glasses of sparkling wine on a table, one of them full and untouched. In the background, a woman stands at the window seen from behind; a framed certificate leans against the wall, no readable text. | Cuando a tu pareja le va bien y algo en ti se apaga, *puede no ser celos. Puede ser envidia.* |

**Revisión antes de publicar**, como con los planners:

- que no haya rostros, letras inventadas ni pantallas legibles;
- que las manos estén bien;
- que el terracota sea el único color fuerte.

Si una imagen no pasa la revisión, ese martes va una infografía de reserva.

---

## Estado al 6 de diciembre

**Para organizarte:** la plataforma «Plan de lanzamiento» (código en `plataforma/index.html`) tiene la agenda, lo que espera algo, lo hecho, una guía paso a paso por tarea y los textos listos para copiar. Lo que tildás queda guardado y Claude lo lee los martes.

**Listo:**

- Los cuatro tableros están creados: «Celos en la pareja» y «Frases sobre el amor y los celos», en español; «Jealousy in Relationships» y «Quotes on Love and Jealousy», en inglés.
- Los links de Amazon están cargados y las descripciones mencionan Kindle Unlimited.
- La tarea de los martes está creada. El 8 de diciembre publica los tres primeros pines.
- La campaña de los planners quedó en pausa.
- El interior inglés ya lleva el ISBN de tapa blanda.
- «Psicología en libros» tiene biografía y foto, y la biografía de Pinterest suma el libro.
- La edición inglesa se ve en Amazon.com, Kindle y tapa blanda (7 de diciembre), y el primer video en inglés está subido. Los pines en inglés arrancan el martes 8, junto con los tres en español.
- La cuenta de TikTok sigue personal por ahora (decisión del 7 de diciembre).

**Falta:**

1. **TikTok en español:** los tres videos, lunes 7, miércoles 9 y viernes 11, a las 20 h.
2. **TikTok en inglés:** el segundo video el jueves 10 a las 21 h y, el domingo 13, la promoción de 5 dólares del que mejor retenga.
3. **El interior español corregido**, el jueves 10.
4. **Opcional:** tu voz leyendo los videos, para sumar subtítulos sincronizados.

## Fuentes

- Buffer, análisis de 45 millones de publicaciones (2026): <https://buffer.com/resources/data-best-content-format-social-media/>
- Metricool, estudio de TikTok 2026: <https://metricool.com/tiktok-study/>
- Fanpage Karma, carruseles frente a video: <https://www.fanpagekarma.com/insights/carousel-vs-video-performance-tiktok-instagram/>
- TikTok, qué se puede promocionar con Promote: <https://ads.tiktok.com/help/article/about-promote-on-tiktok?lang=en>
- TikTok, Commercial Music Library: <https://ads.tiktok.com/resources/help/article/commercial-music-library>
- TikTok, buenas prácticas de presupuesto: <https://ads.tiktok.com/help/article/budget-best-practices>
- TikTok, buenas prácticas creativas: <https://ads.tiktok.com/help/article/creative-best-practices>
- TikTok, buenas prácticas de Promote: <https://ads.tiktok.com/help/article/best-practices-for-using-promote-to-drive-customer-interest-and-actions>
- TikTok, disponibilidad de la segmentación por otros países: <https://www.tiktok.com/support/faq_detail?id=7581821549309843980&category=web_account>
- TikTok, opciones de ubicación según el país de registro: <https://ads.tiktok.com/help/article/placements-available-locations>
- Región de la cuenta y alcance: <https://www.tokportal.com/learn/reach-us-tiktok> y <https://help.metricool.com/en/article/how-location-works-on-tiktok-when-publishing-with-metricool-tlq8xn/>
- Herramientas de video con código: HyperFrames <https://github.com/heygen-com/hyperframes>, Remotion <https://github.com/remotion-dev/remotion> y su plantilla de TikTok <https://github.com/remotion-dev/template-tiktok>, Motion Canvas <https://github.com/motion-canvas/motion-canvas>, Revideo <https://github.com/redotvideo/revideo>, Editly <https://github.com/mifi/editly>
- TikTok, etiquetas de contenido generado con IA: <https://newsroom.tiktok.com/helping-people-spot-and-understand-aigc-on-tiktok?lang=en-150>
- Link en la biografía de TikTok: <https://buffer.com/resources/how-to-put-a-link-in-tiktok-bio> y <https://linktr.ee/blog/how-to-add-a-linktree-to-your-tiktok-bio>
- Pinterest, guía para creadores: <https://create.pinterest.com/blog/pinterest-formats-and-features-creator-business/>
- Tailwind, diseño de pines y texto alternativo: <https://www.tailwindapp.com/blog/pinterest-pin-design-tips>
- Datos propios del Pinterest de los planners (artefacto «Pinterest de los planners»).
