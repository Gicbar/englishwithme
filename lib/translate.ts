// Traducción rápida en→es al tocar una palabra — API pública gratuita, sin
// key. Es solo un punto de partida: el usuario siempre puede corregirla
// antes de guardar la tarjeta.
export async function translateWord(en: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(en)}&langpair=en|es`,
      { signal: AbortSignal.timeout(5000) }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const text: string | undefined = data?.responseData?.translatedText;
    if (!text) return null;
    if (text.trim().toLowerCase() === en.trim().toLowerCase()) return null;
    return text;
  } catch {
    return null;
  }
}
