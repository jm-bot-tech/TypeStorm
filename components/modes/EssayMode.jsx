"use client";

import { useRef, useState } from "react";

import GameShell from "@/components/GameShell";
import MeterBar from "@/components/MeterBar";
import PassageDisplay from "@/components/PassageDisplay";
import PauseOverlay from "@/components/PauseOverlay";
import RunHud from "@/components/RunHud";
import RunLayer from "@/components/RunLayer";
import { randomEssay } from "@/lib/content";
import { accuracyFrom, formatClock, wpmFrom } from "@/lib/stats";
import { useStopwatch } from "@/lib/useClock";
import { usePause } from "@/lib/usePause";
import { useRunController } from "@/lib/useRunController";

/**
 * ESSAY: no countdown. One long passage, a clock that counts up, and a run
 * that ends exactly when the last character lands.
 */
export default function EssayMode({ onFinish, onExit }) {
  const [essay] = useState(randomEssay);
  const inputRef = useRef(null);
  const [done, setDone] = useState(false);
  const { paused, toggle, resume } = usePause();

  const { run, fx, sound, heat, reducedMotion } = useRunController({
    makeTarget: () => essay.text,
    onTargetComplete: () => setDone(true),
  });

  const elapsed = useStopwatch(run.started && !done && !paused);

  const wpm = wpmFrom(run.correctKeys, elapsed);
  const accuracy = accuracyFrom(run.correctKeys, run.keystrokes);
  const progress = run.typed.length / essay.text.length;

  // Finishing is deliberate rather than automatic: the last keystroke marks the
  // passage done, and the operator chooses when to leave the completed text.
  const finish = () => {
    onFinish({
      bestStreak: run.bestStreak,
      title: essay.title,
      stats: [
        { label: "WPM", value: wpm, accent: true },
        { label: "ACC", value: accuracy + "%" },
        { label: "TIME", value: formatClock(elapsed) },
        { label: "SCORE", value: run.score.toLocaleString() },
      ],
      note: `${run.wordsDone} WORDS IN ${formatClock(elapsed)} · BEST STREAK ×${run.bestStreak}.`,
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      if (!done) toggle();
      return;
    }
    if (e.key === "Backspace" || e.key.length === 1) e.preventDefault();
    if (done) {
      if (e.key === "Enter" || e.key === " ") finish();
      return;
    }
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
      <div className="flex w-full max-w-4xl flex-col items-center gap-6 px-4">
        <RunHud
          wpm={wpm}
          accuracy={accuracy}
          score={run.score}
          heat={heat}
          muted={sound.muted}
          onToggleMute={() => sound.setMuted((m) => !m)}
          onPause={toggle}
          onExit={onExit}
          extra={{ label: "STREAK", value: "×" + run.streak, accent: heat.color }}
        />

        <div className="flex w-full items-center justify-between">
          <p className="font-terminal text-[10px] tracking-[0.4em] text-cyan-500/60">
            {essay.title}
          </p>
          <p className="font-terminal text-[10px] tracking-[0.3em] text-slate-500">
            {Math.round(progress * 100)}% COMPLETE
          </p>
        </div>

        <MeterBar
          label={formatClock(elapsed)}
          frac={progress}
          color={heat.color}
          glow={heat.glow}
        />

        <PassageDisplay
          text={essay.text}
          typed={run.typed}
          heat={heat}
          hasError={run.hasError}
          showCaret={!done}
          pulse={0}
          particles={fx.particles}
          reducedMotion={reducedMotion}
          follow
          maxHeight="46vh"
        />

        {done ? (
          <p
            className="font-display text-lg font-bold tracking-[0.3em]"
            style={{ color: heat.color, textShadow: `0 0 24px ${heat.glow}` }}
          >
            PASSAGE COMPLETE · PRESS ENTER
          </p>
        ) : (
          run.hasError && (
            <p className="font-terminal text-[11px] tracking-[0.3em] text-rose-400">
              ⌫ BACKSPACE TO RECOVER
            </p>
          )
        )}

        <RunLayer
          banner={fx.banner}
          heat={heat}
          inputRef={inputRef}
          onKeyDown={handleKeyDown}
          reducedMotion={reducedMotion}
          hint="NO CLOCK · THE RUN ENDS WITH THE PASSAGE · ESC TO PAUSE"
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
            { label: "PROGRESS", value: Math.round(progress * 100) + "%" },
            { label: "TIME", value: formatClock(elapsed) },
            { label: "WPM", value: wpm },
            { label: "ACC", value: accuracy + "%" },
          ]}
        />
      )}
    </GameShell>
  );
}
