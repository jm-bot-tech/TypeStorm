import { useMemo } from "react";

import { firstErrorIndex, splitTokens } from "@/lib/text";

const PENDING = "rgba(148,163,184,0.3)";
const ERROR = "#F43F5E";

/**
 * Renders `target` character by character, coloured against what has been
 * `typed` so far, with the caret sitting under the next expected character.
 */
export default function CharStream({
  target,
  typed,
  heat,
  showCaret = true,
  caretRef,
  glow = true,
  dim = false,
  reducedMotion = false,
  className = "",
  style = {},
}) {
  const tokens = useMemo(() => splitTokens(target), [target]);

  // First index where the buffer diverges from the target (-1 when clean).
  const firstError = useMemo(() => firstErrorIndex(typed, target), [typed, target]);

  return (
    <div className={className} style={style}>
      {tokens.map((tok) => (
        <span key={tok.start} className="inline-block whitespace-pre">
          {tok.text.split("").map((ch, k) => {
            const i = tok.start + k;
            const isTyped = i < typed.length;
            const isWrong = isTyped && firstError !== -1 && i >= firstError;

            const css = { color: PENDING };
            if (isWrong) {
              css.color = ERROR;
              if (glow) css.textShadow = "0 0 14px rgba(244,63,94,0.7)";
              if (!reducedMotion) css.animation = "errJitter 0.15s linear";
              // a mistyped space has no glyph, so tint the cell instead
              if (ch === " ") css.background = "rgba(244,63,94,0.35)";
            } else if (isTyped) {
              css.color = heat.color;
              if (glow) css.textShadow = `0 0 16px ${heat.glow}`;
              if (dim) css.opacity = 0.55;
            }

            const isCaret = i === typed.length;
            return (
              <span key={i} className="relative px-0.5" style={css}>
                {ch}
                {isCaret && showCaret && (
                  <span
                    ref={caretRef}
                    className="absolute -bottom-1 left-0 right-0 h-0.5"
                    style={{
                      background: heat.color,
                      boxShadow: `0 0 10px ${heat.glow}`,
                      animation: "caretBlink 1s steps(2) infinite",
                    }}
                  />
                )}
              </span>
            );
          })}
        </span>
      ))}
    </div>
  );
}
