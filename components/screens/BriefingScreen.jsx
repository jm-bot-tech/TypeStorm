import AngularButton from "@/components/ui/AngularButton";
import Panel from "@/components/ui/Panel";

export default function BriefingScreen({ mode, onStart, onBack }) {
  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-8 px-6 text-center">
      <div>
        <p className="font-terminal mb-2 text-[10px] tracking-[0.5em] text-cyan-500/60">
          {mode.spec}
        </p>
        <h2
          className="font-display text-4xl font-black tracking-tight sm:text-6xl"
          style={{ color: "#F1F5F9", textShadow: "0 0 40px rgba(34,211,238,0.35)" }}
        >
          {mode.name}
        </h2>
        <p className="font-terminal mt-3 text-sm text-slate-400">{mode.tagline}</p>
      </div>

      <Panel className="w-full px-6 py-5 text-left">
        <ul className="font-terminal space-y-2 text-xs leading-relaxed text-slate-400">
          {mode.rules.map((rule) => (
            <li key={rule} className="flex gap-3">
              <span className="text-cyan-500/70">›</span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </Panel>

      <div className="flex flex-wrap justify-center gap-4">
        {mode.durations ? (
          mode.durations.map((secs) => (
            <AngularButton key={secs} primary onClick={() => onStart(secs)}>
              INITIATE · {secs}S
            </AngularButton>
          ))
        ) : (
          <AngularButton primary onClick={() => onStart(null)}>
            INITIATE
          </AngularButton>
        )}
        <AngularButton onClick={onBack}>BACK</AngularButton>
      </div>
    </div>
  );
}
