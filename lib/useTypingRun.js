"use client";

import { useState } from "react";

/** Length of the word that ends at index `i` of `text`. */
const wordLengthEndingAt = (text, i) => {
  const from = i - 1;
  const start = from < 0 ? 0 : text.lastIndexOf(" ", from) + 1;
  const end = text[i] === " " ? i : i + 1;
  return end - start;
};

/**
 * The shared typing state machine. Every mode drives this: a `target` string
 * is typed character by character, streak and score advance on each completed
 * word, and the mode decides what happens when the target runs out.
 *
 * `makeTarget` is used for the lazy initial target and by `advance()`.
 */
export function useTypingRun({
  makeTarget,
  onCorrectChar,
  onWordComplete,
  onTargetComplete,
  onError,
  onFirstKey,
}) {
  const [target, setTargetState] = useState(makeTarget);
  const [typed, setTyped] = useState("");
  const [started, setStarted] = useState(false);

  const [keystrokes, setKeystrokes] = useState(0);
  const [correctKeys, setCorrectKeys] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [wordsDone, setWordsDone] = useState(0);
  const [targetsDone, setTargetsDone] = useState(0);

  const hasError = !target.startsWith(typed);

  /** Swapping the target always clears the buffer — otherwise the finished
   *  text would linger and read as one enormous error against the new target. */
  const setTarget = (next) => {
    setTargetState(next);
    setTyped("");
  };

  /** Draw the next target from the mode's source. */
  const advance = () => setTarget(makeTarget());

  /** Mode-specific bonuses on top of the per-word scoring. */
  const addScore = (points) => setScore((s) => s + points);

  const pressKey = (key) => {
    if (key === "Backspace") {
      setTyped((t) => t.slice(0, -1));
      return;
    }
    if (key.length !== 1) return;

    if (!started) {
      setStarted(true);
      onFirstKey?.();
    }
    setKeystrokes((k) => k + 1);

    const i = typed.length;
    const onTrack = target.startsWith(typed);

    if (!onTrack || key !== target[i]) {
      // Wrong key: it lands in the buffer so the mistake stays visible, but we
      // never let the buffer outgrow the target.
      if (typed.length < target.length) setTyped(typed + key);
      onError?.(streak);
      setStreak(0);
      return;
    }

    setCorrectKeys((c) => c + 1);
    onCorrectChar?.(streak);

    // A word ends at a space, or at the final character of the target.
    const finishesWord = target[i] === " " || i === target.length - 1;
    let newStreak = streak;

    if (finishesWord) {
      newStreak = streak + 1;
      const multiplier = 1 + Math.floor(newStreak / 5);
      const wordLen = wordLengthEndingAt(target, i);
      setStreak(newStreak);
      setBestStreak((b) => Math.max(b, newStreak));
      setScore((s) => s + (100 + wordLen * 10) * multiplier);
      setWordsDone((w) => w + 1);
      onWordComplete?.(newStreak);
    }

    setTyped(typed + key);

    if (i === target.length - 1) {
      setTargetsDone((t) => t + 1);
      // Modes that continue call `advance()` from here, which clears the
      // buffer again; modes that end (essay) keep the completed text on screen.
      onTargetComplete?.(newStreak);
    }
  };

  return {
    target,
    typed,
    hasError,
    started,
    keystrokes,
    correctKeys,
    streak,
    bestStreak,
    score,
    wordsDone,
    targetsDone,
    multiplier: 1 + Math.floor(streak / 5),
    pressKey,
    advance,
    addScore,
    setTarget,
    setTyped,
  };
}
