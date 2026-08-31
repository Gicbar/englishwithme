import type { Sentence } from "@/lib/types";

// Input comprensible A1/A2: frases de uso cotidiano, escritas para reforzar
// justo los puntos donde el español interfiere (to be + sensación, do/does,
// artículos, falsos amigos) — no solo vocabulario suelto.
export const seedSentences: Sentence[] = [
  { id: "st1", en: "Hello, my name is Camilo. Nice to meet you.", es: "Hola, me llamo Camilo. Mucho gusto.", theme: "greetings", level: "A1", source: "Uso cotidiano" },
  { id: "st2", en: "I'm from Colombia and I live in Bogotá.", es: "Soy de Colombia y vivo en Bogotá.", theme: "greetings", level: "A1", source: "Uso cotidiano" },
  { id: "st3", en: "My favorite color is blue, but I also like green.", es: "Mi color favorito es el azul, pero también me gusta el verde.", theme: "colors", level: "A1", source: "Uso cotidiano" },
  { id: "st4", en: "I'm hungry. Let's eat rice and chicken.", es: "Tengo hambre. Comamos arroz con pollo.", theme: "food", level: "A1", source: "Uso cotidiano" },
  { id: "st5", en: "I'm thirsty, but I don't want coffee. I want water.", es: "Tengo sed, pero no quiero café. Quiero agua.", theme: "food", level: "A1", source: "Uso cotidiano" },
  { id: "st6", en: "There is a table and two chairs in the kitchen.", es: "Hay una mesa y dos sillas en la cocina.", theme: "house", level: "A1", source: "Uso cotidiano" },
  { id: "st7", en: "I love traveling, but I don't like flying.", es: "Me encanta viajar, pero no me gusta volar.", theme: "hobbies", level: "A1", source: "Uso cotidiano" },
  { id: "st8", en: "Do you like music? Yes, I love it.", es: "¿Te gusta la música? Sí, me encanta.", theme: "hobbies", level: "A1", source: "Uso cotidiano" },
  { id: "st9", en: "She doesn't like sports, but she loves swimming.", es: "A ella no le gustan los deportes, pero le encanta nadar.", theme: "hobbies", level: "A1", source: "Uso cotidiano" },
  { id: "st10", en: "This is my book and that is your notebook.", es: "Este es mi libro y ese es tu cuaderno.", theme: "grammar", level: "A1", source: "Uso cotidiano" },
  { id: "st11", en: "My mother is a doctor and my father is a teacher.", es: "Mi madre es doctora y mi padre es profesor.", theme: "essential", level: "A1", source: "Uso cotidiano" },
  { id: "st12", en: "I have a brother and a sister.", es: "Tengo un hermano y una hermana.", theme: "essential", level: "A1", source: "Uso cotidiano" },
  { id: "st13", en: "It's raining today, but tomorrow it's sunny.", es: "Hoy está lloviendo, pero mañana hace sol.", theme: "essential", level: "A1", source: "Uso cotidiano" },
  { id: "st14", en: "What time is it? It's three o'clock.", es: "¿Qué hora es? Son las tres.", theme: "essential", level: "A1", source: "Uso cotidiano" },
  { id: "st15", en: "Excuse me, where is the train station?", es: "Disculpe, ¿dónde está la estación de tren?", theme: "essential", level: "A1", source: "Uso cotidiano" },
  { id: "st16", en: "It's near, go straight ahead and turn left.", es: "Está cerca, siga derecho y gire a la izquierda.", theme: "essential", level: "A1", source: "Uso cotidiano" },
  { id: "st17", en: "How much does this cost? It's very expensive.", es: "¿Cuánto cuesta esto? Es muy caro.", theme: "essential", level: "A1", source: "Uso cotidiano" },
  { id: "st18", en: "Sorry, I don't understand. Can you repeat, please?", es: "Perdón, no entiendo. ¿Puedes repetir, por favor?", theme: "essential", level: "A1", source: "Uso cotidiano" },
  { id: "st19", en: "Actually, I'm not embarrassed, I'm just tired.", es: "En realidad, no estoy avergonzado, solo estoy cansado.", theme: "essential", level: "A1", source: "Falsos amigos" },
  { id: "st20", en: "My parents work at the library, not at a bookstore.", es: "Mis padres trabajan en la biblioteca, no en una librería.", theme: "essential", level: "A1", source: "Falsos amigos" },
  { id: "st21", en: "Do you speak English? A little, but I'm learning.", es: "¿Hablas inglés? Un poco, pero estoy aprendiendo.", theme: "verbs", level: "A1", source: "Uso cotidiano" },
  { id: "st22", en: "We are happy because today is Friday.", es: "Estamos felices porque hoy es viernes.", theme: "essential", level: "A1", source: "Uso cotidiano" },

  // --- Nivel A2 ---
  { id: "st23", en: "Yesterday I worked a lot, so today I'm tired.", es: "Ayer trabajé mucho, así que hoy estoy cansado.", theme: "grammar", level: "A2", source: "Uso cotidiano" },
  { id: "st24", en: "I went to the market and I bought some fruit.", es: "Fui al mercado y compré algo de fruta.", theme: "grammar", level: "A2", source: "Uso cotidiano" },
  { id: "st25", en: "Did you like the movie? I didn't understand the ending.", es: "¿Te gustó la película? No entendí el final.", theme: "grammar", level: "A2", source: "Uso cotidiano" },
  { id: "st26", en: "Next year, I'm going to visit New York.", es: "El próximo año, voy a visitar Nueva York.", theme: "grammar", level: "A2", source: "Uso cotidiano" },
  { id: "st27", en: "This city is bigger than mine, but it's more expensive.", es: "Esta ciudad es más grande que la mía, pero es más cara.", theme: "essential", level: "A2", source: "Uso cotidiano" },
  { id: "st28", en: "In my opinion, English is easier than French.", es: "En mi opinión, el inglés es más fácil que el francés.", theme: "phrases", level: "A2", source: "Uso cotidiano" },
  { id: "st29", en: "I realized I forgot my password again.", es: "Me di cuenta de que olvidé mi contraseña otra vez.", theme: "essential", level: "A2", source: "Falsos amigos" },
  { id: "st30", en: "I look forward to attending the meeting tomorrow.", es: "Tengo ganas de asistir a la reunión mañana.", theme: "phrases", level: "A2", source: "Falsos amigos" },

  // --- Nivel B1 ---
  { id: "st31", en: "I've never been to Japan, but I went to Korea in 2019.", es: "Nunca he estado en Japón, pero fui a Corea en 2019.", theme: "grammar", level: "B1", source: "Uso cotidiano" },
  { id: "st32", en: "He's not answering his phone, he must have left already.", es: "No contesta el teléfono, debe haberse ido ya.", theme: "grammar", level: "B1", source: "Uso cotidiano" },
  { id: "st33", en: "If I were you, I would apply for that job.", es: "Si yo fuera tú, me postularía a ese empleo.", theme: "grammar", level: "B1", source: "Uso cotidiano" },
  { id: "st34", en: "Although it's raining, we decided to go out anyway.", es: "Aunque está lloviendo, decidimos salir de todos modos.", theme: "phrases", level: "B1", source: "Uso cotidiano" },
  { id: "st35", en: "According to the news, the climate is changing faster than expected.", es: "Según las noticias, el clima está cambiando más rápido de lo esperado.", theme: "essential", level: "B1", source: "Uso cotidiano" },
  { id: "st36", en: "She's an honest person who tends to work too much.", es: "Es una persona honesta que tiende a trabajar demasiado.", theme: "essential", level: "B1", source: "Uso cotidiano" },
  { id: "st37", en: "They argued, but they made up the next day.", es: "Se pelearon, pero se reconciliaron al día siguiente.", theme: "essential", level: "B1", source: "Uso cotidiano" },
  { id: "st38", en: "You'd better see a doctor before it gets worse.", es: "Más te vale ver a un médico antes de que empeore.", theme: "grammar", level: "B1", source: "Uso cotidiano" },
];
