export const HEAT_TIERS = [
  { min: 0,  name: "STANDBY",     color: "#22D3EE", glow: "rgba(34,211,238,0.55)",  bg: "rgba(34,211,238,0.07)"  },
  { min: 5,  name: "CHARGED",     color: "#A3E635", glow: "rgba(163,230,53,0.55)",  bg: "rgba(163,230,53,0.08)"  },
  { min: 10, name: "OVERCLOCK",   color: "#FACC15", glow: "rgba(250,204,21,0.6)",   bg: "rgba(250,204,21,0.09)"  },
  { min: 20, name: "CRITICAL",    color: "#FB923C", glow: "rgba(251,146,60,0.65)",  bg: "rgba(251,146,60,0.11)"  },
  { min: 30, name: "MELTDOWN",    color: "#F43F5E", glow: "rgba(244,63,94,0.7)",    bg: "rgba(244,63,94,0.13)"   },
  { min: 45, name: "SINGULARITY", color: "#C084FC", glow: "rgba(192,132,252,0.8)",  bg: "rgba(192,132,252,0.15)" },
];

export const MILESTONE_TEXT = {
  5: "CHARGED",
  10: "OVERCLOCK",
  15: "SYSTEMS MAX",
  20: "CRITICAL MASS",
  30: "MELTDOWN",
  45: "SINGULARITY",
};

export const getHeat = (streak) => {
  let tier = HEAT_TIERS[0];
  for (const t of HEAT_TIERS) if (streak >= t.min) tier = t;
  return tier;
};

export const getNextTier = (streak) => HEAT_TIERS.find((t) => t.min > streak) || null;

/** Angular clipped panel corners, shared by every HUD surface. */
export const CLIP =
  "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)";
