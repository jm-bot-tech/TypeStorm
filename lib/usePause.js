"use client";

import { useState } from "react";

/**
 * Shared pause state. Every clock in a mode takes `!paused` as part of its
 * `running` flag, so pausing freezes the countdown, the stopwatch and the
 * script feed together.
 */
export function usePause() {
  const [paused, setPaused] = useState(false);
  return {
    paused,
    toggle: () => setPaused((p) => !p),
    resume: () => setPaused(false),
  };
}
