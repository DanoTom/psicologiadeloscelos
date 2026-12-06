// Contenido de los pines de Pinterest y los carruseles de TikTok.
// Es la única fuente: build_promo.mjs genera con esto las imágenes, los videos y las fichas (.md)
// con título, descripción, texto alternativo, tablero y link de cada pin.
//
// Reglas del contenido (ver promocion/estrategia_pinterest_tiktok.md):
// - Todo lo que se presenta como frase del libro es textual del manuscrito de esa edición.
// - Lo demás es paráfrasis fiel de un capítulo concreto, que se indica en `source`.
// - Español: tuteo neutro, como el libro. Nada de recetas ni promesas («en 5 pasos»).
// - En las piezas, <em> marca la parte que va en terracota y <br> fuerza un salto de línea.

export const BOOK = {
  es: {
    title: "Psicología de las personas celosas",
    author: "Daniel Tommasi",
    role: "psicólogo",
    hook: "Nadie decide volverse celoso.",
    lede: "Un ensayo sobre el miedo a perder a quien amamos",
    ledeBr: "Un ensayo sobre el miedo<br>a perder a quien amamos",
    availability: "Tapa blanda y Kindle · En Amazon",
    credit: "Del libro Psicología de las personas celosas",
    tail: "Del libro Psicología de las personas celosas, de Daniel Tommasi, psicólogo. En Amazon, en tapa blanda y Kindle, incluido en Kindle Unlimited.",
    front: "aplus/src/front_es.jpg",
    spine: "aplus/src/spine_es.jpg",
  },
  en: {
    title: "Inside the Psychology of Jealous People",
    author: "Daniel Tommasi",
    role: "psychologist",
    hook: "Nobody decides to become jealous.",
    hookHtml: "Nobody decides<br>to become jealous.",
    lede: "An essay on the fear of losing the people we love",
    ledeBr: "An essay on the fear<br>of losing the people we love",
    availability: "Paperback and Kindle · On Amazon",
    credit: "From Inside the Psychology of Jealous People",
    tail: "From Inside the Psychology of Jealous People by psychologist Daniel Tommasi. Paperback and Kindle on Amazon.",
    front: "aplus/src/front_en.jpg",
    spine: "aplus/src/spine_en.jpg",
  },
};

// Un idioma por tablero, como en el Pinterest de los planners.
export const BOARDS = {
  esCelos: {
    lang: "es", name: "Celos en la pareja", id: "1127940737865748351",
    desc: "Psicología de los celos en la pareja: la diferencia entre celos y envidia, los celos retrospectivos, la inseguridad y el apego, el teléfono y las redes, y cuándo los celos se vuelven control. Ideas del libro Psicología de las personas celosas, de Daniel Tommasi, psicólogo.",
  },
  esFrases: {
    lang: "es", name: "Frases sobre el amor y los celos", id: "1127940737865748352",
    desc: "Frases sobre los celos, el deseo y el miedo a perder a quien amamos, del ensayo Psicología de las personas celosas y de los autores con los que dialoga: Barthes, Proust, Shakespeare y Freud.",
  },
  enJealousy: {
    lang: "en", name: "Jealousy in Relationships", id: "1127940737865748465",
    desc: "The psychology of jealousy in relationships: jealousy vs envy, retroactive jealousy, insecurity and attachment, phones and social media, and when jealousy turns into control. Ideas from Inside the Psychology of Jealous People by psychologist Daniel Tommasi.",
  },
  enQuotes: {
    lang: "en", name: "Quotes on Love and Jealousy", id: "1127940737865748464",
    desc: "Quotes on jealousy, desire, and the fear of losing the people we love, from the essay Inside the Psychology of Jealous People and the writers it talks with: Barthes, Proust, Shakespeare, and Freud.",
  },
};

// Links a la ficha del Kindle, que está en Kindle Unlimited y desde la que se elige también la tapa
// blanda (Kindle B0HTKCGZJZ, tapa blanda B0HTWTG97Z). El ASIN es el mismo en todas las tiendas de
// Amazon: Daniel comprobó el 6 de diciembre que el link de Amazon.com muestra el libro. Si más
// adelante se crean etiquetas de Amazon Attribution, reemplazan a estos links.
// La edición inglesa apunta por ahora a la tapa blanda (B0HV128YTQ). Cuando el Kindle tenga su
// ASIN, conviene cambiar el link al Kindle, que está en Kindle Unlimited.
export const LINKS = {
  esEs: { label: "Amazon España · edición en español, Kindle (Pinterest)", url: "https://www.amazon.es/dp/B0HTKCGZJZ" },
  esCom: { label: "Amazon.com · edición en español, Kindle, para Latinoamérica y EE. UU. (Pinterest)", url: "https://www.amazon.com/dp/B0HTKCGZJZ" },
  en: { label: "Amazon.com · English edition, paperback (Pinterest)", url: "https://www.amazon.com/dp/B0HV128YTQ" },
};

const ILL = {
  mesa: "aplus/src/ilustraciones/1_nunca_somos_dos.jpg",
  reflejo: "aplus/src/ilustraciones/2_lo_que_el_rival_refleja.jpg",
  noche: "aplus/src/ilustraciones/3_el_pasado_y_la_pantalla.jpg",
  sillon: "aplus/src/ilustraciones/4_amar_sin_garantias.jpg",
};

