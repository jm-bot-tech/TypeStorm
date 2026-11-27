"use client";

import { useEffect, useRef, useState } from "react";

import GameShell from "@/components/GameShell";
import MeterBar from "@/components/MeterBar";
import PauseOverlay from "@/components/PauseOverlay";
import ReactorCore from "@/components/ReactorCore";
import RunHud from "@/components/RunHud";
import RunLayer from "@/components/RunLayer";
import ScriptTrack, { LINE_H } from "@/components/ScriptTrack";
import { makeScriptReel } from "@/lib/content";
import { getHeat, getNextTier } from "@/lib/heat";
import {
  DANGER_LEAD,
  MAX_LEAD,
  initialOffset,
  leadOf,
  linesPerMinuteAt,
  stepOffset,
} from "@/lib/scriptFeed";
import { accuracyFrom, formatClock, wpmFrom } from "@/lib/stats";
import { useLatest, useStopwatch } from "@/lib/useClock";
import { usePause } from "@/lib/usePause";
import { useRunController } from "@/lib/useRunController";

/**
 * SCRIPT: an endless upward feed. Clear each line before it crosses the burn
 * line at the top. Mistakes cost the streak but not the run — falling behind
 * ends it.
 */
export default function ScriptMode({ onFinish, onExit }) {
  const [lines] = useState(() => makeScriptReel());
  const inputRef = useRef(null);
  const trackRef = useRef(null);
  const { paused, toggle, resume } = usePause();

  const offsetRef = useRef(initialOffset());
  const lineIndexRef = useRef(0);
  const leadBucketRef = useRef(MAX_LEAD);
  const feedSecRef = useRef(0);
  // Accumulated across pauses, so holding the run does not rewind the ramp.
  const feedTimeRef = useRef(0);
  // Published from the animation loop at ~1-2Hz: the meter and the rate
  // readout, both driven by the feed's own clock rather than wall time.
  const [feed, setFeed] = useState({ lead: MAX_LEAD, t: 0 });
  const [failed, setFailed] = useState(false);
  // The tier colour each cleared line was finished at, so the history above
  // the burn line reads as a record of how hot the core was running.
  const [clearedColors, setClearedColors] = useState({});

  const { run, fx, sound, heat, reducedMotion } = useRunController({
    makeTarget: () => lines[0],
    onTargetComplete: (newStreak) => {
      const cleared = run.targetsDone;
      setClearedColors((c) => ({ ...c, [cleared]: getHeat(newStreak).color }));
      run.setTarget(lines[(cleared + 1) % lines.length]);
    },
  });

  const lineIndex = run.targetsDone;
  const elapsed = useStopwatch(run.started && !failed && !paused);

  const wpm = wpmFrom(run.correctKeys, elapsed);
  const accuracy = accuracyFrom(run.correctKeys, run.keystrokes);

  const fail = () => {
    onFinish({
      bestStreak: run.bestStreak,
      title: "SIGNAL LOST",
      stats: [
        { label: "LINES", value: lineIndex, accent: true },
        { label: "SURVIVED", value: formatClock(elapsed) },
        { label: "WPM", value: wpm },
        { label: "ACC", value: accuracy + "%" },
      ],
      note: `THE FEED OVERRAN YOU AFTER ${lineIndex} LINES · SCORE ${run.score.toLocaleString()}.`,
    });
  };
  const failRef = useLatest(fail);

  useEffect(() => {
    lineIndexRef.current = lineIndex;
  }, [lineIndex]);

  // The scroll loop. It writes the transform straight to the DOM and only
  // pushes state when the lead meter would visibly move.
  useEffect(() => {
    if (!run.started || paused) return undefined;
    let raf = 0;
    let last = performance.now();

    const step = (now) => {
      // Clamping dt means a backgrounded tab resumes where it paused instead
      // of teleporting the feed forward.
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      feedTimeRef.current += dt;
      const t = feedTimeRef.current;
      const li = lineIndexRef.current;

      offsetRef.current = stepOffset({ offset: offsetRef.current, lineIndex: li, dt, t });

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(0, ${-offsetRef.current * LINE_H}px, 0)`;
      }

      const leadNow = leadOf(offsetRef.current, li);
      const bucket = Math.round(leadNow * 20) / 20;
      const sec = Math.floor(t);
      if (bucket !== leadBucketRef.current || sec !== feedSecRef.current) {
        leadBucketRef.current = bucket;
        feedSecRef.current = sec;
        setFeed({ lead: bucket, t: sec });
      }

      // Returning without scheduling another frame guarantees this fires once.
      if (leadNow <= 0) {
        setFailed(true);
        failRef.current();
        return;
      }
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run.started, paused, failRef]);

  const nextTier = getNextTier(run.streak);
  const tierProgress = nextTier ? (run.streak - heat.min) / (nextTier.min - heat.min) : 1;
  const danger = feed.lead < DANGER_LEAD;
  const linesPerMin = linesPerMinuteAt(feed.t);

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
      <div className="flex w-full max-w-3xl flex-col items-center gap-5 px-4">
        <RunHud
          wpm={wpm}
          accuracy={accuracy}
          score={run.score}
          heat={heat}
          muted={sound.muted}
          onToggleMute={() => sound.setMuted((m) => !m)}
          onPause={toggle}
          onExit={onExit}
          extra={{ label: "LINES", value: lineIndex }}
        />

        <MeterBar
          label={danger ? "!! LEAD" : "LEAD"}
          frac={feed.lead / MAX_LEAD}
          color={heat.color}
          glow={heat.glow}
          danger={danger}
        />

        <div className="flex w-full items-center justify-between">
          <span className="font-terminal text-[10px] tracking-[0.3em] text-slate-500">
            FEED {linesPerMin.toFixed(1)} L/MIN
          </span>
          <span className="font-terminal text-[10px] tracking-[0.3em] text-slate-500">
            {formatClock(elapsed)} ELAPSED
          </span>
        </div>

        <ScriptTrack
          lines={lines}
          lineIndex={lineIndex}
          typed={run.typed}
          heat={heat}
          trackRef={trackRef}
          danger={danger}
          reducedMotion={reducedMotion}
          clearedColors={clearedColors}
        />

        <div className="scale-75 sm:scale-90">
          <ReactorCore
            streak={run.streak}
            heat={heat}
            multiplier={run.multiplier}
            tierProgress={tierProgress}
            spinSpeed={Math.max(9 - run.streak * 0.18, 1.4)}
            reducedMotion={reducedMotion}
          />
        </div>

        {run.hasError && (
          <p className="font-terminal -mt-4 text-[11px] tracking-[0.3em] text-rose-400">
            ⌫ BACKSPACE TO RECOVER · THE FEED KEEPS MOVING
          </p>
        )}

        <RunLayer
          banner={fx.banner}
          heat={heat}
          inputRef={inputRef}
          onKeyDown={handleKeyDown}
          reducedMotion={reducedMotion}
          hint="THE FEED STARTS ON YOUR FIRST KEY · DO NOT FALL BEHIND · ESC TO PAUSE"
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
            { label: "LINES", value: lineIndex },
            { label: "LEAD", value: feed.lead.toFixed(1) },
            { label: "SURVIVED", value: formatClock(elapsed) },
            { label: "WPM", value: wpm },
          ]}
        />
      )}
    </GameShell>
  );
}
