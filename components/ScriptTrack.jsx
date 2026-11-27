import CharStream from "@/components/CharStream";

export const LINE_H = 46;
export const VISIBLE_LINES = 6;

/**
 * The scrolling feed. The track's transform is written directly by the
 * animation loop in ScriptMode, so scrolling never costs a React render —
 * only line changes and the danger flag do.
 */
export default function ScriptTrack({
  lines,
  lineIndex,
  typed,
  heat,
  trackRef,
  danger,
  reducedMotion,
  clearedColors = {},
}) {
  const from = Math.max(0, lineIndex - 2);
  const to = lineIndex + VISIBLE_LINES + 2;
  const rows = [];
  for (let i = from; i < to; i++) rows.push({ i, text: lines[i % lines.length] });

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        height: VISIBLE_LINES * LINE_H,
        maskImage: "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
      }}
    >
      <div ref={trackRef} className="absolute inset-x-0 top-0 will-change-transform">
        {rows.map(({ i, text }) => {
          const isActive = i === lineIndex;
          const isDone = i < lineIndex;
          return (
            <div
              key={i}
              className="absolute inset-x-0 flex items-center justify-center px-6"
              style={{ top: i * LINE_H, height: LINE_H }}
            >
              {isActive ? (
                <CharStream
                  target={text}
                  typed={typed}
                  heat={heat}
                  glow={false}
                  reducedMotion={reducedMotion}
                  className="font-word text-lg tracking-wide sm:text-xl"
                />
              ) : isDone ? (
                // Cleared lines keep the tier colour they were finished at.
                <span
                  className="font-word text-lg tracking-wide sm:text-xl"
                  style={{
                    color: clearedColors[i] ?? heat.color,
                    opacity: 0.75,
                    textShadow: `0 0 12px ${clearedColors[i] ?? heat.color}55`,
                  }}
                >
                  {text}
                </span>
              ) : (
                <span
                  className="font-word text-lg tracking-wide sm:text-xl"
                  style={{ color: "rgba(148,163,184,0.35)" }}
                >
                  {text}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* burn line — the feed kills the run when the active row crosses it */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background: danger ? "#F43F5E" : `${heat.color}88`,
          boxShadow: danger ? "0 0 16px rgba(244,63,94,0.9)" : `0 0 12px ${heat.glow}`,
          transition: "background 0.3s ease",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0"
        style={{
          height: LINE_H * 1.5,
          background: danger
            ? "linear-gradient(to bottom, rgba(244,63,94,0.28), transparent)"
            : "linear-gradient(to bottom, rgba(244,63,94,0.07), transparent)",
          transition: "background 0.3s ease",
        }}
      />
      <span
        className="font-terminal pointer-events-none absolute left-3 top-1 text-[9px] tracking-[0.3em]"
        style={{ color: danger ? "#F43F5E" : "rgba(148,163,184,0.4)" }}
      >
        BURN LINE
      </span>
    </div>
  );
}
