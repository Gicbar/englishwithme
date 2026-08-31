import type { Card, Level } from "@/lib/types";

type RawCard = Omit<Card, "level">;

// Vocabulario A1 curado con vocabulario de alta frecuencia (en el espíritu
// del Oxford 3000 / listas por nivel CEFR), priorizando lo que un
// hispanohablante necesita primero y los puntos donde el español interfiere
// (falsos amigos, "to be" para sensaciones, verbos auxiliares).
const a1Cards: RawCard[] = [
  // --- Greetings / introductions ---
  { id: "g1", en: "hello / hi", es: "hola", theme: "greetings" },
  { id: "g2", en: "good morning / good afternoon / good evening", es: "buenos días / buenas tardes / buenas noches", theme: "greetings" },
  { id: "g3", en: "my name is...", es: "me llamo...", theme: "greetings" },
  { id: "g4", en: "nice to meet you", es: "mucho gusto", theme: "greetings" },
  { id: "g5", en: "how are you?", es: "¿cómo estás?", theme: "greetings" },
  { id: "g6", en: "goodbye / see you later", es: "adiós / hasta luego", theme: "greetings" },
  { id: "g7", en: "please / thank you / you're welcome", es: "por favor / gracias / de nada", theme: "greetings" },
  { id: "g8", en: "excuse me / sorry", es: "disculpe / lo siento", theme: "greetings" },
  { id: "g9", en: "I'm from Colombia", es: "soy de Colombia", theme: "greetings" },
  { id: "g10", en: "where are you from?", es: "¿de dónde eres?", theme: "greetings" },

  // --- Colors ---
  { id: "c1", en: "red", es: "rojo", theme: "colors" },
  { id: "c2", en: "blue", es: "azul", theme: "colors" },
  { id: "c3", en: "green", es: "verde", theme: "colors" },
  { id: "c4", en: "yellow", es: "amarillo", theme: "colors" },
  { id: "c5", en: "black / white", es: "negro / blanco", theme: "colors" },
  { id: "c6", en: "orange / purple", es: "naranja / morado", theme: "colors" },
  { id: "c7", en: "my favorite color is...", es: "mi color favorito es...", theme: "colors", example: "My favorite color is blue.", exampleEs: "Mi color favorito es el azul." },

  // --- Food ---
  { id: "f1", en: "water", es: "agua", theme: "food" },
  { id: "f2", en: "coffee / tea", es: "café / té", theme: "food" },
  { id: "f3", en: "bread", es: "pan", theme: "food" },
  { id: "f4", en: "rice / chicken", es: "arroz / pollo", theme: "food" },
  { id: "f5", en: "fish / meat", es: "pescado / carne", theme: "food" },
  { id: "f6", en: "vegetables / fruit", es: "verduras / fruta", theme: "food" },
  { id: "f7", en: "milk / cheese", es: "leche / queso", theme: "food" },
  { id: "f8", en: "breakfast / lunch / dinner", es: "desayuno / almuerzo / cena", theme: "food" },
  { id: "f9", en: "I'm hungry / I'm thirsty", es: "tengo hambre / tengo sed", theme: "food", example: "I'm hungry, let's eat.", exampleEs: "Tengo hambre, comamos." },

  // --- House / everyday objects ---
  { id: "h1", en: "house / apartment", es: "casa / apartamento", theme: "house" },
  { id: "h2", en: "room / kitchen / bathroom", es: "habitación / cocina / baño", theme: "house" },
  { id: "h3", en: "table / chair", es: "mesa / silla", theme: "house" },
  { id: "h4", en: "bed", es: "cama", theme: "house" },
  { id: "h5", en: "door / window", es: "puerta / ventana", theme: "house" },
  { id: "h6", en: "key", es: "llave", theme: "house" },
  { id: "h7", en: "phone / computer", es: "teléfono / computador", theme: "house" },
  { id: "h8", en: "book / pen / notebook", es: "libro / lapicero / cuaderno", theme: "house" },
  { id: "h9", en: "bag / wallet", es: "bolso / billetera", theme: "house" },

  // --- Hobbies ---
  { id: "o1", en: "reading", es: "la lectura", theme: "hobbies" },
  { id: "o2", en: "music", es: "la música", theme: "hobbies" },
  { id: "o3", en: "sports", es: "los deportes", theme: "hobbies" },
  { id: "o4", en: "movies", es: "las películas", theme: "hobbies" },
  { id: "o5", en: "dancing", es: "bailar", theme: "hobbies" },
  { id: "o6", en: "cooking", es: "cocinar", theme: "hobbies" },
  { id: "o7", en: "traveling", es: "viajar", theme: "hobbies" },
  { id: "o8", en: "swimming", es: "nadar", theme: "hobbies" },
  { id: "o9", en: "video games", es: "los videojuegos", theme: "hobbies" },
  { id: "o10", en: "I like... / I love...", es: "me gusta... / me encanta...", theme: "hobbies", example: "I love traveling.", exampleEs: "Me encanta viajar." },
  { id: "o11", en: "I don't like...", es: "no me gusta...", theme: "hobbies" },

  // --- Verbos esenciales: to be / to have / to do / to go / to like ---
  { id: "v1", en: "I am / you are / he-she-it is", es: "yo soy-estoy / tú eres-estás / él-ella es-está (to be)", theme: "verbs" },
  { id: "v2", en: "we are / you are / they are", es: "nosotros somos / ustedes son / ellos son (to be)", theme: "verbs" },
  { id: "v3", en: "I have / you have / he-she has", es: "yo tengo / tú tienes / él-ella tiene (to have)", theme: "verbs" },
  { id: "v4", en: "I do / he-she does", es: "yo hago / él-ella hace (to do — también auxiliar de preguntas)", theme: "verbs" },
  { id: "v5", en: "I go / I go to work", es: "yo voy / voy al trabajo (to go)", theme: "verbs" },
  { id: "v6", en: "I can / I can't", es: "yo puedo / no puedo", theme: "verbs" },
  { id: "v7", en: "I want / I need", es: "yo quiero / necesito", theme: "verbs" },
  { id: "v8", en: "to live / to work / to study", es: "vivir / trabajar / estudiar", theme: "verbs" },
  { id: "v9", en: "to speak / to listen / to understand", es: "hablar / escuchar / entender", theme: "verbs" },
  { id: "v10", en: "to eat / to drink", es: "comer / beber", theme: "verbs" },

  // --- Grammar: articles, pronouns, question words ---
  { id: "gr1", en: "a / an", es: "un/una (delante de vocal: an)", theme: "grammar", example: "a book, an apple", exampleEs: "un libro, una manzana" },
  { id: "gr2", en: "the", es: "el / la / los / las (artículo definido, no cambia)", theme: "grammar" },
  { id: "gr3", en: "this / that", es: "esto,este / eso,ese", theme: "grammar" },
  { id: "gr4", en: "these / those", es: "estos,estas / esos,esas", theme: "grammar" },
  { id: "gr5", en: "my / your / his / her", es: "mi / tu / su (de él) / su (de ella)", theme: "grammar" },
  { id: "gr6", en: "our / their", es: "nuestro / su (de ellos)", theme: "grammar" },
  { id: "gr7", en: "in / on / at", es: "en (dentro/mes/año) / sobre (día) / en (hora/lugar puntual)", theme: "grammar", example: "in June, on Monday, at 5pm", exampleEs: "en junio, el lunes, a las 5pm" },
  { id: "gr8", en: "who / what / where", es: "quién / qué / dónde", theme: "grammar" },
  { id: "gr9", en: "when / why / how", es: "cuándo / por qué / cómo", theme: "grammar" },
  { id: "gr10", en: "do you...? / does he...?", es: "¿tú...? / ¿él...? (para preguntas, sin traducción directa)", theme: "grammar", example: "Do you speak English?", exampleEs: "¿Hablas inglés?" },

  // --- Essential: números, días, familia, clima, adjetivos ---
  { id: "e1", en: "one, two, three", es: "uno, dos, tres", theme: "essential" },
  { id: "e2", en: "four, five, six", es: "cuatro, cinco, seis", theme: "essential" },
  { id: "e3", en: "seven, eight, nine, ten", es: "siete, ocho, nueve, diez", theme: "essential" },
  { id: "e4", en: "twenty, thirty, hundred", es: "veinte, treinta, cien", theme: "essential" },
  { id: "e5", en: "Monday, Tuesday, Wednesday", es: "lunes, martes, miércoles", theme: "essential" },
  { id: "e6", en: "Thursday, Friday", es: "jueves, viernes", theme: "essential" },
  { id: "e7", en: "Saturday, Sunday", es: "sábado, domingo", theme: "essential" },
  { id: "e8", en: "today / tomorrow / yesterday", es: "hoy / mañana / ayer", theme: "essential" },
  { id: "e9", en: "now / later", es: "ahora / más tarde", theme: "essential" },
  { id: "e10", en: "family", es: "la familia", theme: "essential" },
  { id: "e11", en: "mother / father", es: "madre / padre", theme: "essential" },
  { id: "e12", en: "brother / sister", es: "hermano / hermana", theme: "essential" },
  { id: "e13", en: "friend", es: "amigo/amiga", theme: "essential" },
  { id: "e14", en: "it's raining / it's sunny", es: "está lloviendo / hace sol", theme: "essential" },
  { id: "e15", en: "it's hot / it's cold", es: "hace calor / hace frío", theme: "essential" },
  { id: "e16", en: "big / small", es: "grande / pequeño", theme: "essential" },
  { id: "e17", en: "good / bad", es: "bueno / malo", theme: "essential" },
  { id: "e18", en: "new / old", es: "nuevo / viejo", theme: "essential" },
  { id: "e19", en: "easy / difficult", es: "fácil / difícil", theme: "essential" },
  { id: "e20", en: "happy / tired", es: "feliz / cansado", theme: "essential" },
  { id: "e21", en: "what time is it?", es: "¿qué hora es?", theme: "essential" },
  { id: "e22", en: "it's three o'clock", es: "son las tres", theme: "essential" },
  { id: "e23", en: "how much does it cost?", es: "¿cuánto cuesta?", theme: "essential" },
  { id: "e24", en: "it's expensive / it's cheap", es: "es caro / es barato", theme: "essential" },
  { id: "e25", en: "I don't understand", es: "no entiendo", theme: "essential" },
  { id: "e26", en: "can you repeat, please?", es: "¿puedes repetir, por favor?", theme: "essential" },
  { id: "e27", en: "left / right / straight ahead", es: "izquierda / derecha / derecho", theme: "essential" },
  { id: "e28", en: "near / far", es: "cerca / lejos", theme: "essential" },
  { id: "e29", en: "car / bus / train", es: "carro / bus / tren", theme: "essential" },
  { id: "e30", en: "airport / train station", es: "aeropuerto / estación de tren", theme: "essential" },

  // --- Falsos amigos clave para hispanohablantes (A1, alta frecuencia) ---
  { id: "ff1", en: "actually", es: "en realidad (¡no es 'actualmente'!)", theme: "essential", example: "Actually, I'm not sure.", exampleEs: "En realidad, no estoy seguro." },
  { id: "ff2", en: "embarrassed", es: "avergonzado (¡no es 'embarazada'!)", theme: "essential" },
  { id: "ff3", en: "library", es: "biblioteca (¡no es 'librería'!)", theme: "essential" },
  { id: "ff4", en: "parents", es: "padres (¡no es 'parientes'!)", theme: "essential" },
  { id: "ff5", en: "large", es: "grande (¡no es 'largo', eso es 'long'!)", theme: "essential" },
];

