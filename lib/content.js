import { shuffle } from "./words";

/* ------------------------------------------------------------------
   SENTENCES — one target per sentence, played against the clock.
   Kept to plain ASCII so every character is reachable on a standard
   keyboard: letters, spaces, commas, periods, apostrophes, hyphens.
   ------------------------------------------------------------------ */
export const SENTENCES = [
  "The reactor hums a little louder every second.",
  "Speed is useless if the signal arrives corrupted.",
  "Keep your hands still and let the words come to you.",
  "A steady rhythm beats a frantic burst every time.",
  "The grid stretches out past the edge of the horizon.",
  "Nothing on this console moves without your input.",
  "Small errors compound faster than you expect.",
  "Read the whole line before you touch a single key.",
  "The cooling fans spin up when the core runs hot.",
  "Precision is a habit, not a burst of inspiration.",
  "Every operator learns the same lesson eventually.",
  "Type the word in front of you and nothing else.",
  "Momentum is fragile, so protect it carefully.",
  "The storm outside has nothing on the one in here.",
  "A clean run feels effortless and looks impossible.",
  "Cold hands make for slow and clumsy keystrokes.",
  "Focus narrows until only the next letter exists.",
  "The machine does not care how tired you are.",
  "Silence in the control room means things are working.",
  "One missed character can unravel a perfect streak.",
  "Practice is just failure arranged in a useful order.",
  "The lights dim whenever the load climbs too high.",
  "Trust the muscle memory you spent hours building.",
  "Fast typing is mostly a matter of not stopping.",
  "The console glows blue until the pressure rises.",
  "Breathe out, settle in, and start the sequence.",
  "Recovery matters more than never making mistakes.",
  "A quiet mind moves across the keyboard unhindered.",
  "The best runs never feel fast while they happen.",
  "Watch the line ahead, not the one you just cleared.",
  "Systems fail loudly, but people fail in silence.",
  "Hold the pace even when the display starts flashing.",
  "There is always another line waiting behind this one.",
  "Accuracy first, then speed, then everything else.",
  "The core will not charge itself, so keep going.",
  "Long sentences reward patience more than panic.",
  "Let the error go and pick the rhythm back up.",
  "Nobody types well while thinking about typing well.",
];

/* ------------------------------------------------------------------
   SCRIPT LINES — short enough to sit on one row of the scroll track.
   ------------------------------------------------------------------ */
export const SCRIPT_LINES = [
  "the feed is running and it will not wait",
  "keep pace or the line burns off the top",
  "another row drops in from below",
  "your hands already know this part",
  "do not look up, just keep typing",
  "the scroll speed climbs a little more",
  "mistakes are fine if you recover fast",
  "there is no finish line in this mode",
  "the buffer is thinner than it looks",
  "letters arrive whether you want them or not",
  "hold the rhythm and the gap will hold",
  "one clean line buys you a little room",
  "the track never stops moving upward",
  "panic costs more time than a typo does",
  "read ahead but type what is in front",
  "steady beats fast over a long run",
  "the burn line is closer than before",
  "keep the cadence even and unhurried",
  "every cleared row pushes the feed back",
  "you are only ever one line behind",
  "the console does not offer second chances",
  "slow down to speed up, strange but true",
  "the next row is already on its way",
  "fingers first, thoughts a long way second",
  "count nothing, measure nothing, just type",
  "the gap closes while you hesitate",
  "a missed key is not a lost run",
  "the feed rewards patience more than speed",
  "watch the row, not the counter",
  "nothing here is faster than a person can type",
  "the scroll is relentless but it is fair",
  "you have more room than you think",
  "clear the line and take the next one",
  "the danger is in stopping, not in erring",
  "keep breathing and keep the hands loose",
  "this row will be gone in a moment",
  "the ramp is gentle until it is not",
  "hold on for one more line, then another",
  "the machine sets the pace, you set the tone",
  "quiet hands outlast frantic ones",
  "the feed only ends when you do",
  "stay ahead by exactly one clean line",
];

/* ------------------------------------------------------------------
   MEMORY PHRASES — shown briefly, then typed back from memory.
   Short enough to hold in your head, and deliberately full of commas,
   periods, apostrophes and hyphens, because punctuation is the part
   people forget first.
   ------------------------------------------------------------------ */
