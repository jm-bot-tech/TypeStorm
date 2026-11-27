"use client";

import { useEffect, useRef, useState } from "react";

import GameShell from "@/components/GameShell";
import MeterBar from "@/components/MeterBar";
import RecallDisplay from "@/components/RecallDisplay";
import RunHud from "@/components/RunHud";
import RunLayer from "@/components/RunLayer";
import Panel from "@/components/ui/Panel";
import { MEMORY_PHRASES, makeDeck } from "@/lib/content";
import { accuracyFrom, formatClock, wpmFrom } from "@/lib/stats";
import { useRoundClock, useStopwatch } from "@/lib/useClock";
import { useRunController } from "@/lib/useRunController";

/* Tuning. Health is the only resource: mistyped characters chip at it, a
   blown recall timer takes a large bite, and a flawless phrase gives some
   back — so a careful operator can run indefinitely and a sloppy one cannot. */
const MAX_HEALTH = 100;
const ERROR_DAMAGE = 4;
const TIMEOUT_DAMAGE = 30;
const FLAWLESS_HEAL = 10;
const RECALL_SEC = 30;

/** Longer phrases get a longer look, clamped to a sane window. */
const memoriseSecFor = (phrase) => Math.min(9, Math.max(3, Math.ceil(phrase.length / 9)));

const healthColor = (health) => {
  if (health > 60) return { color: "#A3E635", glow: "rgba(163,230,53,0.55)" };
  if (health > 30) return { color: "#FACC15", glow: "rgba(250,204,21,0.6)" };
  return { color: "#F43F5E", glow: "rgba(244,63,94,0.7)" };
};

const countWords = (text) => text.split(" ").filter(Boolean).length;

/**
 * MEMORY: a phrase is shown for a few seconds, then hidden and typed back
 * from memory. No clock on the run — a health bar is the only thing keeping
 * it alive. There is deliberately no pause: holding the run would hand out
 * free memorising and thinking time.
 */
