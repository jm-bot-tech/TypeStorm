"use client";

import { MILESTONE_TEXT, getHeat } from "./heat";
import { useHudFx, vibrate } from "./useHudFx";
import { useReducedMotion } from "./useReducedMotion";
import { useSound } from "./useSound";
import { useTypingRun } from "./useTypingRun";

/**
 * Everything a run needs, with the standard TypeStorm reactions already wired:
 * charge sounds and particles on a completed word, milestone banners at tier
 * boundaries, and a full glitch discharge when a streak breaks.
 *
 * Modes supply only `makeTarget` and what to do when a target is finished.
 */
export function useRunController({ makeTarget, onTargetComplete, onFirstKey, onWrongKey }) {
  const reducedMotion = useReducedMotion();
  const sound = useSound();
  const fx = useHudFx(reducedMotion);

  const run = useTypingRun({
    makeTarget,
    onFirstKey,
    onCorrectChar: (streak) => sound.soundChar(streak),

    onWordComplete: (newStreak) => {
      const heat = getHeat(newStreak);
      const milestone = MILESTONE_TEXT[newStreak];
      sound.soundWord(newStreak);
      vibrate(15);
      fx.burstParticles(heat.color, milestone ? 18 : 10, !!milestone);
      if (milestone) {
        fx.showBanner(milestone, "milestone");
        vibrate([20, 40, 20]);
        sound.soundMilestone();
      }
    },

    onTargetComplete: (newStreak) => {
      fx.bump();
      onTargetComplete?.(newStreak);
    },

    onError: (lostStreak) => {
      if (lostStreak >= 3) fx.showBanner(`STREAK LOST ×${lostStreak}`, "break");
      if (lostStreak > 0) {
        sound.soundBreak();
        vibrate([60, 30, 90]);
        fx.triggerBreakFx();
      }
      // Modes that punish mistakes beyond the streak (MEMORY takes health).
      onWrongKey?.(lostStreak);
    },
  });

  const heat = getHeat(run.streak);

  return { run, fx, sound, heat, reducedMotion };
}
