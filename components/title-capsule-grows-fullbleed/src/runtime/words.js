const OPENERS = new Set(Array.from("([{<«‹“‘「『《〈（［｛【〔〖"));
const SPACE = /^\s+$/u;
const HAN_KANA_HANGUL = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af\uf900-\ufaff]/u;
const LETTER_OR_DIGIT = /[\p{L}\p{N}]/u;
function roughPieces(sentence) {
  const pieces = [];
  let run = "";
  const flush = () => {
    if (run) {
      pieces.push({ segment: run, isWordLike: true });
      run = "";
    }
  };
  for (const sign of Array.from(sentence)) {
    if (SPACE.test(sign)) {
      flush();
      pieces.push({ segment: sign, isWordLike: false });
    } else if (HAN_KANA_HANGUL.test(sign)) {
      flush();
      pieces.push({ segment: sign, isWordLike: true });
    } else if (LETTER_OR_DIGIT.test(sign)) run += sign;
    else {
      flush();
      pieces.push({ segment: sign, isWordLike: false });
    }
  }
  flush();
  return pieces;
}
function toWords(sentence, locale) {
  const text = String(sentence ?? "");
  const pieces = typeof Intl === "object" && Intl.Segmenter ? Array.from(new Intl.Segmenter(locale, { granularity: "word" }).segment(text)) : roughPieces(text);
  const words = [];
  let lead = "";
  for (const piece of pieces) {
    const last = words[words.length - 1];
    if (SPACE.test(piece.segment)) {
      if (last && !lead) last.gap = true;
    } else if (piece.isWordLike) {
      words.push({ text: lead + piece.segment, gap: false });
      lead = "";
    } else if (OPENERS.has(piece.segment) || !last || last.gap || lead) {
      lead += piece.segment;
    } else {
      last.text += piece.segment;
    }
  }
  if (lead) {
    const last = words[words.length - 1];
    if (last && !last.gap) last.text += lead;
    else words.push({ text: lead, gap: false });
  }
  return words;
}
const joinWords = (words) => words.map((word) => word.text + (word.gap ? " " : "")).join("").trim();
export {
  joinWords,
  toWords
};
