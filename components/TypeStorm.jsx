"use client";

import { useCallback, useState } from "react";

import GameShell from "@/components/GameShell";
import EssayMode from "@/components/modes/EssayMode";
import MemoryMode from "@/components/modes/MemoryMode";
import ScriptMode from "@/components/modes/ScriptMode";
import TimedMode from "@/components/modes/TimedMode";
import BriefingScreen from "@/components/screens/BriefingScreen";
import GameOverScreen from "@/components/screens/GameOverScreen";
import ModeSelectScreen from "@/components/screens/ModeSelectScreen";
import { HEAT_TIERS, getHeat } from "@/lib/heat";
import { getMode } from "@/lib/modes";
import { useReducedMotion } from "@/lib/useReducedMotion";

/* ============================================================
   TYPESTORM // v3 — FOUR MODES, ONE REACTOR
   Signature: the REACTOR CORE. Your streak charges a spinning
   energy ring — it rotates faster and burns hotter as your
   combo climbs. One wrong key = full system glitch + discharge.

   This component is only the phase machine. Each mode owns its
   own run state and unmounts when the run ends, so nothing has
   to be reset by hand between attempts.
   ============================================================ */

const IDLE_HEAT = HEAT_TIERS[0];

export default function TypeStorm() {
  const [phase, setPhase] = useState("select"); // select | brief | run | over
  const [modeId, setModeId] = useState(null);
  const [duration, setDuration] = useState(60);
  const [runId, setRunId] = useState(0);
  const [summary, setSummary] = useState(null);

  const reducedMotion = useReducedMotion();
  const mode = getMode(modeId);

  const startRun = (secs) => {
    if (secs) setDuration(secs);
    setRunId((n) => n + 1);
    setPhase("run");
  };

  const finish = useCallback((result) => {
    setSummary(result);
    setPhase("over");
  }, []);

  // Abandoning a run drops straight back to the load-out screen; the mode
  // unmounts, so nothing is left ticking.
  const exit = useCallback(() => setPhase("select"), []);

  if (phase === "run" && mode) {
    // `key` forces a fresh mount per attempt — that is the reset.
    const runKey = `${mode.id}-${runId}`;
    if (mode.kind === "timed") {
      return (
        <TimedMode
          key={runKey}
          mode={mode}
          duration={duration}
          onFinish={finish}
          onExit={exit}
        />
      );
    }
    if (mode.kind === "essay") return <EssayMode key={runKey} onFinish={finish} onExit={exit} />;
    if (mode.kind === "memory") return <MemoryMode key={runKey} onFinish={finish} onExit={exit} />;
    return <ScriptMode key={runKey} onFinish={finish} onExit={exit} />;
  }

  const heat = phase === "over" && summary ? getHeat(summary.bestStreak) : IDLE_HEAT;

  return (
    <GameShell heat={heat} reducedMotion={reducedMotion}>
      {phase === "select" && (
        <ModeSelectScreen
          reducedMotion={reducedMotion}
          onSelect={(id) => {
            setModeId(id);
            setPhase("brief");
          }}
        />
      )}

      {phase === "brief" && mode && (
        <BriefingScreen mode={mode} onStart={startRun} onBack={() => setPhase("select")} />
      )}

      {phase === "over" && summary && (
        <GameOverScreen
          summary={summary}
          onRestart={() => startRun(null)}
          onMenu={() => setPhase("select")}
        />
      )}
    </GameShell>
  );
}
