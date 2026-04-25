export type FuriganaSegment =
  | { type: "kana"; text: string }
  | { type: "kanji"; text: string; reading: string };

// CJK Unified Ideographs + Extension A
const KANJI_RE = /[一-鿿㐀-䶿]/;

function isKanji(c: string): boolean {
  return KANJI_RE.test(c);
}

/**
 * Best-effort parser that aligns a Japanese sentence with its all-kana reading
 * to produce furigana. Each kanji *run* gets the corresponding kana span as a
 * single reading — we don't try to split readings across individual characters
 * inside a run, since that requires a tokenizer/dictionary.
 */
export function parseFurigana(
  sentence: string,
  reading: string,
): FuriganaSegment[] {
  const segments: FuriganaSegment[] = [];
  let s = 0;
  let r = 0;

  while (s < sentence.length) {
    if (isKanji(sentence[s])) {
      let kanjiEnd = s;
      while (kanjiEnd < sentence.length && isKanji(sentence[kanjiEnd])) {
        kanjiEnd++;
      }
      const kanji = sentence.slice(s, kanjiEnd);

      if (kanjiEnd >= sentence.length) {
        segments.push({
          type: "kanji",
          text: kanji,
          reading: reading.slice(r),
        });
        r = reading.length;
      } else {
        let kanaEnd = kanjiEnd;
        while (kanaEnd < sentence.length && !isKanji(sentence[kanaEnd])) {
          kanaEnd++;
        }
        const nextKana = sentence.slice(kanjiEnd, kanaEnd);
        const matchPos = reading.indexOf(nextKana, r);
        if (matchPos === -1) {
          segments.push({ type: "kanji", text: kanji, reading: "" });
        } else {
          segments.push({
            type: "kanji",
            text: kanji,
            reading: reading.slice(r, matchPos),
          });
          r = matchPos;
        }
      }
      s = kanjiEnd;
    } else {
      let kanaEnd = s;
      while (kanaEnd < sentence.length && !isKanji(sentence[kanaEnd])) {
        kanaEnd++;
      }
      const kana = sentence.slice(s, kanaEnd);
      segments.push({ type: "kana", text: kana });
      const matchPos = reading.indexOf(kana, r);
      r = matchPos === -1 ? r + kana.length : matchPos + kana.length;
      s = kanaEnd;
    }
  }

  return segments;
}
