// Pinterest v2: prueba de formatos (aprobada por Daniel el 18/12/2026). Ver ../estrategia_v2.md.
// Cada pin tiene fecha, formato (A foto + pregunta, B frase en negro, C test, D lista, E temporada)
// y su versión en español y en inglés. Las frases del formato B son textuales del manuscrito
// (manuscript_es / manuscript_en); el resto sale de los capítulos que se indican en `fuente`.
// `node promocion/pinterest/v2/build_v2.mjs` renderiza las imágenes y escribe las fichas.

export const BOARDS = {
  esCelos: { id: "1127940737865748351", name: "Celos en la pareja" },
  esFrases: { id: "1127940737865748352", name: "Frases sobre el amor y los celos" },
  esSabias: { id: "1127940737865777009", name: "Frases sabias sobre el amor y la vida" },
  enJealousy: { id: "1127940737865748465", name: "Jealousy in Relationships" },
  enQuotes: { id: "1127940737865748464", name: "Quotes on Love and Jealousy" },
  enDeep: { id: "1127940737865777008", name: "Deep Quotes About Love and Overthinking" },
};
export const LINKS = {
  es: "https://www.amazon.com/dp/B0HTKCGZJZ",
  en: "https://www.amazon.com/dp/B0HV1D5P6Z",
};
export const BOOK = { es: "Psicología de las personas celosas", en: "Inside the Psychology of Jealous People" };
const CIERRE = {
  es: "Del libro Psicología de las personas celosas, de Daniel Tommasi, psicólogo. En Amazon, en tapa blanda y Kindle, incluido en Kindle Unlimited.",
  esInsp: "Inspiradas en el libro Psicología de las personas celosas, de Daniel Tommasi, psicólogo. En Amazon, en tapa blanda y Kindle, incluido en Kindle Unlimited.",
  esFrase: "Frase en negro del libro Psicología de las personas celosas, de Daniel Tommasi, psicólogo. En Amazon, en tapa blanda y Kindle, incluido en Kindle Unlimited.",
  en: "From Inside the Psychology of Jealous People, by Daniel Tommasi, psychologist. On Amazon in paperback and Kindle, included in Kindle Unlimited.",
  enInsp: "Inspired by Inside the Psychology of Jealous People, by Daniel Tommasi, psychologist. On Amazon in paperback and Kindle, included in Kindle Unlimited.",
  enFrase: "Black background quote from Inside the Psychology of Jealous People, by Daniel Tommasi, psychologist. On Amazon in paperback and Kindle, included in Kindle Unlimited.",
};

// Pines del formato de antes que siguen como grupo de control (uno por semana e idioma).
// Sus fichas están en ../fichas_es.md y ../fichas_en.md (id de piezas.mjs).
export const CONTROL = [
  { date: "2026-12-22", day: "martes", id: "sufrir-cuatro-veces" },
  { date: "2026-12-29", day: "martes", id: "panuelo" },
];

