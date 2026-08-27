# step by step — práctica diaria de inglés

App personal para llevar el inglés de cero a nivel nativo (A1 → C2), gemela
de [`francais`](../francais) (el mismo proyecto para practicar francés) pero
con contenido y enfoque propios de inglés. Next.js (App Router) +
TypeScript + Tailwind v4, 100% client-side (sin backend, sin base de
datos), pensada para deploy gratis en Vercel.

## Por qué existe / mismo enfoque que `francais`

Mismo motor, mismo diseño, mismos principios — a petición explícita del
usuario ("quiero ese mismo enfoque, pero para aprender inglés"):
**repetición espaciada + input comprensible + recuperación activa**, sin
gamificación agresiva. Ver el README de `francais` para las fuentes de
cognición completas (Learning Scientists / 6 estrategias). La diferencia
real de este proyecto es el **contenido**, construido específicamente para
un hispanohablante aprendiendo inglés — no una traducción del contenido
francés.

## Contenido basado en investigación (no solo conocimiento general)

Antes de escribir el vocabulario y las reglas, se investigó:
- **Oxford 3000 / listas de frecuencia por nivel CEFR** — vocabulario de
  alta frecuencia como base de A1/A2 (no se copió ningún listado
  propietario, se usó como referencia de qué palabras priorizar).
- **Errores documentados de hispanohablantes aprendiendo inglés**: grupos
  consonánticos finales que se comen (worked→"work"), vocales cortas vs
  largas (ship/sheep), sonidos que no existen en español ('th', 'v' vs
  'b'), artículos, preposiciones, falsos amigos (actually, embarrassed,
  library, parents, large...), y el patrón "I'm hungry" vs "tengo hambre"
  (to be + adjetivo, no tener + sustantivo).

Todo el contenido de `data/` está diseñado alrededor de estos puntos de
interferencia reales, no genérico.

## Páginas (idénticas en estructura a `francais`)

- **`/` (Hoy)** — dashboard: racha, meta diaria, progreso por categoría,
  nivel actual, aviso de palabras que se resisten.
- **`/review` (Repasar)** — flashcards SRS (SM-2), selector de sesión
  5/15/30 min/todo, atajos de teclado, paso de elaboración en tarjetas nuevas.
- **`/leer` (Leer)** — input comprensible con audio, palabras clicables con
  traducción automática (API MyMemory, `langpair=en|es`).
- **`/gramatica` (Gramática)** — enseñar → practicar → corregir, agrupado
  por nivel CEFR.
- **`/pronunciacion` (Pronunciar)** — TTS + regla + práctica con
  reconocimiento de voz (mismo disclaimer honesto que `francais`: es
  voz→texto, no evaluación fonética real).
- **`/errores` (Mis errores)** — palabras con `lapses >= 2` + reglas
  gramaticales explicadas.
- **`/niveles` (Niveles)** — mapa CEFR A1→C2.

## Motor (lib/) — igual que `francais`, sin cambios de lógica

`lib/srs.ts` es una copia exacta (algoritmo agnóstico al idioma).
`lib/storage.ts` usa el prefijo de claves `en.*.v1` en vez de `fr.*.v1`
(así que ambas apps pueden vivir en el mismo navegador sin pisarse el
`localStorage` — de hecho, cada una tiene su propio dominio en Vercel, así
que ya estarían aisladas, pero el prefijo distinto es una capa extra de
seguridad). `lib/deck.ts` es igual (incluye `levelOrderedFresh` para
introducir tarjetas nuevas nivel por nivel). `lib/speech.ts` y
`lib/recognition.ts` usan `en-US` en vez de `fr-FR`. `lib/translate.ts`
usa `langpair=en|es`.

## Datos (data/) — contenido nuevo, no reutilizado

- `data/cards.ts` — 144 tarjetas (101 A1 + 43 A2). Campo `en` en vez de
  `fr` (el inglés no tiene género gramatical, así que se quitó el campo
  `gender` que sí tenía `Card` en `francais`). Incluye una sección
  dedicada de falsos amigos de alta frecuencia.
- `data/sentences.ts` — 30 frases (22 A1 + 8 A2), escritas para reforzar
  los puntos de interferencia (do/does, to be + sensaciones, artículos),
  no solo vocabulario suelto.
- `data/grammar-notes.ts` — 11 reglas (7 A1 + 4 A2): sujeto "it" para
  clima/hora, do/does, to be + sensaciones, artículos, orden de
  adjetivos, posesivo 's, there is/are (A1); past simple, preguntas en
  pasado, going to vs will, comparativos (A2).
- `data/pronunciation.ts` — 15 palabras, cada una **una sola palabra**
  (nunca "a / b") porque el módulo de pronunciación habla la palabra y
  compara el reconocimiento de voz contra ella — un par "ship / sheep"
  rompería esa comparación. El contraste mínimo (par mínimo) se explica en
  el texto de la regla, no en el campo que se pronuncia.

## Diseño — idéntico a `francais`, mismo `globals.css`

Misma paleta calmada (verde salvia / azul apagado / terracota en vez de
rojo), misma tipografía (Newsreader + Inter), mismo sistema `.card` /
`.card-hover` / `.tricolor`. Cambios de marca: nombre "step by step" (en
vez de "petit à petit"), logo 🌿→🌱 para poder distinguir las pestañas del
navegador cuando ambas apps están abiertas a la vez.

## Estado

Build limpio (`npm run build`) y las 7 rutas responden 200 en el dev
server. **No probado visualmente en navegador real** (mismo problema de
conexión de Chrome-en-Claude que en `francais`) — revisar en el celular
antes de confiar en el diseño responsive.

Repo con `git init` hecho por `create-next-app`, **sin commits del
contenido todavía** — pendiente decidir con el usuario cuándo commitear y
subir a GitHub/Vercel (mismo flujo que se está preparando para `francais`).

## Pendiente / próximos pasos

Igual que `francais`:
- **B1-C2**: seguir el patrón `RawCard[]` + `withLevel("B1")` en
  `data/cards.ts` y `data/grammar-notes.ts`. Nada más que tocar — el
  ordenamiento por nivel y `/niveles` los recogen solos.
- **Capa con IA** (conversación, ejercicios adaptativos): misma decisión
  pendiente de costo/API key que en `francais`.
- Pronunciación con evaluación fonética real requeriría un servicio pago
  (Azure Pronunciation Assessment o similar) — la versión gratuita actual
  es honesta sobre esa limitación en la propia UI.

## Deploy

```bash
npm run build
```

Conectar a Vercel (plan gratis) — sin variables de entorno necesarias.

## Desarrollo local

```bash
npm run dev
```

Abre `http://localhost:3000`.
