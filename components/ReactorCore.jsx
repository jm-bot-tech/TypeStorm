const R = 84;
const C = 2 * Math.PI * R;

/**
 * The signature element: a ring that charges with the streak, spinning faster
 * and burning hotter as the combo climbs.
 */
export default function ReactorCore({
  streak,
  heat,
  multiplier,
  tierProgress,
  spinSpeed,
  reducedMotion,
}) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 230, height: 230 }}>
      <svg width="230" height="230" viewBox="0 0 230 230" className="absolute inset-0">
        {/* outer rotating dashed ring */}
        <g
          style={{
            transformOrigin: "115px 115px",
            animation: reducedMotion ? "none" : `spin ${spinSpeed}s linear infinite`,
          }}
        >
          <circle
            cx="115" cy="115" r="104" fill="none"
            stroke={heat.color} strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="6 14"
          />
        </g>
        {/* counter-rotating tick ring */}
        <g
          style={{
            transformOrigin: "115px 115px",
            animation: reducedMotion ? "none" : `spinRev ${spinSpeed * 1.7}s linear infinite`,
          }}
        >
          <circle
            cx="115" cy="115" r="96" fill="none"
            stroke={heat.color} strokeOpacity="0.18" strokeWidth="4" strokeDasharray="2 30"
          />
        </g>
        {/* base track */}
        <circle cx="115" cy="115" r={R} fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="3" />
        {/* tier progress arc */}
        <circle
          cx="115" cy="115" r={R} fill="none"
          stroke={heat.color} strokeWidth="3" strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - Math.max(tierProgress, 0.02))}
          transform="rotate(-90 115 115)"
          style={{
            filter: `drop-shadow(0 0 6px ${heat.glow})`,
            transition: "stroke-dashoffset 0.25s ease, stroke 0.4s ease",
          }}
        />
        {/* inner core glow */}
        <circle
          cx="115" cy="115" r="62" fill={heat.bg}
          style={{
            transition: "fill 0.5s ease",
            animation: streak >= 10 && !reducedMotion ? "corePulse 1.4s ease-in-out infinite" : "none",
          }}
        />
      </svg>

      <div
        key={streak}
        className="relative z-10 flex flex-col items-center"
        style={{ animation: !reducedMotion && streak > 0 ? "comboPop 0.25s ease-out" : "none" }}
      >
        {streak > 0 ? (
          <>
            <span
              className="font-display text-5xl font-black tabular-nums sm:text-6xl"
              style={{
                color: heat.color,
                textShadow: `0 0 26px ${heat.glow}, 0 0 60px ${heat.glow}`,
              }}
            >
              {streak}
            </span>
            <span
              className="font-terminal mt-1 text-[10px] tracking-[0.35em]"
              style={{ color: heat.color }}
            >
              {heat.name}
            </span>
            <span className="font-terminal mt-0.5 text-[9px] tracking-[0.25em] text-slate-500">
              ×{multiplier} SCORE
            </span>
          </>
        ) : (
          <>
            <span
              className="font-display text-4xl font-black"
              style={{ color: "rgba(100,116,139,0.5)" }}
            >
              0
            </span>
            <span className="font-terminal mt-1 text-[9px] tracking-[0.3em] text-slate-600">
              CORE IDLE
            </span>
          </>
        )}
      </div>
    </div>
  );
}