export const PINS = [
  // ───────────── Semana 1 · martes 22 de diciembre ─────────────
  {
    id: "celosa-o-inseguridad", date: "2026-12-22", day: "martes", format: "A", ai: true,
    fuente: "Cap. 4 · Las dos caras de la inseguridad",
    img: "promocion/tiktok/es/imagenes/dar_1.jpg",
    es: {
      slug: "soy-celosa-o-es-inseguridad", board: "esCelos",
      head: "¿Soy celosa<br>o es <span>inseguridad?</span>", sub: "La diferencia que casi nadie te explica.",
      title: "¿Soy celosa o es inseguridad? Cómo saber la diferencia",
      desc: "Muchas veces los celos no empiezan con una infidelidad, sino con una alarma de abandono que suena antes de tiempo. La diferencia está en el umbral y en la respuesta: quien tiene una base más segura también siente celos, pero tolera la incertidumbre y habla de frente sin romper el puente.",
      cierre: "es", tags: ["#celos", "#celosa", "#inseguridad", "#amorpropio"],
      alt: "Foto de una mujer que mira su celular en una cena a la luz de una vela, con su pareja desenfocada al fondo, y la pregunta «¿Soy celosa o es inseguridad?» en letras grandes.",
    },
    en: {
      slug: "am-i-jealous-or-just-insecure", board: "enJealousy",
      head: "Am I jealous<br>or just <span>insecure?</span>", sub: "The difference almost nobody explains.",
      title: "Am I Jealous or Just Insecure? How to Tell the Difference",
      desc: "Jealousy often starts not with cheating but with an abandonment alarm that goes off too early. The difference lies in the threshold and the response: people with a more secure base still feel jealous, but they tolerate uncertainty and talk openly without burning the bridge.",
      cierre: "en", tags: ["#jealousy", "#insecure", "#trustissues", "#relationshipadvice"],
      alt: "Photo of a woman checking her phone at a candlelit dinner, her partner blurred in the background, with the question “Am I jealous or just insecure?” in large letters.",
    },
  },
  {
    id: "frase-acorralar", date: "2026-12-22", day: "martes", format: "B",
    fuente: "Cap. 1 · El malentendido de los celos (frase textual)",
    es: {
      slug: "frase-nadie-se-siente-deseado-acorralar", board: "esSabias",
      quote: "Nadie se siente deseado<br>por alguien a quien<br>tuvo que acorralar<br><em>para sacarle una<br>declaración de lealtad.</em>",
      title: "Frases sabias sobre el amor y los celos: «Nadie se siente deseado…»",
      desc: "Una frase sobre los celos para guardar: cuando el miedo se convierte en interrogatorio, la escena parece devolver el control por unos minutos, pero el precio llega enseguida.",
      cierre: "esFrase", tags: ["#frasesennegro", "#frasessabias", "#frasesdeamor", "#celos"],
      alt: "Frase en letras blancas sobre fondo negro: «Nadie se siente deseado por alguien a quien tuvo que acorralar para sacarle una declaración de lealtad».",
    },
    en: {
      slug: "quote-nobody-feels-desired-cornered", board: "enDeep",
      quote: "Nobody can feel<br>genuinely desired<br>by someone they had<br>to corner <em>to extract<br>a pledge of loyalty.</em>",
      title: "Deep Jealousy Quote: Nobody Feels Desired by Someone They Had to Corner",
      desc: "A jealousy quote worth saving: when fear turns into interrogation, the scene seems to hand back control for a few minutes, but the price arrives right away.",
      cierre: "enFrase", tags: ["#deepquotes", "#jealousyquotes", "#trustissues", "#lovequotes"],
      alt: "White text on a black background: “Nobody can feel genuinely desired by someone they had to corner to extract a pledge of loyalty.”",
    },
  },
  // ───────────── Semana 1 · viernes 25 de diciembre ─────────────
  {
    id: "test-celos-envidia", date: "2026-12-25", day: "viernes", format: "C",
    fuente: "Cap. 3 · Lo que el rival refleja de nosotros",
    es: {
      slug: "test-celos-o-envidia", board: "esCelos",
      kicker: "TEST RÁPIDO", head: "¿Celos<br>o envidia?",
      qs: [
        ["1. ¿Cuántos hay en escena?", "Tres: tú, el vínculo y un rival", "Dos: tú y el otro"],
        ["2. ¿Qué te duele?", "El miedo a perder", "Sentirte menos"],
        ["3. ¿Hacia dónde miras?", "Al vínculo que temes perder", "A la ventaja del otro"],
        ["4. ¿Qué te preguntas?", "«¿Me vas a dejar?»", "«¿Por qué él sí y yo no?»"],
      ],
      result: "Mayoría <span>A</span>: celos · Mayoría <span>B</span>: envidia", note: "Orientativo: no es un diagnóstico.",
      title: "Test: ¿celos o envidia? 4 preguntas para saber qué sientes",
      desc: "Test rápido para distinguir celos y envidia, dos emociones que se confunden todo el tiempo. Los celos miran el vínculo amenazado y temen perder; la envidia mira la ventaja del otro y pregunta por qué él sí y yo no. Es orientativo, no un diagnóstico.",
      cierre: "es", tags: ["#celos", "#envidia", "#test", "#psicologia"],
      alt: "Test en fondo claro con cuatro preguntas de opción A o B para distinguir celos y envidia, y el resultado: mayoría A, celos; mayoría B, envidia.",
    },
    en: {
      slug: "envy-or-jealousy-quiz", board: "enJealousy",
      kicker: "QUICK QUIZ", head: "Envy<br>or jealousy?",
      qs: [
        ["1. How many are in the scene?", "Three: you, the bond and a rival", "Two: you and the other"],
        ["2. What hurts?", "The fear of losing", "Feeling less"],
        ["3. Where are you looking?", "At the bond you fear losing", "At their advantage"],
        ["4. What are you asking?", "“Are you going to leave?”", "“Why them and not me?”"],
      ],
      result: "Mostly <span>A</span>: jealousy · Mostly <span>B</span>: envy", note: "Just a guide, not a diagnosis.",
      title: "Envy or Jealousy? A Quick 4-Question Quiz on the Deadly Sin We Rename",
      desc: "Envy is one of the seven deadly sins, which is partly why we call it jealousy: it sounds easier to admit. This quick quiz helps you tell them apart. Jealousy watches the threatened bond and fears loss; envy watches someone else’s advantage and asks why them and not me. A guide, not a diagnosis.",
      cierre: "en", tags: ["#7deadlysins", "#envy", "#jealousy", "#quiz"],
      alt: "Quiz on a light background with four A-or-B questions to tell envy from jealousy, and the result: mostly A, jealousy; mostly B, envy.",
    },
  },
  {
    id: "frase-llaves", date: "2026-12-25", day: "viernes", format: "B",
    fuente: "Epílogo (frase textual)",
    es: {
      slug: "frase-las-llaves-de-su-propia-puerta", board: "esSabias",
      quote: "Le entregamos una parte<br>de nuestra tranquilidad<br>a alguien que conserva<br><em>las llaves de<br>su propia puerta.</em>",
      title: "Frases sabias sobre el amor: «las llaves de su propia puerta»",
      desc: "Una frase sobre el amor y la vida para guardar: querer a alguien es entregarle una parte de nuestra calma sabiendo que esa persona nunca nos pertenece. Amar sin garantías es eso.",
      cierre: "esFrase", tags: ["#frasessabiasdevida", "#frasesdeamor", "#frasesennegro", "#frasesverdaderas"],
      alt: "Frase en letras blancas sobre fondo negro: «Le entregamos una parte de nuestra tranquilidad a alguien que conserva las llaves de su propia puerta».",
    },
    en: {
      slug: "quote-keys-to-their-own-door", board: "enDeep",
      quote: "We hand a share<br>of our peace<br>to someone<br><em>who keeps the keys<br>to their own door.</em>",
      title: "Deep Love Quote: “Someone Who Keeps the Keys to Their Own Door”",
      desc: "A deep quote about love worth saving: loving someone means handing them part of our calm, knowing that person never belongs to us. That is what loving without guarantees means.",
      cierre: "enFrase", tags: ["#deepquotes", "#lovequotes", "#quotesaboutlife", "#selflove"],
      alt: "White text on a black background: “We hand a share of our peace to someone who keeps the keys to their own door.”",
    },
  },
  {
    id: "vision-board-2027", date: "2026-12-25", day: "viernes", format: "E", variant: "grid",
    fuente: "Caps. 3, 6 y 8 (ideas del libro, no son citas)",
    es: {
      slug: "vision-board-2027-amor-propio", board: "esSabias",
      kicker: "VISION BOARD 2027", head: "Amor sano,<br>amor propio",
      tiles: ["Pregunto en vez de revisar", "Mi valor no depende de su respuesta", "Hablo de lo que siento, no de lo que sospecho", "Confío sin vigilar", "Menos sospecha, más conversación", "También me elijo a mí"],
      title: "Vision board 2027: amor propio y relación sana (6 frases para tu tablero)",
      desc: "Ideas para tu vision board 2027 de amor propio: seis frases para una relación sana, sin vigilancia ni pruebas de amor. Preguntar en vez de revisar, hablar de lo que sientes y no de lo que sospechas, y recordar que tu valor no depende de una respuesta.",
      cierre: "esInsp", tags: ["#visionboard2027", "#amorpropio", "#relacionsana"],
      alt: "Seis tarjetas de colores con frases para un vision board 2027 de amor propio, como «Pregunto en vez de revisar» y «Confío sin vigilar».",
    },
    en: {
      slug: "2027-vision-board-self-love", board: "enDeep",
      kicker: "2027 VISION BOARD", head: "Secure love,<br>self-love",
      tiles: ["I ask instead of checking", "My worth doesn’t depend on their reply", "I talk about what I feel, not what I suspect", "I trust without watching", "Less suspicion, more conversation", "I choose me too"],
      title: "2027 Vision Board: Self-Love and Healthy Relationship Affirmations",
      desc: "Ideas for your 2027 vision board: six self-love affirmations for a healthy relationship, without surveillance or tests of love. Ask instead of checking, talk about what you feel rather than what you suspect, and remember your worth doesn’t hang on a reply.",
      cierre: "enInsp", tags: ["#visionboard2027", "#selflove", "#healthyrelationship"],
      alt: "Six colored cards with self-love affirmations for a 2027 vision board, such as “I ask instead of checking” and “I trust without watching.”",
    },
  },
  // ───────────── Semana 2 · martes 29 de diciembre ─────────────
  {
    id: "revisar-redes", date: "2026-12-29", day: "martes", format: "A", ai: true,
    fuente: "Cap. 6 · La pantalla como panóptico (bucle de Muise y su equipo, 2009)",
    img: "promocion/tiktok/es/imagenes/barthes_1.jpg",
    es: {
      slug: "revisar-sus-redes-no-te-va-a-calmar", board: "esCelos",
      head: "Revisar<br>sus redes<br><span>no te va<br>a calmar.</span>", sub: "Cuanto más revisas, más dudas encuentras.",
      title: "¿Por qué revisar las redes de tu pareja te da más celos? El bucle de la sospecha",
      desc: "Revisar las redes de tu pareja promete calma y suele dar lo contrario. Un estudio de 2009 propuso un bucle: un fragmento ambiguo dispara los celos, los celos empujan a revisar más, y cuanto más se revisa, más fragmentos ambiguos aparecen.",
      cierre: "es", tags: ["#celos", "#infiel", "#redessociales", "#sobrepensar"],
      alt: "Foto de una mano que sostiene un celular en la cama, de noche, con la foto de una fiesta en la pantalla, y el texto «Revisar sus redes no te va a calmar».",
    },
    en: {
      slug: "checking-their-socials-wont-calm-you-down", board: "enJealousy",
      head: "Checking<br>their socials<br><span>won’t calm<br>you down.</span>", sub: "The more you check, the more you find to doubt.",
      title: "Why Checking Your Partner’s Social Media Makes Jealousy Worse",
      desc: "Checking your partner’s social media promises relief and usually delivers the opposite. A 2009 study proposed a feedback loop: an ambiguous fragment sparks jealousy, jealousy pushes you to check more, and the more you check, the more ambiguous fragments you find.",
      cierre: "en", tags: ["#trustissues", "#overthinking", "#jealousy", "#relationshipadvice"],
      alt: "Photo of a hand holding a phone in bed at night, a party photo on the screen, with the text “Checking their socials won’t calm you down.”",
    },
  },
  {
    id: "frase-miedo-a-perder", date: "2026-12-29", day: "martes", format: "B",
    fuente: "Cap. 1 · El malentendido de los celos (frase textual)",
    es: {
      slug: "frase-miedo-a-perder-peor-trato", board: "esSabias",
      quote: "Cuanto mayor es<br>el miedo a perder<br>a la persona amada,<br><em>peor suele volverse<br>el trato hacia ella.</em>",
      title: "Frases verdaderas sobre los celos: el miedo a perder y el trato a la pareja",
      desc: "Una frase verdadera sobre los celos: si fueran solo miedo a perder, nos volverían más cuidadosos. En la vida real suele pasar lo contrario, y el miedo desgasta el mismo lazo que teme perder.",
      cierre: "esFrase", tags: ["#frasesverdaderas", "#frasesennegro", "#celos", "#frasessabiasdevida"],
      alt: "Frase en letras blancas sobre fondo negro: «Cuanto mayor es el miedo a perder a la persona amada, peor suele volverse el trato hacia ella».",
    },
    en: {
      slug: "quote-the-more-afraid-of-losing-someone", board: "enDeep",
      quote: "The more afraid<br>we are of<br>losing someone,<br><em>the worse we tend<br>to treat them.</em>",
      title: "Deep Jealousy Quote: The More Afraid We Are of Losing Someone…",
      desc: "A true quote about jealousy: if it were only fear of loss, it would make us more careful. In real life the opposite usually happens, and the fear wears down the very bond it is afraid to lose.",
      cierre: "enFrase", tags: ["#jealousyquotes", "#deepquotes", "#insecure", "#relationshipquotes"],
      alt: "White text on a black background: “The more afraid we are of losing someone, the worse we tend to treat them.”",
    },
  },
  // ───────────── Semana 2 · viernes 1 de enero ─────────────
  {
    id: "no-son-celos-es-control", date: "2027-01-01", day: "viernes", format: "D",
    fuente: "Cap. 7 · Cuando la duda se vuelve certeza (señales de peligro)",
    es: {
      slug: "no-son-celos-es-control", board: "esCelos",
      head: "No son celos.<br><span>Es control.</span>",
      items: ["Te aleja de tu familia y tus amistades", "Controla tu teléfono, tu dinero o tus salidas", "Interrogatorios que no te dejan dormir", "Amenazas si terminas la relación", "Intimidación, verbal o física"],
      note: "Si tienes miedo, contacta a una línea de ayuda de tu país.",
      title: "Señales de que no son celos, es control: 5 alertas en la pareja",
      desc: "Cuándo los celos dejan de ser celos y se vuelven control: aislamiento de familia y amistades, control del teléfono, el dinero o las salidas, interrogatorios, amenazas e intimidación. Ahí la prioridad deja de ser entender al otro y pasa a ser cuidarte, buscar apoyo y romper el silencio.",
      cierre: "es", tags: ["#relaciontoxica", "#celos", "#amorpropio"],
      alt: "Lista en letras blancas sobre fondo negro con cinco señales de que no son celos sino control: aislamiento, control del teléfono y el dinero, interrogatorios, amenazas e intimidación.",
    },
    en: {
      slug: "its-not-jealousy-its-control", board: "enJealousy",
      head: "It’s not jealousy.<br><span>It’s control.</span>",
      items: ["Cuts you off from family and friends", "Polices your phone, money or movements", "Interrogations that steal your sleep", "Threats if you end the relationship", "Intimidation, verbal or physical"],
      note: "If you feel afraid, contact a support line in your country.",
      title: "Signs It’s Not Jealousy, It’s Control: 5 Red Flags in a Relationship",
      desc: "When jealousy turns into control: isolation from family and friends, policing your phone, money or movements, interrogations, threats and intimidation. At that point the priority is no longer analyzing a partner’s psychology but protecting your safety, reaching out for support and breaking the secrecy.",
      cierre: "en", tags: ["#redflags", "#toxicrelationship", "#trustissues"],
      alt: "White list on a black background with five signs it is control, not jealousy: isolation, policing your phone and money, interrogations, threats and intimidation.",
    },
  },
  {
    id: "frase-que-te-importe", date: "2027-01-01", day: "viernes", format: "B",
    fuente: "Epílogo (frase textual)",
    es: {
      slug: "frase-que-el-otro-te-importe", board: "esSabias",
      quote: "Que el otro te importe<br>significa darle<br>un margen real<br><em>para desordenarte<br>la calma.</em>",
      title: "Frases sabias de vida y de amor: «Que el otro te importe…»",
      desc: "Una frase sabia sobre el amor para guardar: querer a alguien nos vuelve vulnerables, y no existe técnica que elimine esa exposición sin apagar el vínculo.",
      cierre: "esFrase", tags: ["#frasessabiasdevida", "#frasessobrelavida", "#frasesdeamor", "#frasesennegro"],
      alt: "Frase en letras blancas sobre fondo negro: «Que el otro te importe significa darle un margen real para desordenarte la calma».",
    },
    en: {
      slug: "quote-letting-someone-matter", board: "enDeep",
      quote: "Letting someone<br>matter means<br>handing them<br>real leverage<br><em>to unsettle your calm.</em>",
      title: "Deep Quote About Love: “Letting Someone Matter Means…”",
      desc: "A deep quote about love worth saving: loving makes us vulnerable, and no technique removes that exposure without dimming the bond itself.",
      cierre: "enFrase", tags: ["#deepquotes", "#lovequotes", "#quotesaboutlife", "#overthinking"],
      alt: "White text on a black background: “Letting someone matter means handing them real leverage to unsettle your calm.”",
    },
  },
  {
    id: "propositos-2027", date: "2027-01-01", day: "viernes", format: "E", variant: "check",
    fuente: "Caps. 2, 3, 4, 8 y epílogo (ideas del libro, no son citas)",
    es: {
      slug: "propositos-2027-relacion-sana", board: "esSabias",
      kicker: "PROPÓSITOS 2027", head: "En 2027,<br>en pareja:",
      tiles: ["Preguntar en vez de revisar", "Hablar de frente sin romper el puente", "Dejar de compararme", "Pedir atención en vez de provocar celos", "Confiar hacia adelante, sin auditar el pasado", "Aceptar que el otro no me pertenece"],
      title: "Propósitos 2027 para una relación sana: 6 ideas para tu vision board",
      desc: "Propósitos de año nuevo para una relación sana y con menos celos: preguntar en vez de revisar, hablar de frente sin romper el puente, dejar de compararte y construir la confianza hacia adelante, sin auditar el pasado.",
      cierre: "esInsp", tags: ["#propositos2027", "#visionboard2027", "#relacionsana", "#amorpropio"],
      alt: "Lista de propósitos 2027 para una relación sana con casillas tildadas, como «Preguntar en vez de revisar» y «Dejar de compararme».",
    },
    en: {
      slug: "2027-goals-healthy-relationship", board: "enDeep",
      kicker: "2027 GOALS", head: "In 2027,<br>in love:",
      tiles: ["Ask instead of checking", "Talk openly without burning the bridge", "Stop comparing myself", "Ask for attention instead of provoking jealousy", "Build trust forward, never audit the past", "Accept they don’t belong to me"],
      title: "2027 Goals for a Healthy Relationship: 6 Ideas for Your Vision Board",
      desc: "New Year goals for a healthier, less jealous relationship: ask instead of checking, talk openly without burning the bridge, stop comparing yourself, and build trust forward instead of auditing the past.",
      cierre: "enInsp", tags: ["#goalsfor2027", "#visionboard2027", "#healthyrelationship", "#selflove"],
      alt: "Checklist of 2027 goals for a healthy relationship, with ticked boxes such as “Ask instead of checking” and “Stop comparing myself.”",
    },
  },
];

export { CIERRE };
