/** Standard "5 characters = 1 word" WPM, with a 1-second floor so the
 *  opening keystroke does not divide by ~zero. */
export const wpmFrom = (correctKeys, elapsedSec) =>
  elapsedSec <= 0 ? 0 : Math.round(correctKeys / 5 / (Math.max(elapsedSec, 1) / 60));

export const accuracyFrom = (correctKeys, keystrokes) =>
  keystrokes > 0 ? Math.round((correctKeys / keystrokes) * 100) : 100;

export const formatClock = (totalSec) => {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
};
