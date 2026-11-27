import HudStat from "@/components/ui/HudStat";
import Panel from "@/components/ui/Panel";

function HudButton({ children, onClick, accent = false }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`font-terminal self-center px-2 text-xs transition-colors ${
        accent ? "text-cyan-400/80 hover:text-cyan-200" : "text-slate-500 hover:text-cyan-300"
      }`}
    >
      {children}
    </button>
  );
}

/** Top bar shared by every mode. `extra` adds one mode-specific stat. */
export default function RunHud({
  wpm,
  accuracy,
  score,
  heat,
  muted,
  onToggleMute,
  onPause,
  onExit,
  extra,
}) {
  return (
    <div className="flex w-full items-stretch justify-between gap-3">
      <Panel className="flex divide-x divide-cyan-900/40">
        <HudStat label="WPM" value={wpm} />
        <HudStat label="ACC" value={accuracy + "%"} />
        {extra && <HudStat label={extra.label} value={extra.value} accent={extra.accent} />}
      </Panel>

      <Panel className="flex items-center">
        <HudStat label="SCORE" value={score.toLocaleString()} accent={heat.color} />
        <span className="ml-1 flex items-center pr-2">
          <HudButton onClick={onToggleMute}>{muted ? "[SND OFF]" : "[SND ON]"}</HudButton>
          {/* MEMORY has no pause — holding the run would hand out free
              memorising and thinking time. */}
          {onPause && (
            <HudButton onClick={onPause} accent>
              [PAUSE]
            </HudButton>
          )}
          <HudButton onClick={onExit}>[EXIT]</HudButton>
        </span>
      </Panel>
    </div>
  );
}
