import type { Level } from "@/lib/types";

// Reglas gramaticales explicadas con el "por qué" — enfocadas en los puntos
// donde el español interfiere con el inglés (investigado: sujeto obligatorio,
// auxiliar do/does, "to be" para sensaciones, artículos, orden de adjetivos,
// posesivo 's — errores documentados como los más comunes de hispanohablantes).
export type Drill = {
  prompt: string; // frase con un hueco marcado como ___
  answers: string[]; // respuestas aceptadas (normalizadas: minúsculas, sin puntuación final)
};

export type GrammarNote = {
  id: string;
  title: string;
  level: Level;
  wrong: string;
  right: string;
  why: string;
  cardIds: string[];
  drills: Drill[];
};

type RawNote = Omit<GrammarNote, "level">;

const a1Notes: RawNote[] = [
  {
    id: "g-dummy-it",
    title: "El sujeto 'it' para clima y hora",
    wrong: "Is raining. / Is three o'clock.",
    right: "It's raining. / It's three o'clock.",
    why: "En español, 'llueve' y 'son las tres' no llevan sujeto. En inglés SIEMPRE hace falta un sujeto — para clima, hora y muchas expresiones impersonales se usa 'it' aunque no se refiera a nada concreto. Nunca se omite.",
    cardIds: ["e14", "e15", "e21", "e22"],
    drills: [
      { prompt: "___ raining today. (está)", answers: ["it's", "it is"] },
      { prompt: "___ three o'clock. (son las)", answers: ["it's", "it is"] },
      { prompt: "___ hot today. (hace calor)", answers: ["it's", "it is"] },
    ],
  },
  {
    id: "g-do-does",
    title: "El auxiliar do/does en preguntas y negaciones",
    wrong: "You like coffee? / I not like coffee.",
    right: "Do you like coffee? / I don't like coffee.",
    why: "El español no tiene un equivalente de 'do' — solo cambia la entonación o usa 'no'. En inglés, el presente simple necesita el auxiliar do/does para preguntas (Do you...? Does he...?) y negaciones (I don't, he doesn't). Es obligatorio, no opcional.",
    cardIds: ["gr10", "v4"],
    drills: [
      { prompt: "___ you speak English? (¿tú...?)", answers: ["do"] },
      { prompt: "___ she like music? (¿ella...?)", answers: ["does"] },
      { prompt: "I ___ like vegetables. (no me gustan)", answers: ["don't", "do not"] },
    ],
  },
  {
    id: "g-tobe-feelings",
    title: "'to be' + adjetivo para sensaciones (no 'to have')",
    wrong: "I have hunger. I have 20 years.",
    right: "I'm hungry. I'm 20 years old.",
    why: "En español decimos 'tener hambre/sed/frío/años' (tener + sustantivo). En inglés se usa 'to be' + adjetivo: I'm hungry, I'm thirsty, I'm cold, I'm afraid, I'm 20 years old. Traducir 'tener' literalmente como 'to have' aquí es un error clásico.",
    cardIds: ["f9"],
    drills: [
      { prompt: "I ___ hungry. (tengo hambre → soy/estoy)", answers: ["am", "'m"] },
      { prompt: "She ___ thirsty. (tiene sed)", answers: ["is", "'s"] },
      { prompt: "We ___ cold. (tenemos frío)", answers: ["are", "'re"] },
    ],
  },
  {
    id: "g-articles",
    title: "a / an / the / (sin artículo) en generalizaciones",
    wrong: "I like the coffee. I want a water.",
    right: "I like coffee. I want water.",
    why: "Para hablar en general (gustos, categorías) el inglés NO usa artículo — al revés que el español, que sí usa 'el/la'. 'The' se usa solo para algo específico ya mencionado. 'A/an' es solo para sustantivos contables singulares.",
    cardIds: ["gr1", "gr2"],
    drills: [
      { prompt: "I like ___ music. (en general, sin artículo)", answers: [""] },
      { prompt: "I have ___ apple. (delante de vocal)", answers: ["an"] },
      { prompt: "___ book on the table is mine. (específico, ya mencionado)", answers: ["the"] },
    ],
  },
  {
    id: "g-adjective-order",
    title: "Los adjetivos van antes del sustantivo y no cambian",
    wrong: "a car red / cars reds",
    right: "a red car / red cars",
    why: "En español el adjetivo suele ir después ('un carro rojo') y concuerda en género/número ('carros rojos'). En inglés el adjetivo va SIEMPRE antes del sustantivo y nunca cambia de forma, sin importar si es singular, plural, masculino o femenino.",
    cardIds: ["e16", "e17"],
    drills: [
      { prompt: "I have a ___ car. (rojo)", answers: ["red"] },
      { prompt: "These are ___ books. (grandes, sin 's')", answers: ["big"] },
    ],
  },
  {
    id: "g-possessive-s",
    title: "El posesivo 's (no 'the book of Maria')",
    wrong: "the book of Maria",
    right: "Maria's book",
    why: "El español dice 'el libro de María' (sustantivo + de + dueño). El inglés casi siempre invierte el orden con 's: dueño + 's + sustantivo. Se usa sobre todo con personas: Maria's book, my brother's car, the dog's toy.",
    cardIds: ["e11", "e12"],
    drills: [
      { prompt: "This is Anna___ book. (posesivo)", answers: ["'s"] },
      { prompt: "My brother___ car is new. (posesivo)", answers: ["'s"] },
    ],
  },
  {
    id: "g-there-is-are",
    title: "there is / there are (no un solo 'hay')",
    wrong: "There is two chairs in the kitchen.",
    right: "There are two chairs in the kitchen.",
    why: "El español usa 'hay' tanto para singular como plural. El inglés distingue: 'there is' para singular/incontable, 'there are' para plural. Hay que revisar si lo que sigue es uno o varios antes de elegir.",
    cardIds: ["h1", "h3"],
    drills: [
      { prompt: "There ___ a table in the room. (singular)", answers: ["is"] },
      { prompt: "There ___ two chairs. (plural)", answers: ["are"] },
      { prompt: "There ___ a lot of people here. (plural)", answers: ["are"] },
    ],
  },
];

