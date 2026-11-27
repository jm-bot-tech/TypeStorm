export default function HudStat({ label, value, accent }) {
  return (
    <div className="flex flex-col items-start px-4 py-2">
      <span className="font-terminal text-[9px] tracking-[0.3em] text-cyan-500/60">{label}</span>
      <span
        className="font-display text-lg font-bold tabular-nums sm:text-xl"
        style={{ color: accent || "#E2E8F0" }}
      >
        {value}
      </span>
    </div>
  );
}
