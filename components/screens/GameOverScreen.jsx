import AngularButton from "@/components/ui/AngularButton";
import HudStat from "@/components/ui/HudStat";
import Panel from "@/components/ui/Panel";
import { getHeat } from "@/lib/heat";

const verdict = (bestStreak) => {
  if (bestStreak >= 20) return "REACTOR INTEGRITY: COMPROMISED. IMPRESSIVE.";
  if (bestStreak >= 10) return "STRONG CHARGE — PUSH FOR CRITICAL.";
  return "PRECISION OVER SPEED, OPERATOR. RE-ENGAGE.";
};

/** Generic results board: modes supply their own headline and stat set. */
export default function GameOverScreen({ summary, onRestart, onMenu }) {
  const peak = getHeat(summary.bestStreak);
  const headline = summary.title || peak.name;

  return (
    <div
      className="flex flex-col items-center gap-8 px-6 text-center"
      style={{ animation: "bannerIn 0.4s ease-out" }}
    >
      <div>
        <p className="font-terminal mb-2 text-[10px] tracking-[0.5em] text-slate-500">
          {"// RUN COMPLETE · PEAK STATE " + peak.name}
        </p>
        <h2
          className="font-display text-4xl font-black sm:text-6xl"
          style={{ color: peak.color, textShadow: `0 0 40px ${peak.glow}` }}
        >
          {headline}
        </h2>
      </div>

      <Panel className="px-4 py-4 sm:px-8">
        <div className="grid grid-cols-2 divide-x divide-cyan-900/30 sm:grid-cols-4">
          {summary.stats.map((s) => (
            <HudStat
              key={s.label}
              label={s.label}
              value={s.value}
              accent={s.accent ? peak.color : undefined}
            />
          ))}
        </div>
      </Panel>

      <p className="font-terminal max-w-md text-xs leading-relaxed text-slate-500">
        {summary.note} {verdict(summary.bestStreak)}
      </p>

      <div className="flex gap-4">
        <AngularButton primary onClick={onRestart}>
          RE-ENGAGE
        </AngularButton>
        <AngularButton onClick={onMenu}>MAIN MENU</AngularButton>
      </div>
    </div>
  );
}
