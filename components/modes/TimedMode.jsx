"use client";

import { useRef, useState } from "react";

import GameShell from "@/components/GameShell";
import MeterBar from "@/components/MeterBar";
import PassageDisplay from "@/components/PassageDisplay";
import PauseOverlay from "@/components/PauseOverlay";
import ReactorCore from "@/components/ReactorCore";
import RunHud from "@/components/RunHud";
import RunLayer from "@/components/RunLayer";
import WordDisplay from "@/components/WordDisplay";
import { makeDeck } from "@/lib/content";
import { getNextTier } from "@/lib/heat";
import { accuracyFrom, wpmFrom } from "@/lib/stats";
import { useCountdown } from "@/lib/useClock";
import { usePause } from "@/lib/usePause";
import { useRunController } from "@/lib/useRunController";

/** WORDS and SENTENCES: draw a target from the bank, race the clock. */
export default function TimedMode({ mode, duration, onFinish, onExit }) {
  const [deck] = useState(() => makeDeck(mode.bank));
  const inputRef = useRef(null);
  const { paused, toggle, resume } = usePause();

  const { run, fx, sound, heat, reducedMotion } = useRunController({
    makeTarget: deck.next,
    onTargetComplete: () => run.advance(),
  });

  // useCountdown always calls the newest version of this, so it does not need
  // a stable identity.
  const expire = () => {
    onFinish({
      bestStreak: run.bestStreak,
      stats: [
        { label: "SCORE", value: run.score.toLocaleString(), accent: true },
        { label: "BEST STREAK", value: "×" + run.bestStreak },
        { label: "WPM", value: wpmFrom(run.correctKeys, duration) },
        { label: "ACC", value: accuracyFrom(run.correctKeys, run.keystrokes) + "%" },
      ],
      note: `${run.wordsDone} WORDS PROCESSED IN ${duration}S.`,
    });
  };

  const timeLeft = useCountdown(duration, run.started && !paused, expire);

  const elapsed = run.started ? duration - timeLeft : 0;
  const wpm = wpmFrom(run.correctKeys, elapsed);
  const accuracy = accuracyFrom(run.correctKeys, run.keystrokes);
  const nextTier = getNextTier(run.streak);
  const tierProgress = nextTier
    ? (run.streak - heat.min) / (nextTier.min - heat.min)
    : 1;

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      toggle();
      return;
    }
    if (e.key === "Backspace" || e.key.length === 1) e.preventDefault();
    if (paused) return;
    run.pressKey(e.key);
  };

  return (
    <GameShell
      heat={heat}
      streak={run.streak}
      shake={fx.shake}
      glitch={fx.glitch}
      breakFlash={fx.breakFlash}
      reducedMotion={reducedMotion}
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex w-full max-w-3xl flex-col items-center gap-7 px-4">
        <RunHud
          wpm={wpm}
          accuracy={accuracy}
          score={run.score}
          heat={heat}
          muted={sound.muted}
          onToggleMute={() => sound.setMuted((m) => !m)}
          onPause={toggle}
          onExit={onExit}
        />

        <MeterBar
          label={`T-${String(timeLeft).padStart(2, "0")}`}
          frac={timeLeft / duration}
          color={heat.color}
          glow={heat.glow}
        />

        <ReactorCore
          streak={run.streak}
          heat={heat}
          multiplier={run.multiplier}
          tierProgress={tierProgress}
          spinSpeed={Math.max(9 - run.streak * 0.18, 1.4)}
          reducedMotion={reducedMotion}
        />

        {mode.display === "word" ? (
          <WordDisplay
            word={run.target}
            typed={run.typed}
            heat={heat}
            hasError={run.hasError}
            showCaret
            pulse={fx.pulse}
            particles={fx.particles}
            reducedMotion={reducedMotion}
          />
        ) : (
          <PassageDisplay
            text={run.target}
            typed={run.typed}
            heat={heat}
            hasError={run.hasError}
            showCaret
            pulse={fx.pulse}
            particles={fx.particles}
            reducedMotion={reducedMotion}
          />
        )}

        {mode.showQueue && (
          <div className="font-word flex items-center gap-4 text-sm">
            <span className="font-terminal text-[10px] tracking-[0.3em] text-cyan-600/70">
              NEXT »
            </span>
            {deck.peek(3).map((w, i) => (
              <span key={w + i} className="text-slate-500" style={{ opacity: 0.6 - i * 0.16 }}>
                {w}
              </span>
            ))}
          </div>
        )}

        {run.hasError && (
          <p className="font-terminal -mt-3 text-[11px] tracking-[0.3em] text-rose-400">
            ⌫ BACKSPACE TO RECOVER
          </p>
        )}

        <RunLayer
          banner={fx.banner}
          heat={heat}
          inputRef={inputRef}
          onKeyDown={handleKeyDown}
          reducedMotion={reducedMotion}
          hint="TAP ANYWHERE TO FOCUS · CLOCK STARTS ON FIRST KEY · ESC TO PAUSE"
        />
      </div>

      {paused && (
        <PauseOverlay
          heat={heat}
          onResume={() => {
            resume();
            setTimeout(() => inputRef.current?.focus(), 0);
          }}
          onExit={onExit}
          stats={[
            { label: "TIME LEFT", value: `${timeLeft}S` },
            { label: "SCORE", value: run.score.toLocaleString() },
            { label: "WPM", value: wpm },
            { label: "ACC", value: accuracy + "%" },
          ]}
        />
      )}
    </GameShell>
  );
}
