"use client";

import { useEffect, useRef, useState } from "react";

/** Keeps the newest callback reachable from a long-lived timer without making
 *  that timer depend on the callback's identity. */
function useLatest(fn) {
  const ref = useRef(fn);
  useEffect(() => {
    ref.current = fn;
  }, [fn]);
  return ref;
}

/**
 * Counts down from `duration` while `running`, and is pause-safe: the time
 * remaining is banked whenever the clock stops, so resuming continues from
 * where it left off instead of restarting the countdown.
 */
export function useCountdown(duration, running, onExpire) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const remainingRef = useRef(duration * 1000);
  const expire = useLatest(onExpire);

  useEffect(() => {
    if (!running) return undefined;

    const startedAt = Date.now();
    const remaining = remainingRef.current;
    const elapsed = () => Date.now() - startedAt;

    // 200ms keeps the displayed second honest without a per-frame cost;
    // setting the same value is a no-op in React, so most ticks are free.
    const iv = setInterval(
      () => setTimeLeft(Math.max(0, Math.ceil((remaining - elapsed()) / 1000))),
      200,
    );
    const id = setTimeout(() => {
      remainingRef.current = 0;
      setTimeLeft(0);
      expire.current();
    }, remaining);

    return () => {
      clearInterval(iv);
      clearTimeout(id);
      remainingRef.current = Math.max(0, remaining - elapsed());
    };
  }, [running, expire]);

  return timeLeft;
}

/**
 * A countdown that is restarted explicitly rather than paused — for modes
 * built out of discrete rounds. `restart(seconds)` is called from event and
 * timer callbacks, so each round gets a clean clock of its own length.
 */
export function useRoundClock(initialSeconds, onExpire) {
  const [left, setLeft] = useState(initialSeconds);
  const [round, setRound] = useState(0);
  const secondsRef = useRef(initialSeconds);
  const expire = useLatest(onExpire);

  useEffect(() => {
    const seconds = secondsRef.current;
    const startedAt = Date.now();
    const iv = setInterval(
      () => setLeft(Math.max(0, Math.ceil(seconds - (Date.now() - startedAt) / 1000))),
      150,
    );
    const id = setTimeout(() => {
      setLeft(0);
      expire.current();
    }, seconds * 1000);
    return () => {
      clearInterval(iv);
      clearTimeout(id);
    };
  }, [round, expire]);

  const restart = (seconds) => {
    secondsRef.current = seconds;
    setLeft(seconds);
    setRound((r) => r + 1);
  };

  return [left, restart];
}

/** Counts up in whole seconds while `running`. Pausing simply stops it. */
export function useStopwatch(running) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!running) return undefined;
    const iv = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(iv);
  }, [running]);

  return seconds;
}

export { useLatest };