// ---------------------------------------------------------------------------------------------
// PINTEREST · 1000 × 1500 (2:3)
// type: infografia (compare | list | loop), frase, escena, producto
// ---------------------------------------------------------------------------------------------
export const PINS = [
  // ---------- Infografías ----------
  {
    id: "celos-envidia", type: "infografia", layout: "compare",
    es: {
      slug: "diferencia-entre-celos-y-envidia", board: "esCelos", link: "esCom",
      kicker: "Psicología de los celos",
      heading: "Celos y envidia<br>no son lo mismo",
      cols: ["Celos", "Envidia"],
      rows: [
        ["Cuántos hay en escena", "Tres: tú, el vínculo<br>y un rival", "Dos: tú<br>y el otro"],
        ["Hacia dónde mira", "Al vínculo<br>amenazado", "A la ventaja<br>del otro"],
        ["Lo que duele", "El miedo<br>a perder", "Sentirse<br>menos"],
        ["La pregunta de fondo", "«¿Me vas<br>a dejar?»", "«¿Por qué él sí<br>y yo no?»"],
      ],
      note: "Cuando alguien te cela por miedo a perderte, busca cercanía, aunque lo haga de manera torpe. Cuando alguien te envidia, ninguna demostración de lealtad termina de calmarlo.",
      source: "Capítulo 3 · Lo que el rival refleja de nosotros",
      title: "Diferencia entre celos y envidia en la pareja | Psicología de las personas celosas",
      line: "Celos y envidia se mezclan todo el tiempo, pero no son la misma emoción. Los celos miran el vínculo amenazado y temen perder. La envidia mira la ventaja del otro y duele por sentirse menos. Distinguirlos cambia lo que se discute en la pareja.",
      tags: ["#celos", "#envidia", "#psicologia"],
      alt: "Infografía en tonos hueso que compara celos y envidia en cuatro filas: cuántos hay en escena, hacia dónde mira cada emoción, lo que duele y la pregunta de fondo.",
    },
    en: {
      slug: "jealousy-vs-envy-difference", board: "enJealousy", link: "en",
      kicker: "The psychology of jealousy",
      heading: "Jealousy and envy<br>are not the same",
      cols: ["Jealousy", "Envy"],
      rows: [
        ["How many people", "Three: you, the bond,<br>and a rival", "Two: you<br>and the other"],
        ["Where it looks", "At the<br>threatened bond", "At the other’s<br>advantage"],
        ["What hurts", "The fear<br>of losing", "Feeling<br>less"],
        ["The question underneath", "“Are you going<br>to leave?”", "“Why them<br>and not me?”"],
      ],
      note: "When someone feels jealous out of fear of losing you, they are reaching for closeness, however clumsily. When someone envies you, no amount of reassurance ever settles them down.",
      source: "Chapter 3 · What the Rival Mirrors Back",
      title: "Jealousy vs Envy in Relationships: How to Tell Them Apart",
      line: "Jealousy and envy blur together all the time, but they are not the same emotion. Jealousy watches the threatened bond and fears loss. Envy watches someone else’s advantage and hurts by feeling less. Telling them apart changes what a couple is really arguing about.",
      tags: ["#jealousy", "#relationshipadvice", "#psychology"],
      alt: "Infographic on a bone background comparing jealousy and envy across four rows: how many people are involved, where each emotion looks, what hurts, and the question underneath.",
    },
  },
  {
    id: "sufrir-cuatro-veces", type: "infografia", layout: "list",
    es: {
      slug: "verguenza-de-sentir-celos-barthes", board: "esCelos", link: "esCom",
      kicker: "Roland Barthes, 1977",
      heading: "Sufrir cuatro veces<br>por los celos",
      sub: "Lo que Barthes anotó en <i>Fragmentos de un discurso amoroso</i>",
      items: [
        ["Porque estoy celoso", "Es decir, excluido de algo valioso que el otro comparte con alguien más."],
        ["Porque me reprocho estarlo", "El juicio moral contra uno mismo."],
        ["Porque temo herir al otro", "El miedo a arruinar lo que funciona."],
        ["Porque me someto a una banalidad", "El bochorno de repetir un libreto viejo."],
      ],
      note: "Cuando alguien admite esa primera punzada sin celebrarla ni abrirse un juicio interno, tres de los cuatro sufrimientos pierden fuerza de golpe.",
      source: "Capítulo 1 · El malentendido de los celos",
      title: "Vergüenza de sentir celos: sufrir cuatro veces, según Roland Barthes",
      line: "Hay celos silenciosos que no hacen escenas: los de personas lúcidas que viven sus celos como una traición a su inteligencia. Barthes vio que el celoso sufre cuatro veces, y que la vergüenza pesa más que la punzada.",
      tags: ["#celos", "#rolandbarthes", "#psicologia"],
      alt: "Infografía con los cuatro sufrimientos del celoso según Roland Barthes, numerados del uno al cuatro, y una nota sobre admitir la primera punzada.",
    },
    en: {
      slug: "ashamed-of-feeling-jealous-barthes", board: "enJealousy", link: "en",
      kicker: "Roland Barthes, 1977",
      heading: "Suffering four times<br>over jealousy",
      sub: "What Barthes noted in <i>A Lover’s Discourse</i>",
      items: [
        ["Because I am jealous", "Left outside something bright my partner shares with someone else."],
        ["Because I blame myself for being so", "Moral self-reproach."],
        ["Because I fear my jealousy will wound the other", "The fear of wrecking something good."],
        ["Because I allow myself to be subject to a banality", "The cringe of reciting a stale script."],
      ],
      note: "When someone admits that first pinch without celebrating it or convening an internal court-martial, three of the four sufferings lose their fuel at once.",
      source: "Chapter 1 · The Misunderstanding of Jealousy",
      title: "Ashamed of Feeling Jealous? Suffering Four Times Over, According to Barthes",
      line: "Some jealousy never makes a scene: it belongs to clear-headed people who experience their own jealousy as a betrayal of their intelligence. Barthes saw that the jealous lover suffers four times over, and that the shame weighs more than the pinch.",
      tags: ["#jealousy", "#rolandbarthes", "#psychology"],
      alt: "Infographic listing the four sufferings of the jealous lover according to Roland Barthes, numbered one to four, with a note about admitting the first pinch.",
    },
  },
  {
    id: "sospecha-o-paranoia", type: "infografia", layout: "list",
    es: {
      slug: "celos-o-intuicion-sospecha-o-paranoia", board: "esCelos", link: "esCom",
      kicker: "¿Sospecha o paranoia?",
      heading: "Cuatro preguntas<br>para orientarte",
      items: [
        ["¿Señal aislada o patrón?", "Un gesto suelto no es lo mismo que cambios sostenidos con contradicciones verificables."],
        ["¿Qué dice tu historia?", "Si sentiste la misma sospecha en tres relaciones distintas, buena parte de la alarma viene de tu propio radar."],
        ["¿Qué dicen las respuestas, más que el tono?", "Importa si una pregunta concreta recibe una respuesta concreta que después se sostiene."],
        ["¿Qué te haría cambiar de opinión?", "Si ninguna respuesta te alcanzaría, ya no buscas la verdad: defiendes una certeza."],
      ],
      caveat: "Son preguntas para orientarse, no un instrumento de diagnóstico. Si la duda no cede, hablarlo con alguien de afuera ayuda.",
      source: "Capítulo 7 · Cuando la duda se vuelve certeza",
      title: "¿Celos o intuición? Cuatro preguntas para distinguir sospecha de paranoia",
      line: "No toda sospecha es paranoia, y llamar «celos tóxicos» a una inquietud legítima también es una forma de manipulación. Cuatro preguntas para orientarse, que no reemplazan un diagnóstico.",
      tags: ["#celos", "#confianza", "#pareja"],
      alt: "Infografía con cuatro preguntas numeradas para distinguir sospecha de paranoia en la pareja, con la aclaración de que no son un instrumento de diagnóstico.",
    },
    en: {
      slug: "jealousy-or-intuition-suspicion-or-paranoia", board: "enJealousy", link: "en",
      kicker: "Suspicion or paranoia?",
      heading: "Four questions<br>to get your bearings",
      items: [
        ["An isolated cue or a pattern?", "One loose thread is not the same as sustained shifts with verifiable contradictions."],
        ["What does your track record say?", "If you felt this exact suspicion in three very different relationships, much of the siren comes from your own radar."],
        ["What do the answers say, beyond the tone?", "What matters is whether a concrete question gets a concrete answer that holds up later."],
        ["What could change your mind?", "If no answer on earth could satisfy you, you are no longer searching for the truth. You are defending a verdict."],
      ],
      caveat: "Questions for getting your bearings, not a diagnostic instrument. When doubt will not settle, talking with someone outside the scene helps.",
      source: "Chapter 7 · When Doubt Hardens into Certainty",
      title: "Jealousy or Intuition? Four Questions to Tell Suspicion from Paranoia",
      line: "Not every suspicion is paranoia, and calling a reasonable concern “toxic jealousy” can be a manipulation of its own. Four questions for getting your bearings, not a substitute for a diagnosis.",
      tags: ["#jealousy", "#trustissues", "#relationshipadvice"],
      alt: "Infographic with four numbered questions to tell suspicion from paranoia in a relationship, noting that they are not a diagnostic instrument.",
    },
  },
  {
    id: "senales-de-control", type: "infografia", layout: "list", compact: true,
    es: {
      slug: "senales-de-que-los-celos-son-control", board: "esCelos", link: "esCom",
      kicker: "Cuando los celos cruzan la línea",
      heading: "Señales de que los celos<br>se volvieron control",
      items: [
        ["Aislamiento", "Te alejan, de a poco, de tu familia y tus amistades."],
        ["Control", "De tu teléfono, tu dinero o tus desplazamientos."],
        ["Interrogatorios", "Tan largos que no te dejan dormir o trabajar."],
        ["Amenazas", "De hacerse daño o de dañarte si terminas la relación."],
        ["Intimidación", "De cualquier tipo, verbal o física."],
      ],
      note: "Ahí la prioridad deja de ser entender sus celos. Pasa a ser cuidarte, buscar apoyo y romper el silencio.",
      caveat: "Si tienes miedo, contacta a una línea de ayuda de tu país.",
      source: "Capítulo 7 · Cuando la duda se vuelve certeza",
      title: "Señales de que los celos se volvieron control en la pareja",
      line: "El control rara vez empieza de golpe: avanza con concesiones pequeñas que parecen cuidado. Ningún pasado difícil ni herida de infancia da derecho a vigilar, aislar o intimidar a otra persona.",
      tags: ["#celos", "#controlcoercitivo", "#relacionessanas"],
      alt: "Infografía con cinco señales de que los celos se volvieron control: aislamiento, control, interrogatorios, amenazas e intimidación.",
    },
    en: {
      slug: "signs-jealousy-turned-into-control", board: "enJealousy", link: "en",
      kicker: "When jealousy crosses the line",
      heading: "Signs jealousy has<br>turned into control",
      items: [
        ["Isolation", "You are slowly cut off from family and friends."],
        ["Policing", "Of your devices, your money, or your movements."],
        ["Interrogations", "So relentless they strip away sleep or interfere with work."],
        ["Threats", "Of self-harm, or of harming you, if the relationship ends."],
        ["Intimidation", "Any form of it, verbal or physical."],
      ],
      note: "At that point the priority is no longer analyzing a partner’s psychology. It is protecting your own safety, reaching out for support, and breaking the secrecy.",
      caveat: "If you feel afraid, contact a support line in your country.",
      source: "Chapter 7 · When Doubt Hardens into Certainty",
      title: "Signs Jealousy Has Turned into Control in a Relationship",
      line: "Control rarely arrives overnight: it advances through tiny concessions that first wear the face of affection. No painful past or childhood wound gives anyone the right to monitor, isolate, or intimidate another person.",
      tags: ["#jealousy", "#coercivecontrol", "#healthyrelationships"],
      alt: "Infographic with five signs that jealousy has turned into control: isolation, policing, interrogations, threats, and intimidation.",
    },
  },
  {
    id: "celos-retrospectivos", type: "infografia", layout: "loop",
    es: {
      slug: "celos-retrospectivos-preguntar-por-el-pasado", board: "esCelos", link: "esCom",
      kicker: "Celos retrospectivos",
      heading: "Por qué preguntar<br>por su pasado no calma",
      nodes: ["Preguntas<br>por su pasado", "Unos segundos<br>de alivio", "Diez preguntas<br>nuevas", "Más escenas<br>en la cabeza"],
      center: "El bucle",
      note: "Pedir más datos para calmar los celos retrospectivos es como beber agua salada para quitarse la sed.",
      source: "Capítulo 5 · El rival que vive en el pasado",
      title: "Celos retrospectivos: por qué preguntar por el pasado de tu pareja empeora todo",
      line: "Saberlo todo promete paz y entrega lo contrario: cada respuesta trae unos segundos de alivio y abre diez preguntas nuevas. Proust lo vio en Swann hace más de un siglo, y en consulta el guion se repite casi palabra por palabra.",
      tags: ["#celosretrospectivos", "#celos", "#pareja"],
      alt: "Diagrama circular del bucle de los celos retrospectivos: preguntar por el pasado, unos segundos de alivio, diez preguntas nuevas y más escenas en la cabeza.",
    },
    en: {
      slug: "retroactive-jealousy-asking-about-the-past", board: "enJealousy", link: "en",
      kicker: "Retroactive jealousy",
      heading: "Why asking about<br>their past never helps",
      nodes: ["You ask<br>about their past", "A few seconds<br>of relief", "Ten brand-new<br>questions", "More scenes<br>in your head"],
      center: "The loop",
      note: "Asking for more details to soothe it is like drinking salt water for thirst. Every gulp promises relief and leaves you drier than before.",
      source: "Chapter 5 · The Rival Who Lives in the Past",
      title: "Retroactive Jealousy: Why Asking About Your Partner’s Past Makes It Worse",
      line: "Knowing everything promises peace and delivers the opposite: every answer brings a few seconds of relief and hatches ten new questions. Proust saw it in Swann more than a century ago, and the same script still plays out in therapy almost word for word.",
      tags: ["#retroactivejealousy", "#jealousy", "#relationshipadvice"],
      alt: "Circular diagram of the retroactive jealousy loop: asking about the past, a few seconds of relief, ten new questions, and more scenes in your head.",
    },
  },
  {
    id: "bucle-del-telefono", type: "infografia", layout: "loop",
    es: {
      slug: "revisar-el-celular-de-tu-pareja-celos-redes", board: "esCelos", link: "esCom",
      kicker: "Celos y redes sociales",
      heading: "El bucle que fabrica<br>lo que busca",
      nodes: ["Entras<br>a revisar", "Un fragmento<br>ambiguo", "Un pico<br>de celos", "Revisas con<br>más atención"],
      center: "Revisar",
      note: "Cuanto más revisa, más fragmentos ambiguos encuentra, y eso alimenta la siguiente vuelta del circuito.",
      caveat: "El bucle lo propusieron Muise y su equipo en 2009. Una encuesta muestra una asociación, no una causa.",
      source: "Capítulo 6 · La pantalla como panóptico",
      title: "Revisar el celular de tu pareja: el bucle de los celos en redes sociales",
      line: "Tener más información sobre la pareja no la vuelve más tranquila. Un comentario amable, una foto grupal, un nombre nuevo: fragmentos sin contexto que disparan celos y empujan a revisar más.",
      tags: ["#celos", "#redessociales", "#pareja"],
      alt: "Diagrama circular del bucle de los celos en redes: entrar a revisar, un fragmento ambiguo, un pico de celos y revisar con más atención.",
    },
    en: {
      slug: "checking-partners-phone-jealousy-social-media", board: "enJealousy", link: "en",
      kicker: "Jealousy and social media",
      heading: "The loop that makes<br>what it looks for",
      nodes: ["You check<br>their profile", "An ambiguous<br>scrap", "A spike<br>of jealousy", "You inspect<br>more closely"],
      center: "Checking",
      note: "The more closely you inspect, the more ambiguous scraps you uncover, feeding the next lap of the cycle.",
      caveat: "Loop proposed by Muise and colleagues in 2009. A survey shows a link, not a cause.",
      source: "Chapter 6 · The Screen as Panopticon",
      title: "Checking Your Partner’s Phone: the Jealousy Loop on Social Media",
      line: "More information about a partner does not bring more peace. A warm comment, a group photo, an unfamiliar name: context-free scraps that trigger jealousy and push you to check again.",
      tags: ["#jealousy", "#socialmedia", "#relationshipadvice"],
      alt: "Circular diagram of the jealousy loop on social media: checking a profile, an ambiguous scrap, a spike of jealousy, and inspecting more closely.",
    },
  },
  {
    id: "apego-seguro", type: "infografia", layout: "list",
    es: {
      slug: "apego-seguro-y-celos", board: "esCelos", link: "esCom",
      kicker: "Apego seguro y celos",
      heading: "Las personas seguras<br>también sienten celos",
      sub: "Igual de intensos. Cambian dos cosas.",
      items: [
        ["El umbral", "Si su pareja tarda dos horas en responder, su primera hipótesis no es que dejó de quererla."],
        ["La respuesta", "No se tragan el veneno ni espían a escondidas. Van hacia la pareja y hablan de frente, sin destruir el puente."],
      ],
      note: "El apego seguro no vuelve a nadie inmune a los celos. Permite usarlos como señal para conversar.",
      caveat: "Según el estudio de Sharpsteen y Kirkpatrick (1997).",
      source: "Capítulo 4 · Las dos caras de la inseguridad",
      title: "Apego seguro y celos: qué hacen distinto las personas seguras",
      line: "Tener apego seguro no significa no sentir celos. En un estudio clásico, las personas seguras los sentían con la misma intensidad: la diferencia estaba en cuándo se encendían y en qué hacían con ellos.",
      tags: ["#apegoseguro", "#apegoansioso", "#celos"],
      alt: "Infografía sobre apego seguro y celos: las personas seguras sienten celos igual de intensos y cambian dos cosas, el umbral y la respuesta.",
    },
    en: {
      slug: "secure-attachment-and-jealousy", board: "enJealousy", link: "en",
      kicker: "Secure attachment and jealousy",
      heading: "Secure people<br>feel jealous too",
      sub: "Just as intensely. Two things change.",
      items: [
        ["The threshold", "If their partner takes two hours to text back, their first assumption is not that love just died."],
        ["The response", "They neither swallow poison for weeks nor snoop. They talk to their partner directly, without burning the bridge."],
      ],
      note: "Secure attachment doesn’t make anyone immune to jealousy. It lets you treat the feeling as information worth discussing.",
      caveat: "Based on Sharpsteen and Kirkpatrick’s 1997 study.",
      source: "Chapter 4 · The Two Faces of Insecurity",
      title: "Secure Attachment and Jealousy: What Secure People Do Differently",
      line: "Secure attachment does not mean never feeling jealous. In a classic study, securely attached people felt jealousy just as intensely: the difference was when it switched on and what they did with it.",
      tags: ["#secureattachment", "#anxiousattachment", "#jealousy"],
      alt: "Infographic on secure attachment and jealousy: secure people feel jealousy just as intensely, and two things change, the threshold and the response.",
    },
  },

  // ---------- Frases (textuales del libro) ----------
  {
    id: "cinco-segundos", type: "frase",
    es: {
      slug: "frase-sobre-los-celos-cinco-segundos", board: "esFrases", link: "esCom",
      quote: "La frontera real pasa entre el sobresalto involuntario y lo que uno hace cinco segundos después.",
      source: "Capítulo 1 · El malentendido de los celos",
      title: "Frase sobre los celos: la frontera real son los cinco segundos siguientes",
      line: "La frontera de los celos no pasa entre sentirlos y no sentirlos nunca. El sobresalto no se elige. Lo que uno hace después, sí.",
      tags: ["#frasesdeamor", "#celos", "#psicologia"],
      alt: "Frase en letras claras sobre azul noche: La frontera real pasa entre el sobresalto involuntario y lo que uno hace cinco segundos después.",
    },
    en: {
      slug: "jealousy-quote-five-seconds-later", board: "enQuotes", link: "en",
      quote: "The real line runs between the involuntary jolt and what you do five seconds later.",
      source: "Chapter 1 · The Misunderstanding of Jealousy",
      title: "Jealousy Quote: the Real Line Is What You Do Five Seconds Later",
      line: "The line that matters does not fall between feeling jealousy and never feeling it. Nobody chooses the jolt. What comes next is a choice.",
      tags: ["#lovequotes", "#jealousy", "#psychology"],
      alt: "Quote in light lettering on deep navy: The real line runs between the involuntary jolt and what you do five seconds later.",
    },
  },
  {
    id: "panuelo", type: "frase",
    es: {
      slug: "celos-otelo-panuelo-frase", board: "esFrases", link: "esCom",
      quote: "No inventa el pañuelo. Inventa el crimen entero a partir del pañuelo.",
      source: "Capítulo 1 · El malentendido de los celos",
      title: "Celos y Otelo: no inventa el pañuelo, inventa el crimen entero",
      line: "El celoso rara vez inventa sus pistas desde cero. Percibe gestos reales de su pareja, los arranca de su contexto y los vuelve prueba. Freud lo describió en 1922; Shakespeare lo había escrito en Otelo.",
      tags: ["#frases", "#celos", "#shakespeare"],
      alt: "Frase en letras claras sobre azul noche: No inventa el pañuelo. Inventa el crimen entero a partir del pañuelo.",
    },
    en: {
      slug: "othello-jealousy-handkerchief-quote", board: "enQuotes", link: "en",
      quote: "They don’t invent the handkerchief. They invent the entire crime out of the handkerchief.",
      source: "Chapter 1 · The Misunderstanding of Jealousy",
      title: "Othello and Jealousy: They Invent the Entire Crime Out of the Handkerchief",
      line: "The jealous mind rarely invents its clues from nothing. It registers real gestures, tears them out of context, and turns them into proof. Freud described it in 1922; Shakespeare had already written it in Othello.",
      tags: ["#quotes", "#jealousy", "#shakespeare"],
      alt: "Quote in light lettering on deep navy: They don’t invent the handkerchief. They invent the entire crime out of the handkerchief.",
    },
  },
  {
    id: "pasado-asiento", type: "frase",
    es: {
      slug: "frase-celos-del-pasado-de-tu-pareja", board: "esFrases", link: "esCom",
      quote: "El pasado no compite contigo, a menos que tú mismo le abras un asiento a la mesa y le pidas que se quede a cenar.",
      source: "Capítulo 5 · El rival que vive en el pasado",
      title: "Frase sobre los celos del pasado: el pasado no compite contigo",
      line: "Lo que vuelve única a una relación no es haber llegado primero, sino la conversación irrepetible entre estas dos personas, aquí y ahora.",
      tags: ["#frasesdeamor", "#celosretrospectivos", "#pareja"],
      alt: "Frase en letras claras sobre azul noche: El pasado no compite contigo, a menos que tú mismo le abras un asiento a la mesa y le pidas que se quede a cenar.",
    },
    en: {
      slug: "retroactive-jealousy-quote-the-past", board: "enQuotes", link: "en",
      quote: "The past does not compete with you, unless you pull out a chair at the table and invite it to stay for dinner.",
      source: "Chapter 5 · The Rival Who Lives in the Past",
      title: "Retroactive Jealousy Quote: the Past Does Not Compete with You",
      line: "What makes a relationship unique is not having been first, but the unrepeatable conversation between these two people, here and now.",
      tags: ["#lovequotes", "#retroactivejealousy", "#relationships"],
      alt: "Quote in light lettering on deep navy: The past does not compete with you, unless you pull out a chair at the table and invite it to stay for dinner.",
    },
  },

  // ---------- Escenas (las ilustraciones del A+, sin rostros) ----------
  {
    id: "telefono-boca-abajo", type: "escena", image: ILL.sillon,
    es: {
      slug: "tu-pareja-deja-el-telefono-boca-abajo-celos", board: "esCelos", link: "esCom",
      kicker: "Una escena de celos",
      text: "Deja el teléfono boca abajo.<br><em>El sobresalto no se elige. Lo que haces cinco segundos después, sí.</em>",
      title: "Tu pareja deja el teléfono boca abajo: los celos y los cinco segundos siguientes",
      line: "Nadie elige el vuelco en el estómago. Lo que sí se elige viene después: revisar, interrogar, enfriarse como castigo, o notar el sobresalto, dejarlo pasar y volver a mirar a la persona que está enfrente.",
      tags: ["#celos", "#pareja", "#psicologia"],
      alt: "Ilustración pictórica de un sillón junto a la ventana con una manta terracota y, en la mesa baja, un teléfono boca abajo junto a una taza de té.",
    },
    en: {
      slug: "partner-puts-phone-face-down-jealousy", board: "enJealousy", link: "en",
      kicker: "A scene of jealousy",
      text: "Their phone goes face down.<br><em>Nobody chooses the jolt. What you do five seconds later is yours.</em>",
      title: "Your Partner Puts the Phone Face Down: Jealousy and the Next Five Seconds",
      line: "Nobody chooses the jolt in the stomach. What comes next is a choice: snooping, interrogating, going cold as punishment, or noticing the jolt, letting it pass, and looking back up at the person across the table.",
      tags: ["#jealousy", "#relationships", "#psychology"],
      alt: "Painterly illustration of an armchair by a window with a terracotta throw and, on the low table, a phone lying face down beside a cup of tea.",
    },
  },
  {
    id: "rival-en-el-pasado", type: "escena", image: ILL.noche,
    es: {
      slug: "celos-retrospectivos-el-rival-vive-en-el-pasado", board: "esCelos", link: "esCom",
      kicker: "Celos retrospectivos",
      text: "Las dos de la mañana<br>y fotos de hace seis años.<br><em>Cuando el rival vive en el pasado.</em>",
      title: "Celos retrospectivos: cuando el rival vive en el pasado de tu pareja",
      line: "Los celos hacia una historia que ya terminó no figuraban en el manual clásico. En consulta aparecen con una frecuencia enorme: preguntas que no dejan dormir y una arqueología nocturna en redes que confunde una foto vieja con una amenaza de hoy.",
      tags: ["#celosretrospectivos", "#celos", "#pareja"],
      alt: "Ilustración pictórica de un dormitorio a oscuras con un teléfono encendido en la mesa de luz junto a una caja de fotos viejas.",
    },
    en: {
      slug: "retroactive-jealousy-rival-in-the-past", board: "enJealousy", link: "en",
      kicker: "Retroactive jealousy",
      text: "Two in the morning<br>and photos from six years ago.<br><em>When the rival lives in the past.</em>",
      title: "Retroactive Jealousy: When the Rival Lives in Your Partner’s Past",
      line: "Jealousy toward a story that has already ended was missing from the classic textbooks. In the consulting room it shows up all the time: questions that keep you up at night and midnight archaeology on social media that mistakes an old photo for a threat.",
      tags: ["#retroactivejealousy", "#jealousy", "#relationships"],
      alt: "Painterly illustration of a dark bedroom with a phone glowing on the nightstand beside a box of old photographs.",
    },
  },
  {
    id: "nunca-somos-dos", type: "escena", image: ILL.mesa,
    es: {
      slug: "celos-sin-infidelidad-nunca-somos-dos", board: "esCelos", link: "esCom",
      kicker: "Nunca somos dos",
      text: "Una mesa para dos y una silla de más.<br><em>Por qué aparece un tercero aunque nadie haya traicionado a nadie.</em>",
      title: "Celos sin infidelidad: por qué aparece un tercero aunque nadie haya traicionado",
      line: "Hay una idea muy querida que rara vez discutimos: que en una pareja, alguna vez, somos solamente dos. El capítulo 2 explica por qué la sombra de un tercero entra incluso donde nadie engañó a nadie, y qué tiene que ver el deseo con eso.",
      tags: ["#celos", "#pareja", "#deseo"],
      alt: "Ilustración pictórica de una mesa puesta para dos en una habitación en penumbra, con una tercera silla vacía y la sombra terracota de alguien que no está.",
    },
    en: {
      slug: "jealousy-without-infidelity-never-just-two", board: "enJealousy", link: "en",
      kicker: "Never just two",
      text: "A table for two and one chair too many.<br><em>Why a third person appears even when no one has betrayed anyone.</em>",
      title: "Jealousy Without Infidelity: Why a Third Person Appears When No One Cheated",
      line: "There is a cherished idea we rarely question: that a couple is only ever two. Chapter 2 explains why the shadow of a third person slips in even where no one has cheated, and what desire has to do with it.",
      tags: ["#jealousy", "#relationships", "#desire"],
      alt: "Painterly illustration of a table set for two in a dim room, with an empty third chair and the terracotta shadow of someone who is not there.",
    },
  },
  {
    id: "lo-que-refleja-el-rival", type: "escena", image: ILL.reflejo,
    es: {
      slug: "celos-y-autoestima-lo-que-refleja-el-rival", board: "esCelos", link: "esCom",
      kicker: "Celos y autoestima",
      text: "A veces el rival no amenaza el vínculo.<br><em>Amenaza la imagen que tienes de ti.</em>",
      title: "Celos y autoestima: lo que el rival refleja de ti",
      line: "Muchas escenas que llamamos celos tienen doble costura: por afuera parecen miedo a perder un vínculo, por adentro las alimenta la envidia y una herida en la imagen que cada uno sostiene de sí mismo.",
      tags: ["#celos", "#autoestima", "#envidia"],
      alt: "Ilustración pictórica de un hombre de espaldas frente a una ventana al atardecer, mirando su reflejo, con una silueta terracota borrosa detrás.",
    },
    en: {
      slug: "jealousy-and-self-esteem-what-the-rival-mirrors", board: "enJealousy", link: "en",
      kicker: "Jealousy and self-esteem",
      text: "Sometimes the rival<br>doesn’t threaten the bond.<br><em>It threatens the way you see yourself.</em>",
      title: "Jealousy and Self-Esteem: What the Rival Mirrors Back to You",
      line: "Many scenes we call jealousy have a double seam: on the outside they look like fear of losing a bond, on the inside they are fed by envy and a wound to the image each of us holds of ourselves.",
      tags: ["#jealousy", "#selfesteem", "#envy"],
      alt: "Painterly illustration of a man seen from behind at a window at dusk, looking at his reflection, with a blurred terracotta silhouette behind him.",
    },
  },

  // ---------- Producto ----------
  {
    id: "el-libro", type: "producto",
    es: {
      slug: "libro-psicologia-de-las-personas-celosas", board: "esCelos", link: "esEs",
      title: "Psicología de las personas celosas: un libro sobre los celos en la pareja",
      line: "Un ensayo sobre el miedo a perder a quien amamos: por qué aparecen los celos aunque nadie haya traicionado a nadie, la diferencia con la envidia, los celos retrospectivos, el teléfono y cuándo la duda se vuelve control. Sin recetas, con escenas de la consulta, literatura e investigación.",
      tags: ["#libros", "#celos", "#psicologia"],
      alt: "El libro Psicología de las personas celosas de Daniel Tommasi en 3D sobre azul noche, con la frase Nadie decide volverse celoso.",
    },
    en: {
      slug: "book-inside-the-psychology-of-jealous-people", board: "enJealousy", link: "en",
      title: "Inside the Psychology of Jealous People: a Book on Jealousy in Relationships",
      line: "An essay on the fear of losing the people we love: why jealousy appears even when no one has betrayed anyone, how it differs from envy, retroactive jealousy, phones, and when doubt turns into control. No formulas: scenes from therapy, literature, and research.",
      tags: ["#books", "#jealousy", "#psychology"],
      alt: "The book Inside the Psychology of Jealous People by Daniel Tommasi in 3D on deep navy, with the line Nobody decides to become jealous.",
    },
  },
];

