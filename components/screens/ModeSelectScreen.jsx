import Panel from "@/components/ui/Panel";
import { CLIP, HEAT_TIERS } from "@/lib/heat";
import { MODES } from "@/lib/modes";

function ModeCard({ mode, onSelect, wide }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onSelect(mode.id);
      }}
      className={`group relative p-5 text-left transition-all hover:scale-[1.03] ${
        wide ? "sm:col-span-2" : ""
      }`}
      style={{
        clipPath: CLIP,
        background: "linear-gradient(160deg, rgba(15,23,42,0.75), rgba(2,6,16,0.9))",
        border: "1px solid rgba(56,189,248,0.18)",
      }}
    >
      <span className="font-terminal text-[9px] tracking-[0.3em] text-cyan-500/50">
        {mode.spec}
      </span>
      <h3
        className="font-display mt-1 text-xl font-black tracking-wide transition-colors group-hover:text-cyan-300 sm:text-2xl"
        style={{ color: "#E2E8F0" }}
      >
        {mode.name}
      </h3>
      <p className="font-terminal mt-2 text-xs leading-relaxed text-slate-400">{mode.tagline}</p>
      <span className="font-terminal mt-3 block text-[10px] tracking-[0.25em] text-cyan-500/0 transition-colors group-hover:text-cyan-400/80">
        SELECT »
      </span>
    </button>
  );
}

export default function ModeSelectScreen({ onSelect, reducedMotion }) {
  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-8 px-6 text-center">
      <div>
        <p className="font-terminal mb-3 text-[10px] tracking-[0.5em] text-cyan-500/60">
          {"// KEYSTROKE COMBAT SYSTEM v3.0"}
        </p>
        <h1
          className="font-display text-5xl font-black tracking-tight sm:text-7xl"
          style={{
            color: "#F1F5F9",
            textShadow: "0 0 50px rgba(34,211,238,0.4)",
            animation: reducedMotion ? "none" : "titleFlicker 4s linear infinite",
          }}
        >
          TYPE<span style={{ color: "#22D3EE" }}>STORM</span>
        </h1>
        <p className="font-terminal mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-400">
          Four ways to charge the reactor core. Pick your load-out.
        </p>
      </div>

      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
        {MODES.map((mode, i) => (
          <ModeCard
            key={mode.id}
            mode={mode}
            onSelect={onSelect}
            // an odd count would otherwise leave the last card stranded
            wide={MODES.length % 2 === 1 && i === MODES.length - 1}
          />
        ))}
      </div>

      <Panel className="px-6 py-3">
        <div className="font-terminal flex flex-wrap justify-center gap-x-5 gap-y-1 text-[10px] tracking-[0.2em]">
          {HEAT_TIERS.map((t) => (
            <span key={t.name} style={{ color: t.color }}>
              {String(t.min).padStart(2, "0")}+ {t.name}
            </span>
          ))}
        </div>
      </Panel>
    </div>
  );
}