// --- Nivel A2 ---
const a2Notes: RawNote[] = [
  {
    id: "g-past-simple",
    title: "Past simple: -ed y verbos irregulares",
    wrong: "Yesterday I work a lot.",
    right: "Yesterday I worked a lot.",
    why: "Para hablar de acciones terminadas en el pasado, los verbos regulares añaden -ed (work→worked, study→studied). Muchos verbos comunes son irregulares y hay que memorizarlos: go→went, have→had, do→did, see→saw, eat→ate. 'Yesterday' es una pista de que hace falta el pasado.",
    cardIds: ["a2-3", "a2-4", "a2-5"],
    drills: [
      { prompt: "Yesterday, I ___ (work) a lot.", answers: ["worked"] },
      { prompt: "Last year, I ___ (go) to Peru.", answers: ["went"] },
      { prompt: "She ___ (have) a meeting this morning.", answers: ["had"] },
    ],
  },
  {
    id: "g-past-questions",
    title: "Preguntas y negaciones en pasado: did / didn't",
    wrong: "You liked the movie?",
    right: "Did you like the movie?",
    why: "Igual que 'do/does' en presente, el pasado usa 'did' como auxiliar para preguntas y negaciones — y el verbo principal vuelve a su forma base (sin -ed): Did you like...? I didn't like...",
    cardIds: ["a2-6"],
    drills: [
      { prompt: "___ you see that movie? (¿tú...?, pasado)", answers: ["did"] },
      { prompt: "I ___ understand the ending. (no entendí)", answers: ["didn't", "did not"] },
    ],
  },
  {
    id: "g-going-to-will",
    title: "going to (planes) vs will (decisiones/predicciones)",
    wrong: "I will visit Paris next year. (para un plan ya decidido)",
    right: "I'm going to visit Paris next year.",
    why: "'going to' se usa para planes que ya decidiste antes de hablar. 'will' se usa para decisiones que tomas en el momento de hablar, o predicciones sin evidencia clara: 'I think it will rain' vs 'I'm going to travel next month' (ya lo planeaste).",
    cardIds: ["a2-7", "a2-8"],
    drills: [
      { prompt: "Next year, I'm ___ to visit New York. (plan)", answers: ["going"] },
      { prompt: "I think it ___ rain tomorrow. (predicción)", answers: ["will"] },
    ],
  },
  {
    id: "g-comparatives",
    title: "Comparativos: -er que / more... than",
    wrong: "This city is more big than mine.",
    right: "This city is bigger than mine.",
    why: "Adjetivos cortos (1 sílaba, o 2 terminadas en -y) añaden -er: big→bigger, easy→easier. Adjetivos largos (2+ sílabas) usan 'more... than': expensive→more expensive than. Nunca se combinan las dos formas ('more bigger' es incorrecto).",
    cardIds: ["a2-12", "a2-13", "a2-14"],
    drills: [
      { prompt: "This city is ___ (big) than mine.", answers: ["bigger"] },
      { prompt: "This phone is ___ (expensive) than that one.", answers: ["more expensive"] },
      { prompt: "That was the ___ (good) day of my life.", answers: ["best"] },
    ],
  },
];

