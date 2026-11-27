import { SCRIPT_LINES, SENTENCES } from "./content";
import { WORD_BANK } from "./words";

/**
 * Every mode is "type the target string"; they differ only in what supplies
 * the next target, what the clock does, and how the target is displayed.
 */
export const MODES = [
  {
    id: "words",
    name: "WORDS",
    tagline: "Single words, rapid fire.",
    spec: "TIMED · 30S / 60S",
    kind: "timed",
    bank: WORD_BANK,
    display: "word",
    showQueue: true,
    durations: [30, 60],
    rules: [
      "One word at a time, typed exactly.",
      "Each finished word charges the core by one.",
      "A wrong key discharges the whole streak.",
      "The clock starts on your first keystroke.",
    ],
  },
  {
    id: "sentences",
    name: "SENTENCES",
    tagline: "Full sentences against the clock.",
    spec: "TIMED · 30S / 60S",
    kind: "timed",
    bank: SENTENCES,
    display: "passage",
    showQueue: false,
    durations: [30, 60],
    rules: [
      "A whole sentence is the target, spaces included.",
      "The core charges once per completed word.",
      "Punctuation counts. So does every space.",
      "Backspace to repair a mistake and carry on.",
    ],
  },
  {
    id: "essay",
    name: "ESSAY",
    tagline: "No clock. One long passage.",
    spec: "UNTIMED · ~100 WORDS",
    kind: "essay",
    rules: [
      "No countdown — the run ends when the passage does.",
      "The clock counts up so you can measure sustained pace.",
      "Accuracy is the score here; speed is the side effect.",
      "The passage scrolls to follow your caret.",
    ],
  },
  {
    id: "memory",
    name: "MEMORY",
    tagline: "Read it, lose it, type it back.",
    spec: "HEALTH · NO RUN CLOCK",
    kind: "memory",
    rules: [
      "A phrase appears for a few seconds, then vanishes.",
      "Type it back exactly — spelling and punctuation both count.",
      "Every wrong character costs health; there is no run clock.",
      "30s to recall each phrase. Miss it and health takes a real hit.",
      "A flawless recall pays a bonus and gives health back.",
    ],
  },
  {
    id: "script",
    name: "SCRIPT",
    tagline: "Endless scroll. Do not fall behind.",
    spec: "ENDLESS · RAMPING",
    kind: "script",
    rules: [
      "Lines crawl upward. Clear them before they burn off.",
      "The scroll starts slow and ramps up for three minutes.",
      "Mistakes are survivable — falling behind is not.",
      "Clearing lines fast pushes the whole feed back down.",
    ],
  },
];

export const getMode = (id) => MODES.find((m) => m.id === id);