// --- Nivel A2: pasado, comparativos, preposiciones de tiempo, cantidad,
// vocabulario de opinión y planes — el siguiente escalón después de A1.
const a2Cards: RawCard[] = [
  // Pasado (past simple)
  { id: "a2-1", en: "yesterday / last week / last year", es: "ayer / la semana pasada / el año pasado", theme: "essential" },
  { id: "a2-2", en: "I was / you were / he was", es: "yo era-estaba / tú eras-estabas / él era-estaba (past de to be)", theme: "grammar" },
  { id: "a2-3", en: "I worked / I studied / I lived", es: "trabajé / estudié / viví (verbos regulares -ed)", theme: "grammar" },
  { id: "a2-4", en: "I went / I had / I did", es: "fui / tuve / hice (irregulares: go, have, do)", theme: "grammar" },
  { id: "a2-5", en: "I saw / I ate / I made", es: "vi / comí / hice-fabriqué (irregulares: see, eat, make)", theme: "grammar" },
  { id: "a2-6", en: "did you...? / I didn't...", es: "¿tú...? (pasado) / yo no... (pasado)", theme: "grammar", example: "Did you like the movie? I didn't understand it.", exampleEs: "¿Te gustó la película? No la entendí." },

  // Futuro
  { id: "a2-7", en: "I'm going to...", es: "voy a... (planes)", theme: "grammar", example: "I'm going to visit New York.", exampleEs: "Voy a visitar Nueva York." },
  { id: "a2-8", en: "I will... / I won't...", es: "yo... (futuro con will) / no...", theme: "grammar" },
  { id: "a2-9", en: "next week / next year / soon", es: "la próxima semana / el próximo año / pronto", theme: "essential" },

  // Presente continuo vs presente simple
  { id: "a2-10", en: "I'm working (right now)", es: "estoy trabajando (ahora mismo) — presente continuo", theme: "grammar" },
  { id: "a2-11", en: "I work every day", es: "trabajo todos los días — presente simple, rutina", theme: "grammar" },

  // Comparativos y superlativos
  { id: "a2-12", en: "bigger than / smaller than", es: "más grande que / más pequeño que", theme: "essential" },
  { id: "a2-13", en: "more expensive than / cheaper than", es: "más caro que / más barato que", theme: "essential" },
  { id: "a2-14", en: "the best / the worst", es: "el mejor / el peor", theme: "essential" },
  { id: "a2-15", en: "as good as", es: "tan bueno como", theme: "essential" },

  // Preposiciones de tiempo (in/on/at reforzado) y cantidad
  { id: "a2-16", en: "some / any", es: "algo/algunos / ninguno,alguno (en preguntas y negaciones)", theme: "grammar" },
  { id: "a2-17", en: "much / many", es: "mucho (incontable) / muchos (contable)", theme: "grammar", example: "How much water? How many apples?", exampleEs: "¿Cuánta agua? ¿Cuántas manzanas?" },
  { id: "a2-18", en: "a lot of / a few / a little", es: "mucho/muchos / unos pocos / un poco", theme: "essential" },

  // Verbos frasales y de opinión comunes
  { id: "a2-19", en: "I think that... / I believe that...", es: "pienso que... / creo que...", theme: "phrases" },
  { id: "a2-20", en: "in my opinion", es: "en mi opinión", theme: "phrases" },
  { id: "a2-21", en: "I agree / I disagree", es: "estoy de acuerdo / no estoy de acuerdo", theme: "phrases" },
  { id: "a2-22", en: "it depends", es: "depende", theme: "phrases" },
  { id: "a2-23", en: "wake up / get up", es: "despertarse / levantarse", theme: "essential" },
  { id: "a2-24", en: "get dressed / go to bed", es: "vestirse / irse a dormir", theme: "essential" },
  { id: "a2-25", en: "look for / find", es: "buscar / encontrar", theme: "essential" },
  { id: "a2-26", en: "look forward to", es: "tener ganas de, esperar con ilusión", theme: "phrases", example: "I look forward to seeing you.", exampleEs: "Tengo ganas de verte." },
  { id: "a2-27", en: "however / but", es: "sin embargo / pero", theme: "phrases" },
  { id: "a2-28", en: "because / so", es: "porque / así que", theme: "phrases" },
  { id: "a2-29", en: "for example", es: "por ejemplo", theme: "phrases" },
  { id: "a2-30", en: "also / too", es: "también", theme: "phrases" },

  // Vocabulario abstracto y trabajo/tecnología
  { id: "a2-31", en: "problem / solution", es: "problema / solución", theme: "essential" },
  { id: "a2-32", en: "decision / choice", es: "decisión / elección", theme: "essential" },
  { id: "a2-33", en: "meeting / deadline", es: "reunión / fecha límite", theme: "essential" },
  { id: "a2-34", en: "password / internet connection", es: "contraseña / conexión a internet", theme: "essential" },
  { id: "a2-35", en: "send an email / attach a file", es: "enviar un correo / adjuntar un archivo", theme: "essential" },

  // Más falsos amigos (A2)
  { id: "a2-ff1", en: "realize", es: "darse cuenta (¡no es 'realizar', eso es 'to carry out'!)", theme: "essential" },
  { id: "a2-ff2", en: "attend", es: "asistir a (¡no es 'atender', eso es 'to assist / to serve'!)", theme: "essential" },
  { id: "a2-ff3", en: "success", es: "éxito (¡no es 'suceso', eso es 'event'!)", theme: "essential" },
  { id: "a2-ff4", en: "exit", es: "salida (¡no es 'éxito', eso es 'success'!)", theme: "essential" },
  { id: "a2-ff5", en: "sensible", es: "sensato (¡no es 'sensible', eso es 'sensitive'!)", theme: "essential" },
  { id: "a2-ff6", en: "pretend", es: "fingir (¡no es 'pretender', eso es 'to intend'!)", theme: "essential" },
  { id: "a2-ff7", en: "constipated", es: "estreñido (¡no es 'constipado/resfriado', eso es 'to have a cold'!)", theme: "essential" },
  { id: "a2-ff8", en: "college", es: "universidad (en EE.UU.) (¡no es 'colegio', eso es 'school'!)", theme: "essential" },
];