// ---------------------------------------------------------------------------------------------
// TIKTOK · carruseles de fotos 1080 × 1920 (9:16), y el mismo carrusel como video
// slide: hook (ilustración + texto), text, quote, book
// ---------------------------------------------------------------------------------------------
export const CAROUSELS = [
  {
    id: "cinco-segundos", lang: "es",
    slides: [
      { type: "hook", image: ILL.sillon, kicker: "Una escena de celos", text: "Deja el teléfono boca abajo. En cinco segundos ya escribiste la novela entera." },
      { type: "text", text: "El vuelco en el estómago no lo elegiste.<br><em>Nadie elige eso.</em>" },
      { type: "text", text: "Lo que sí se elige viene después: revisar, interrogar, <em>enfriarse como castigo.</em>" },
      { type: "text", text: "Eso no prueba amor. Calma una angustia propia <em>cobrándole el precio a la libertad del otro.</em>" },
      { type: "quote", text: "La frontera real pasa entre el sobresalto involuntario y lo que uno hace cinco segundos después.", source: "Capítulo 1 · El malentendido de los celos" },
      { type: "book" },
    ],
    caption: "El sobresalto no se elige. Lo que haces cinco segundos después, sí. Del libro Psicología de las personas celosas, capítulo 1.",
    tags: ["#celos", "#pareja", "#psicologia", "#relaciones", "#librosrecomendados"],
  },
  {
    id: "celos-retrospectivos", lang: "es",
    slides: [
      { type: "hook", image: ILL.noche, kicker: "Celos retrospectivos", text: "Le preguntas por su pasado para quedarte tranquilo. Y quedas peor." },
      { type: "text", text: "Cada respuesta trae unos segundos de alivio. Después abre <em>diez preguntas nuevas.</em>" },
      { type: "text", text: "Ya no peleas con una idea. Peleas con <em>nombres, escenas y frases</em> que no se te van de la cabeza." },
      { type: "quote", text: "Pedir más datos para calmar los celos retrospectivos es como beber agua salada para quitarse la sed.", source: "Capítulo 5 · El rival que vive en el pasado" },
      { type: "text", text: "Del otro lado, quien responde empieza a editar cada anécdota. <em>El interrogatorio fabrica el secretismo que temía encontrar.</em>" },
      { type: "text", text: "La pregunta que sirve no es qué pasó antes. Es <em>qué le estás pidiendo al presente.</em>" },
      { type: "book" },
    ],
    caption: "Celos retrospectivos: por qué preguntar por el pasado de tu pareja no calma. Del libro Psicología de las personas celosas, capítulo 5.",
    tags: ["#celosretrospectivos", "#celos", "#pareja", "#psicologia", "#booktokespañol"],
  },
  {
    id: "celos-o-envidia", lang: "es",
    slides: [
      { type: "hook", image: ILL.reflejo, kicker: "¿Celos o envidia?", text: "Ella habla con admiración de un colega que acaba de ganar una beca. Él siente un peso en el pecho." },
      { type: "text", text: "No sospecha una infidelidad.<br><em>Ni siquiera la imagina.</em>" },
      { type: "text", text: "Teme perder su lugar en la admiración de ella.<br><em>Eso son los celos.</em>" },
      { type: "text", text: "Y a la vez se compara con alguien que avanza mientras su propio año está estancado.<br><em>Eso es la envidia.</em>" },
      { type: "quote", text: "Los celos miran el vínculo amenazado. La envidia mira la ventaja del otro y pregunta por qué él sí y yo no.", source: "Capítulo 3 · Lo que el rival refleja de nosotros" },
      { type: "book" },
    ],
    caption: "Celos y envidia casi siempre llegan mezclados. Separarlos cambia lo que se discute. Del libro Psicología de las personas celosas, capítulo 3.",
    tags: ["#celos", "#envidia", "#pareja", "#psicologia", "#librosrecomendados"],
  },
];
