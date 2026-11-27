"use client";

import { useState } from "react";

/** Screen shake, glitch, particle bursts and banners — the reactive layer. */
export function useHudFx(reducedMotion) {
  const [shake, setShake] = useState(false);
  const [glitch, setGlitch] = useState(false);
  const [breakFlash, setBreakFlash] = useState(false);
  const [particles, setParticles] = useState([]);
  const [banner, setBanner] = useState(null);
  const [pulse, setPulse] = useState(0);

  const triggerBreakFx = () => {
    if (reducedMotion) return;
    setShake(true);
    setGlitch(true);
    setBreakFlash(true);
    setTimeout(() => setShake(false), 400);
    setTimeout(() => setGlitch(false), 550);
    setTimeout(() => setBreakFlash(false), 450);
  };

  const burstParticles = (color, count = 10, big = false) => {
    if (reducedMotion) return;
    const now = Date.now();
    const fresh = Array.from({ length: count }, (_, i) => ({
      id: now + "-" + i,
      angle: (360 / count) * i + Math.random() * 30,
      dist: (big ? 130 : 80) + Math.random() * (big ? 90 : 50),
      size: (big ? 8 : 5) + Math.random() * 5,
      color,
      square: Math.random() > 0.5,
    }));
    setParticles((p) => [...p.slice(-30), ...fresh]);
    setTimeout(() => setParticles((p) => p.filter((x) => !fresh.includes(x))), 750);
  };

  const showBanner = (text, kind) => {
    setBanner({ text, kind, id: Date.now() });
    setTimeout(() => setBanner((b) => (b && b.kind === kind ? null : b)), 1100);
  };

  const bump = () => setPulse((p) => p + 1);

  return {
    shake,
    glitch,
    breakFlash,
    particles,
    banner,
    pulse,
    triggerBreakFx,
    burstParticles,
    showBanner,
    bump,
  };
}

export const vibrate = (pattern) => {
  if (typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate(pattern);
};
