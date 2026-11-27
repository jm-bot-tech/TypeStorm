/** Split into words with their trailing space attached, so wrapping only ever
 *  happens between words and never mid-word. */
export const splitTokens = (text) => {
  const out = [];
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === " ") {
      out.push({ start, text: text.slice(start, i + 1) });
      start = i + 1;
    }
  }
  if (start < text.length) out.push({ start, text: text.slice(start) });
  return out;
};

/** Index of the first character where `typed` diverges from `target`, or -1. */
export const firstErrorIndex = (typed, target) => {
  const n = Math.min(typed.length, target.length);
  for (let i = 0; i < n; i++) if (typed[i] !== target[i]) return i;
  return -1;
};