// --- Nivel B1: narrar en varios tiempos, matizar una opinión, vocabulario
// de actualidad, trabajo, salud, relaciones y tecnología — el escalón
// "usuario independiente" del CEFR.
const b1Cards: RawCard[] = [
  // Present perfect vs past simple (contraste más fino), modales de deducción
  { id: "B1-1", en: "I've never been to Japan", es: "nunca he estado en Japón (experiencia, sin fecha)", theme: "grammar" },
  { id: "B1-2", en: "I went to Japan in 2019", es: "fui a Japón en 2019 (momento específico)", theme: "grammar" },
  { id: "B1-3", en: "he must have left already", es: "debe haberse ido ya (deducción sobre el pasado)", theme: "grammar" },
  { id: "B1-4", en: "she might have forgotten", es: "puede que se le haya olvidado", theme: "grammar" },
  { id: "B1-5", en: "that can't be true", es: "eso no puede ser verdad", theme: "grammar" },
  { id: "B1-6", en: "if I were you, I would...", es: "si yo fuera tú, yo...", theme: "grammar" },
  { id: "B1-7", en: "you'd better + verb", es: "más te vale... / sería mejor que...", theme: "grammar" },

  // Conectores de matiz
  { id: "B1-8", en: "although / even though", es: "aunque", theme: "phrases" },
  { id: "B1-9", en: "whereas / while", es: "mientras que (contraste)", theme: "phrases" },
  { id: "B1-10", en: "nevertheless / nonetheless", es: "sin embargo / no obstante", theme: "phrases" },
  { id: "B1-11", en: "on the other hand", es: "por otro lado", theme: "phrases" },
  { id: "B1-12", en: "as for / regarding", es: "en cuanto a / respecto a", theme: "phrases" },
  { id: "B1-13", en: "overall", es: "en general, en conjunto", theme: "phrases" },

  // News / media
  { id: "B1-14", en: "the news / a news article", es: "las noticias / un artículo de noticias", theme: "essential" },
  { id: "B1-15", en: "according to", es: "según, de acuerdo con", theme: "phrases" },
  { id: "B1-16", en: "a survey / a poll", es: "una encuesta", theme: "essential" },
  { id: "B1-17", en: "society", es: "la sociedad", theme: "essential" },

  // Environment
  { id: "B1-18", en: "the environment / climate", es: "el medio ambiente / el clima", theme: "essential" },
  { id: "B1-19", en: "pollute / recycle", es: "contaminar / reciclar", theme: "essential" },
  { id: "B1-20", en: "sustainable / renewable", es: "sostenible / renovable", theme: "essential" },
  { id: "B1-21", en: "global warming", es: "el calentamiento global", theme: "essential" },
  { id: "B1-22", en: "save energy", es: "ahorrar energía", theme: "essential" },

  // Personality
  { id: "B1-23", en: "outgoing / shy", es: "extrovertido / tímido", theme: "essential" },
  { id: "B1-24", en: "ambitious / lazy", es: "ambicioso / perezoso", theme: "essential" },
  { id: "B1-25", en: "patient / stubborn", es: "paciente / terco", theme: "essential" },
  { id: "B1-26", en: "honest / straightforward", es: "honesto / franco", theme: "essential" },
  { id: "B1-27", en: "sensitive / generous", es: "sensible / generoso", theme: "essential" },

  // Travel / logistics
  { id: "B1-28", en: "book a hotel / a flight", es: "reservar un hotel / un vuelo", theme: "essential" },
  { id: "B1-29", en: "accommodation", es: "el alojamiento", theme: "essential" },
  { id: "B1-30", en: "customs / passport", es: "la aduana / el pasaporte", theme: "essential" },
  { id: "B1-31", en: "an itinerary", es: "un itinerario", theme: "essential" },
  { id: "B1-32", en: "cancel / postpone", es: "cancelar / posponer", theme: "essential" },

  // Work
  { id: "B1-33", en: "a contract / salary", es: "un contrato / el salario", theme: "essential" },
  { id: "B1-34", en: "training / an internship", es: "una capacitación / una pasantía", theme: "essential" },
  { id: "B1-35", en: "a colleague / the boss", es: "un colega / el jefe", theme: "essential" },
  { id: "B1-36", en: "apply for a job", es: "postularse a un empleo", theme: "essential" },
  { id: "B1-37", en: "quit / get fired", es: "renunciar / ser despedido", theme: "essential" },

  // Health
  { id: "B1-38", en: "an illness / a symptom", es: "una enfermedad / un síntoma", theme: "essential" },
  { id: "B1-39", en: "take care of yourself / recover", es: "cuidarse / recuperarse", theme: "essential" },
  { id: "B1-40", en: "make a doctor's appointment", es: "pedir cita con el médico", theme: "essential" },
  { id: "B1-41", en: "a prescription", es: "una receta médica", theme: "essential" },

  // Relationships
  { id: "B1-42", en: "argue / make up", es: "pelearse / reconciliarse", theme: "essential" },
  { id: "B1-43", en: "trust / respect", es: "la confianza / el respeto", theme: "essential" },
  { id: "B1-44", en: "fall in love with", es: "enamorarse de", theme: "essential" },
  { id: "B1-45", en: "break up / get married", es: "romper / casarse", theme: "essential" },

  // Technology / social media
  { id: "B1-46", en: "download / post", es: "descargar / publicar", theme: "essential" },
  { id: "B1-47", en: "a social network", es: "una red social", theme: "essential" },
  { id: "B1-48", en: "online safety", es: "la seguridad en línea", theme: "essential" },
  { id: "B1-49", en: "share / comment", es: "compartir / comentar", theme: "essential" },

  // Expresiones B1 de alta frecuencia
  { id: "B1-50", en: "it seems that / apparently", es: "parece que / al parecer", theme: "phrases" },
  { id: "B1-51", en: "realize / notice", es: "darse cuenta de / notar", theme: "essential" },
  { id: "B1-52", en: "tend to", es: "tender a", theme: "essential" },
  { id: "B1-53", en: "it's better to / I'd rather", es: "es mejor... / prefiero...", theme: "phrases" },
  { id: "B1-54", en: "have to / need to", es: "tener que / necesitar", theme: "phrases" },
  { id: "B1-55", en: "little by little / gradually", es: "poco a poco / gradualmente", theme: "phrases" },
];

function withLevel(level: Level) {
  return (c: RawCard): Card => ({ ...c, level });
}

export const seedCards: Card[] = [
  ...a1Cards.map(withLevel("A1")),
  ...a2Cards.map(withLevel("A2")),
  ...b1Cards.map(withLevel("B1")),
];
