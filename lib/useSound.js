"use client";

import { useCallback, useRef, useState } from "react";

/**
 * WebAudio blips synthesised on the fly — no audio assets to ship.
 * The AudioContext is created lazily so it is only built after a user gesture.
 */
export function useSound() {
  const [muted, setMuted] = useState(false);
  const ctxRef = useRef(null);

  const beep = useCallback(
    (freq, dur = 0.06, type = "sine", vol = 0.12) => {
      if (muted) return;
      if (!ctxRef.current) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        ctxRef.current = new AC();
      }
      const ctx = ctxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    },
    [muted],
  );

  const soundChar = useCallback(
    (streak) => beep(620 + Math.min(streak, 50) * 14, 0.045, "sine", 0.07),
    [beep],
  );

  const soundWord = useCallback(
    (streak) => {
      const base = 440 + Math.min(streak, 50) * 18;
      beep(base, 0.08, "triangle", 0.14);
      setTimeout(() => beep(base * 1.5, 0.1, "triangle", 0.12), 70);
    },
    [beep],
  );

  const soundBreak = useCallback(() => {
    beep(160, 0.25, "sawtooth", 0.16);
    setTimeout(() => beep(110, 0.3, "sawtooth", 0.14), 90);
  }, [beep]);

  const soundMilestone = useCallback(() => beep(880, 0.15, "square", 0.1), [beep]);

  return { muted, setMuted, soundChar, soundWord, soundBreak, soundMilestone };
}