export const MEMORY_PHRASES = [
  "The core is cold, and the lights are off.",
  "Nine crates, two crews, one exit.",
  "Don't trust the gauge on the left.",
  "Signal lost at forty-two minutes.",
  "She said the door was already open.",
  "Blue wire, then red, then nothing.",
  "It rained for six days without stopping.",
  "The map is wrong, but only near the river.",
  "Count backwards from ninety-nine.",
  "No one logged the third attempt.",
  "Keep the fan running; it gets hot fast.",
  "Twelve steps down, then turn left.",
  "The old codes still work, apparently.",
  "He left a note, unsigned and folded twice.",
  "Half the panel is dark and no one knows why.",
  "Bring the smaller key, not the brass one.",
  "Everything worked until it didn't.",
  "Four minutes, thirty seconds, no more.",
  "The window faces north, which helps.",
  "Write it down before you forget again.",
  "Two of the three sensors are lying.",
  "It's quieter here after the shift change.",
  "The tape ran out halfway through.",
  "Ask for Marlow; she has the schematics.",
  "Seventeen degrees and falling steadily.",
  "That switch does nothing. Leave it alone.",
  "The second floor floods every winter.",
  "Nobody remembers who built the annex.",
  "Green means ready, amber means wait.",
  "One long press, then two short ones.",
  "The ledger stops in March, mid-sentence.",
  "Don't open it until the pressure drops.",
  "Her handwriting slants hard to the right.",
  "Six bulbs, five sockets, one problem.",
  "The road bends twice before the bridge.",
  "It was never meant to run this long.",
];

/* ------------------------------------------------------------------
   ESSAYS — untimed passages. Long enough to measure sustained pace
   rather than a burst.
   ------------------------------------------------------------------ */
export const ESSAYS = [
  {
    id: "signal",
    title: "SIGNAL DISCIPLINE",
    text:
      "Attention is the only resource you cannot borrow against. " +
      "Every operator eventually discovers that the hard part is not moving quickly, " +
      "but refusing to move at all until the target is clear. " +
      "A rushed hand produces work that has to be done again, " +
      "and work done twice is slower than work done once at half the speed. " +
      "The console rewards patience in a way that feels almost unfair at first. " +
      "Sit still, read the line, and let the keys fall where they belong. " +
      "The speed arrives later, quietly, without being chased.",
  },
  {
    id: "craft",
    title: "THE LONG APPRENTICESHIP",
    text:
      "Nobody becomes fluent at anything in a single afternoon. " +
      "Skill is built out of thousands of small corrections, " +
      "most of them too minor to notice while they are happening. " +
      "You repeat a motion badly, then slightly less badly, " +
      "and one day it happens without any thought at all. " +
      "That is the whole method, and there is no shortcut hiding behind it. " +
      "The people who look effortless simply made their mistakes earlier, " +
      "in private, and kept going long after the novelty wore off. " +
      "Boredom, it turns out, is a reasonable price for competence.",
  },
  {
    id: "charts",
    title: "UNCHARTED WATER",
    text:
      "Old maps used to mark the edge of the known world with warnings, " +
      "and the warnings were mostly honest. " +
      "Beyond a certain line the surveyors simply had no information, " +
      "so they drew what they imagined instead of what they had seen. " +
      "Every field has that border somewhere. " +
      "The useful move is not to pretend the edge does not exist, " +
      "but to walk up to it deliberately and take careful notes. " +
      "Most of what we now consider ordinary was once sketched in " +
      "by someone who admitted they were guessing, and then went to check.",
  },
  {
    id: "repair",
    title: "NOTES ON REPAIR",
    text:
      "A machine tells you what is wrong with it if you are willing to listen. " +
      "The noise changes before the failure arrives, " +
      "and the failure is usually the last event in a long quiet sequence. " +
      "Good maintenance is mostly attention paid early, " +
      "when nothing appears to be happening and there is no pressure to act. " +
      "The same is true of habits and of practice. " +
      "By the time a problem is loud enough to demand a response, " +
      "the cheap window for fixing it has already closed. " +
      "Listen while it is still boring, and the dramatic repairs never happen.",
  },
];

/* ------------------------------------------------------------------
   Deck: an endless, shuffled, non-repeating draw from a bank.
   `peek` reports what is queued behind the current draw.
   ------------------------------------------------------------------ */
export const makeDeck = (items) => {
  let queue = shuffle(items);
  const refill = () => {
    if (queue.length < 12) queue = queue.concat(shuffle(items));
  };
  return {
    next: () => {
      refill();
      return queue.shift();
    },
    // Pure read — `next` already keeps the queue topped up.
    peek: (n) => queue.slice(0, n),
  };
};

export const randomEssay = () => ESSAYS[Math.floor(Math.random() * ESSAYS.length)];

/** A fixed reel of script lines, indexed modulo its length so the feed can
 *  never run dry no matter how long the operator survives. */
export const makeScriptReel = (count = 400) => {
  const deck = makeDeck(SCRIPT_LINES);
  return Array.from({ length: count }, () => deck.next());
};
