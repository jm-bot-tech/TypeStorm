/** The thin clipped progress rail used for the timer, essay progress and
 *  script lead. `frac` is 0..1. */
export default function MeterBar({ label, frac, color, glow, danger = false }) {
  const pct = Math.max(0, Math.min(1, frac)) * 100;
  return (
    <div className="flex w-full items-center gap-3">
      <span className="font-terminal min-w-[3.5rem] text-[10px] tabular-nums tracking-[0.3em] text-slate-500">
        {label}
      </span>
      <div
        className="h-1 flex-1 bg-slate-800/70"
        style={{ clipPath: "polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)" }}
      >
        <div
          className="h-full"
          style={{
            width: `${pct}%`,
            background: danger ? "#F43F5E" : color,
            boxShadow: `0 0 10px ${danger ? "rgba(244,63,94,0.8)" : glow}`,
            transition: "width 0.25s linear, background 0.3s ease",
          }}
        />
      </div>
    </div>
  );
}
