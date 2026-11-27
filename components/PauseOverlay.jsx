import AngularButton from "@/components/ui/AngularButton";
import Panel from "@/components/ui/Panel";

/** Full-screen hold. Every clock is stopped behind this. */
export default function PauseOverlay({ heat, onResume, onExit, stats = [] }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(2,4,10,0.82)", backdropFilter: "blur(6px)" }}
      onClick={(e) => e.stopPropagation()}
    >
      <Panel className="mx-6 px-8 py-8 text-center sm:px-14">
        <p className="font-terminal mb-2 text-[10px] tracking-[0.5em] text-cyan-500/60">
          {"// REACTOR HELD"}
        </p>
        <h2
          className="font-display text-3xl font-black tracking-tight sm:text-5xl"
          style={{ color: heat.color, textShadow: `0 0 40px ${heat.glow}` }}
        >
          SYSTEM PAUSED
        </h2>

        {stats.length > 0 && (
          <div className="font-terminal mt-5 flex flex-wrap justify-center gap-x-6 gap-y-1 text-[10px] tracking-[0.25em] text-slate-400">
            {stats.map((s) => (
              <span key={s.label}>
                {s.label} <span style={{ color: heat.color }}>{s.value}</span>
              </span>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <AngularButton primary onClick={onResume}>
            RESUME
          </AngularButton>
          <AngularButton onClick={onExit}>EXIT TO MENU</AngularButton>
        </div>

        <p className="font-terminal mt-6 text-[10px] tracking-[0.25em] text-slate-600">
          ESC TO RESUME
        </p>
      </Panel>
    </div>
  );
}
