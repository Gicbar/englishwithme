export type PronunciationItem = {
  id: string;
  en: string; // una sola palabra/frase — es lo que se pronuncia y se compara
              // con el reconocimiento de voz, por eso nunca lleva "/"
  es: string;
  tip: string; // regla de pronunciación, basada en los errores más comunes
               // documentados para hispanohablantes que aprenden inglés
};

export const pronunciationItems: PronunciationItem[] = [
  {
    id: "pr1",
    en: "think",
    es: "pensar",
    tip: "El sonido 'th' no existe en español. Para el 'th' sordo (think, three) pon la lengua entre los dientes y sopla aire, sin usar la voz — no digas 'sink' ni 'zink'.",
  },
  {
    id: "pr2",
    en: "this",
    es: "esto/esta",
    tip: "El otro 'th' (this, that, mother) es igual de posición pero CON voz (vibra la garganta) — distinto del 'th' de think. Muchos hispanohablantes lo cambian por 'd' ('dis' en vez de 'this').",
  },
  {
    id: "pr3",
    en: "sheep",
    es: "oveja",
    tip: "El español no distingue vocales cortas de largas. 'ship' (barco, i corta como en 'bit') y 'sheep' (oveja, i larga 'ee') son palabras completamente distintas — confundirlas cambia el significado.",
  },
  {
    id: "pr4",
    en: "very",
    es: "muy",
    tip: "En español, 'b' y 'v' suenan casi igual. En inglés son sonidos distintos: 'v' (very, video) se hace con los dientes sobre el labio inferior, vibrando; 'b' (berry, boy) es con los labios juntos, sin fricción.",
  },
  {
    id: "pr5",
    en: "worked",
    es: "trabajé/trabajado",
    tip: "El español no permite grupos de consonantes al final de palabra, así que se tiende a comerse el sonido final: 'worked' se pronuncia con la 'kt' completa, no 'work'. Lo mismo pasa con 'asked', 'text', 'next'.",
  },
  {
    id: "pr6",
    en: "wanted",
    es: "quise/quería",
    tip: "La terminación -ed tiene TRES sonidos distintos según la última letra del verbo: /d/ después de sonido con voz (played), /t/ después de sonido sordo (worked), e /ɪd/ solo después de 't' o 'd' — como en 'wanted', que se dice 'wan-tid', no 'wantd'.",
  },
  {
    id: "pr7",
    en: "red",
    es: "rojo",
    tip: "La 'r' inglesa no se enrolla ni golpea contra el paladar como en español — la lengua no toca casi nada y se curva hacia atrás. Es más parecida a un sonido suave, casi una vocal.",
  },
  {
    id: "pr8",
    en: "house",
    es: "casa",
    tip: "La 'h' inglesa SÍ se pronuncia (como una exhalación suave), a diferencia del español donde la 'h' es muda. No digas 'ouse' — debe sonar la 'h' al inicio.",
  },
  {
    id: "pr9",
    en: "well",
    es: "bien",
    tip: "El sonido 'w' no existe igual en español — se redondean los labios como para silbar y luego se abre la boca. No es lo mismo que 'gu' ('well' no es 'güell').",
  },
  {
    id: "pr10",
    en: "about",
    es: "acerca de",
    tip: "El sonido más común del inglés es la 'schwa' (ə): una vocal corta y relajada que aparece en sílabas no acentuadas — 'about' suena 'ə-BAUT', no 'a-bout' con las dos vocales claras. El español pronuncia todas las vocales con claridad; el inglés las 'relaja' cuando no llevan el acento.",
  },
  {
    id: "pr11",
    en: "knife",
    es: "cuchillo",
    tip: "El inglés tiene muchas letras mudas heredadas de otros idiomas: la 'k' de 'knife' no se pronuncia. Lo mismo pasa con la 'b' de 'comb' o la 'w' de 'write'. No hay una regla simple — se aprenden palabra por palabra.",
  },
  {
    id: "pr12",
    en: "record",
    es: "disco / récord (sustantivo)",
    tip: "El inglés es un idioma de acento variable: la misma palabra cambia de significado según qué sílaba se acentúe. Como sustantivo se acentúa en la primera sílaba (RÉ-cord); como verbo ('grabar'), en la segunda (re-CÓRD). El español casi no tiene este fenómeno.",
  },
  {
    id: "pr13",
    en: "cut",
    es: "cortar",
    tip: "El inglés tiene más sonidos vocálicos que el español (que solo tiene 5). 'cat' usa una 'a' abierta que no existe en español, y 'cut' usa una vocal corta y relajada distinta — no confundirlas con la 'a' española.",
  },
  {
    id: "pr14",
    en: "she",
    es: "ella",
    tip: "'sh' (she, shop) es un sonido único, distinto de 's'. Muchos hispanohablantes lo simplifican a 's' — pero 'she' y 'see' deben sonar claramente distintas.",
  },
  {
    id: "pr15",
    en: "Wednesday",
    es: "miércoles",
    tip: "Otra palabra con letras completamente mudas: la primera 'd' de 'Wednesday' no se pronuncia. Suena 'WENZ-day', no 'wed-nes-day'. Lo mismo pasa con la 's' de 'island'.",
  },
];
