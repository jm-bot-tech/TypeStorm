export const WORD_BANK = [
  "storm","blaze","quick","vivid","pulse","ember","frost","spark","drift","glide",
  "shadow","thunder","crystal","voltage","phantom","rocket","silver","matrix","cobalt","raptor",
  "echo","flux","nova","zero","apex","onyx","viper","surge","prism","quartz",
  "velocity","momentum","electric","hurricane","avalanche","radiance","ignition","overdrive","luminous","cascade",
  "type","fast","keys","word","rush","heat","cold","fire","wind","bolt",
  "neon","turbo","laser","ghost","magma","tempo","rhythm","strike","hazard","legend",
  "burn","dash","zoom","flow","peak","edge","grip","snap","jolt","rise",
  "kinetic","fragment","gravity","horizon","impulse","junction","kingdom","labyrinth","meridian","nebula",
  "orbit","pixel","quest","relay","sonic","titan","ultra","vortex","wired","xenon",
  "blitz","crank","dwell","evoke","forge","gleam","hover","ivory","jewel","knack",
];

export const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export const makeWordQueue = () => {
  let q = [];
  for (let i = 0; i < 6; i++) q = q.concat(shuffle(WORD_BANK));
  return q;
};