// --- Nivel B1 ---
const b1Notes: RawNote[] = [
  {
    id: "g-present-perfect-vs-past",
    title: "Present perfect vs past simple",
    wrong: "I went to Japan three times. (sin fecha, hablando de experiencia)",
    right: "I've been to Japan three times.",
    why: "El español no distingue esto — 'he ido' y 'fui' se mezclan según la región. En inglés: present perfect (have/has + participio) para experiencias sin fecha concreta o que conectan con el presente ('I've been to Japan'). Past simple para un momento específico y terminado ('I went to Japan in 2019'). Si aparece una fecha/momento exacto, casi siempre es past simple.",
    cardIds: ["B1-1", "B1-2"],
    drills: [
      { prompt: "I ___ (never/be) to Japan. (experiencia, sin fecha)", answers: ["have never been", "never have been", "'ve never been"] },
      { prompt: "I ___ (go) to Japan in 2019. (fecha específica)", answers: ["went"] },
      { prompt: "She ___ (already/finish) her homework. (conecta con el presente)", answers: ["has already finished", "already has finished", "'s already finished"] },
    ],
  },
  {
    id: "g-modals-deduction",
    title: "Modales de deducción: must have / might have / can't have",
    wrong: "He is late, he have an accident. (sin verbo modal)",
    right: "He's late, he must have had an accident.",
    why: "Para deducir algo sobre el pasado sin estar 100% seguro, se usa modal + have + participio: 'must have' (casi seguro que sí), 'might/could have' (es posible), 'can't have' (casi seguro que no). No se conjuga el verbo principal — siempre queda en participio.",
    cardIds: ["B1-3", "B1-4", "B1-5"],
    drills: [
      { prompt: "He's not answering, he ___ have left already. (deducción fuerte: debe)", answers: ["must"] },
      { prompt: "She ___ have forgotten, I'm not sure. (posibilidad: puede que)", answers: ["might", "could"] },
      { prompt: "That ___ have been him, he was in Peru that day. (imposibilidad: no puede)", answers: ["can't", "cannot"] },
    ],
  },
  {
    id: "g-conditional-2",
    title: "Second conditional: if + past simple, would + verbo",
    wrong: "If I am you, I will study more. (mezcla tiempos reales con hipótesis)",
    right: "If I were you, I would study more.",
    why: "Para situaciones hipotéticas o poco probables en el presente/futuro, se usa 'if + past simple, ... would + infinitivo'. Con el verbo 'to be' en la parte del 'if', lo correcto es 'were' para todas las personas (if I were, if he were), no 'was' — aunque en habla informal se oye 'was'.",
    cardIds: ["B1-6"],
    drills: [
      { prompt: "If I ___ you, I would ask for help. (were/hipotético)", answers: ["were"] },
      { prompt: "If she had more time, she ___ (travel) more.", answers: ["would travel"] },
      { prompt: "If it rained, we ___ (stay) home.", answers: ["would stay"] },
    ],
  },
  {
    id: "g-relative-clauses",
    title: "Pronombres relativos: who / which / that / whose",
    wrong: "The man which called you is my brother.",
    right: "The man who called you is my brother.",
    why: "'who' se usa para personas (the man who...). 'which' se usa para cosas (the book which...). 'that' puede reemplazar a los dos en frases informales/restrictivas (the man that... / the book that...). 'whose' indica posesión (the man whose car...).",
    cardIds: [],
    drills: [
      { prompt: "The woman ___ works with me is from Chile. (persona)", answers: ["who", "that"] },
      { prompt: "The book ___ is on the table is mine. (cosa)", answers: ["which", "that"] },
      { prompt: "That's the man ___ car was stolen. (posesión)", answers: ["whose"] },
    ],
  },
];

function withLevel(level: Level) {
  return (n: RawNote): GrammarNote => ({ ...n, level });
}

export const grammarNotes: GrammarNote[] = [
  ...a1Notes.map(withLevel("A1")),
  ...a2Notes.map(withLevel("A2")),
  ...b1Notes.map(withLevel("B1")),
];
