/* ------------------------------------------------------------------
   SCRIPT mode feed physics — kept pure and free of React so the
   difficulty curve can be simulated and tuned without a browser.

   Positions are measured in "lines". `offset` is how far the feed has
   scrolled; `lead` is how many lines of buffer the operator still has.

   Tuning (lines average 36 characters, longest is 45):
     opening  ~49 wpm to hold station
     ramped   ~67 wpm average, ~83 on the longest line
   Simulated survival: 40 wpm ~83s, 50 wpm ~146s, 60 wpm ~247s, 70+ endless.
   Raise the pressure by lowering END_PERIOD or RAMP_SEC; ease it by
   raising them or giving back a fourth line of MAX_LEAD.
   ------------------------------------------------------------------ */

export const START_PERIOD = 9; // seconds per line at the start
export const END_PERIOD = 6.5; // seconds per line once fully ramped
export const RAMP_SEC = 150; // time taken to reach END_PERIOD
export const MAX_LEAD = 3; // most lines of buffer you can bank
export const DANGER_LEAD = 1.25;

/** Seconds the feed currently takes to climb one line. */
export const periodAt = (t) =>
  START_PERIOD + (END_PERIOD - START_PERIOD) * Math.min(Math.max(t, 0) / RAMP_SEC, 1);

export const linesPerMinuteAt = (t) => 60 / periodAt(t);

/**
 * Advance the feed by `dt` seconds. Clearing lines quickly pushes the whole
 * feed back down, which is what caps the buffer at MAX_LEAD.
 */
export const stepOffset = ({ offset, lineIndex, dt, t }) => {
  const next = offset + dt / periodAt(t);
  const floor = lineIndex - MAX_LEAD;
  return next < floor ? floor : next;
};

export const leadOf = (offset, lineIndex) => lineIndex - offset;

/** Where the feed sits before the first keystroke: a full buffer. */
export const initialOffset = () => -MAX_LEAD;
