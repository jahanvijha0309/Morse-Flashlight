import { MORSE_MAP, TIMING } from '../constants/morseCode';

export function textToMorse(text) {
  return text
    .toUpperCase()
    .split("")
    .map((ch) => MORSE_MAP[ch] ?? "")
    .filter(Boolean)
    .join(" ");
}

export function morseToSignals(morse) {
  const signals = [];
  const chars = morse.split(" ");
  chars.forEach((char, ci) => {
    if (char === "/") {
      if (signals.length > 0 && signals[signals.length - 1].type === "gap") {
        signals[signals.length - 1].duration = TIMING.WORD_GAP;
      } else {
        signals.push({ type: "gap", duration: TIMING.WORD_GAP });
      }
      return;
    }
    char.split("").forEach((sym, si) => {
      signals.push({ type: "flash", duration: sym === "." ? TIMING.DOT : TIMING.DASH });
      if (si < char.length - 1)
        signals.push({ type: "gap", duration: TIMING.SYMBOL_GAP });
    });
    if (ci < chars.length - 1 && chars[ci + 1] !== "/")
      signals.push({ type: "gap", duration: TIMING.CHAR_GAP });
  });
  return signals;
}

export function totalDuration(signals) {
  return signals.reduce((sum, s) => sum + s.duration, 0);
}

export function formatDuration(ms) {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(1)}s`;
}