export default function MemoryMode({ onFinish, onExit }) {
  const [deck] = useState(() => makeDeck(MEMORY_PHRASES));
  const [firstPhrase] = useState(() => deck.next());
  const inputRef = useRef(null);

  const [stage, setStage] = useState("memorise"); // memorise | recall
  const [health, setHealth] = useState(MAX_HEALTH);
  const [phrasesDone, setPhrasesDone] = useState(0);
  const [lastResult, setLastResult] = useState(null);
  const [dead, setDead] = useState(false);

  // Mirrors of state that event and timer callbacks need to read synchronously.
  const healthRef = useRef(MAX_HEALTH);
  const roundErrorsRef = useRef(0);
  const deadRef = useRef(false);
  const phrasesRef = useRef(0);
  // Lets the clock reach the newest expiry handler without the handler having
  // to exist before the clock is created.
  const expiryRef = useRef(null);

  const { run, fx, sound, heat, reducedMotion } = useRunController({
    makeTarget: () => firstPhrase,
    onWrongKey: () => {
      if (stage !== "recall") return;
      roundErrorsRef.current += 1;
      applyDamage(ERROR_DAMAGE);
    },
    onTargetComplete: () => completePhrase(),
  });

  const elapsed = useStopwatch(run.started && !dead);
  const [timeLeft, restartClock] = useRoundClock(memoriseSecFor(firstPhrase), () =>
    expiryRef.current?.(),
  );

  const wpm = wpmFrom(run.correctKeys, elapsed);
  const accuracy = accuracyFrom(run.correctKeys, run.keystrokes);

  const endRun = (title, note) => {
    deadRef.current = true;
    setDead(true);
    onFinish({
      bestStreak: run.bestStreak,
      title,
      stats: [
        { label: "PHRASES", value: phrasesRef.current, accent: true },
        { label: "SCORE", value: run.score.toLocaleString() },
        { label: "WPM", value: wpm },
        { label: "ACC", value: accuracy + "%" },
      ],
      note,
    });
  };

  /** Returns the health left after the hit, and ends the run at zero. */
  function applyDamage(amount) {
    if (deadRef.current) return 0;
    const next = Math.max(0, healthRef.current - amount);
    healthRef.current = next;
    setHealth(next);
    if (next <= 0) {
      const n = phrasesRef.current;
      endRun(
        "MEMORY FAILURE",
        `THE CORE LOST COHERENCE AFTER ${n} PHRASE${n === 1 ? "" : "S"} · ${formatClock(elapsed)} ELAPSED.`,
      );
    }
    return next;
  }

  function heal(amount) {
    const next = Math.min(MAX_HEALTH, healthRef.current + amount);
    healthRef.current = next;
    setHealth(next);
  }

  /** Move to the next phrase and put the clock back on the memorise stage. */
  function nextPhrase() {
    if (deadRef.current) return;
    const phrase = deck.next();
    run.setTarget(phrase);
    roundErrorsRef.current = 0;
    setStage("memorise");
    restartClock(memoriseSecFor(phrase));
  }

  function completePhrase() {
    const errors = roundErrorsRef.current;
    // Score rewards all three things at once: how fast it came back, how many
    // words survived, and how clean the recall was.
    const speedBonus = Math.round((timeLeft / RECALL_SEC) * 400);
    const flawless = errors === 0;
    run.addScore(speedBonus + (flawless ? 250 : 0));
    if (flawless) heal(FLAWLESS_HEAL);

    phrasesRef.current += 1;
    setPhrasesDone(phrasesRef.current);
    setLastResult({
      id: Date.now(),
      flawless,
      errors,
      bonus: speedBonus + (flawless ? 250 : 0),
    });
    fx.showBanner(flawless ? "PERFECT RECALL" : "RECALLED", "milestone");
    nextPhrase();
  }

  function onClockExpired() {
    if (deadRef.current) return;
    if (stage === "memorise") {
      setStage("recall");
      restartClock(RECALL_SEC);
      return;
    }
    // Ran out of recall time.
    setLastResult({ id: Date.now(), timedOut: true, errors: roundErrorsRef.current, bonus: 0 });
    fx.showBanner("RECALL FAILED", "break");
    fx.triggerBreakFx();
    sound.soundBreak();
    if (applyDamage(TIMEOUT_DAMAGE) > 0) nextPhrase();
  }

  // Declared last so the clock always fires the newest handler, with the
  // current stage and time remaining in scope.
  useEffect(() => {
    expiryRef.current = onClockExpired;
  });

  const handleKeyDown = (e) => {
    if (e.key === "Backspace" || e.key.length === 1) e.preventDefault();
    if (stage !== "recall") return; // the phrase is still on screen
    run.pressKey(e.key);
  };

  const hp = healthColor(health);
  const stageSec = stage === "memorise" ? memoriseSecFor(run.target) : RECALL_SEC;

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
      <div className="flex w-full max-w-3xl flex-col items-center gap-5 px-4">
        <RunHud
          wpm={wpm}
          accuracy={accuracy}
          score={run.score}
          heat={heat}
          muted={sound.muted}
          onToggleMute={() => sound.setMuted((m) => !m)}
          onExit={onExit}
          extra={{ label: "PHRASES", value: phrasesDone }}
        />

        <MeterBar
          label={`HP ${health}`}
          frac={health / MAX_HEALTH}
          color={hp.color}
          glow={hp.glow}
          danger={health <= 30}
        />

        <MeterBar
          label={stage === "memorise" ? "LOOK" : `T-${String(timeLeft).padStart(2, "0")}`}
          frac={timeLeft / stageSec}
          color={heat.color}
          glow={heat.glow}
          danger={stage === "recall" && timeLeft <= 5}
        />

        {stage === "memorise" ? (
          <div className="relative flex w-full justify-center">
            <Panel
              className="flex w-full max-w-3xl flex-col items-center justify-center px-6 py-8 sm:px-10"
              style={{ minHeight: 180, borderColor: `${heat.color}33` }}
            >
              <p className="font-terminal mb-4 text-[9px] tracking-[0.4em] text-cyan-500/50">
                MEMORISE · {timeLeft}S
              </p>
              <p
                className="font-word select-none text-center text-2xl leading-relaxed tracking-wide sm:text-3xl"
                style={{
                  color: heat.color,
                  textShadow: `0 0 22px ${heat.glow}`,
                  animation: reducedMotion ? "none" : "wordIn 0.25s ease-out",
                }}
              >
                {run.target}
              </p>
            </Panel>
          </div>
        ) : (
          <RecallDisplay
            target={run.target}
            typed={run.typed}
            heat={heat}
            particles={fx.particles}
            reducedMotion={reducedMotion}
            wordsTyped={countWords(run.typed)}
            wordsTotal={countWords(run.target)}
          />
        )}

        {lastResult && (
          <p
            key={lastResult.id}
            className="font-terminal text-[11px] tracking-[0.3em]"
            style={{
              color: lastResult.timedOut ? "#F43F5E" : lastResult.flawless ? heat.color : "#94A3B8",
            }}
          >
            {lastResult.timedOut
              ? `TIMED OUT · -${TIMEOUT_DAMAGE} HP`
              : lastResult.flawless
                ? `PERFECT · +${lastResult.bonus} PTS · +${FLAWLESS_HEAL} HP`
                : `${lastResult.errors} ERROR${lastResult.errors === 1 ? "" : "S"} · +${lastResult.bonus} PTS`}
          </p>
        )}

        <RunLayer
          banner={fx.banner}
          heat={heat}
          inputRef={inputRef}
          onKeyDown={handleKeyDown}
          reducedMotion={reducedMotion}
          hint="NO CLOCK ON THE RUN · HEALTH IS THE ONLY RESOURCE"
        />
      </div>
    </GameShell>
  );
}
