import ParticleBurst from "@/components/ParticleBurst";
import Panel from "@/components/ui/Panel";
import { firstErrorIndex, splitTokens } from "@/lib/text";

const ERROR = "#F43F5E";

/**
 * The recall half of MEMORY mode. The phrase itself is hidden — only what the
 * operator has typed is drawn, coloured against the remembered target so a
 * mistake is visible enough to back out of, without giving the answer away.
 */
export default function RecallDisplay({
  target,
  typed,
  heat,
  particles,
  reducedMotion,
  wordsTyped,
  wordsTotal,
}) {
  const firstError = firstErrorIndex(typed, target);
  const tokens = splitTokens(typed);

  return (
    <div className="relative flex w-full justify-center">
      <Panel
        className="flex w-full max-w-3xl flex-col items-center justify-center px-6 py-8 sm:px-10"
        style={{
          minHeight: 180,
          borderColor: firstError !== -1 ? "rgba(244,63,94,0.4)" : `${heat.color}33`,
        }}
      >
        <p className="font-terminal mb-4 text-[9px] tracking-[0.4em] text-cyan-500/50">
          RECALL · {wordsTyped}/{wordsTotal} WORDS
        </p>

        {typed.length === 0 ? (
          <p className="font-terminal text-sm tracking-[0.3em] text-slate-600">
            TYPE WHAT YOU REMEMBER
          </p>
        ) : (
          <div className="font-word select-none text-center text-2xl leading-relaxed tracking-wide sm:text-3xl">
            {tokens.map((tok) => (
              <span key={tok.start} className="inline-block whitespace-pre">
                {tok.text.split("").map((ch, k) => {
                  const i = tok.start + k;
                  const wrong = firstError !== -1 && i >= firstError;
                  return (
                    <span
                      key={i}
                      className="relative px-0.5"
                      style={{
                        color: wrong ? ERROR : heat.color,
                        textShadow: wrong
                          ? "0 0 14px rgba(244,63,94,0.7)"
                          : `0 0 16px ${heat.glow}`,
                        background: wrong && ch === " " ? "rgba(244,63,94,0.35)" : undefined,
                        animation: wrong && !reducedMotion ? "errJitter 0.15s linear" : undefined,
                      }}
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
            ))}
            <span
              className="ml-0.5 inline-block h-7 w-0.5 align-middle sm:h-9"
              style={{
                background: heat.color,
                boxShadow: `0 0 10px ${heat.glow}`,
                animation: "caretBlink 1s steps(2) infinite",
              }}
            />
          </div>
        )}
      </Panel>

      <ParticleBurst particles={particles} />
    </div>
  );
}
