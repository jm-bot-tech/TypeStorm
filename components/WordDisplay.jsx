import CharStream from "@/components/CharStream";
import ParticleBurst from "@/components/ParticleBurst";
import Panel from "@/components/ui/Panel";

const CORNERS = [
  ["top-2 left-2", "border-t border-l"],
  ["top-2 right-2", "border-t border-r"],
  ["bottom-2 left-2", "border-b border-l"],
  ["bottom-2 right-2", "border-b border-r"],
];

/** The big centred single-word target used by WORDS mode. */
export default function WordDisplay({
  word,
  typed,
  heat,
  hasError,
  showCaret,
  pulse,
  particles,
  reducedMotion,
}) {
  return (
    <div className="relative flex w-full justify-center">
      <Panel
        className="w-full max-w-2xl px-8 py-8 sm:px-14 sm:py-10"
        style={{ borderColor: hasError ? "rgba(244,63,94,0.4)" : `${heat.color}33` }}
      >
        {CORNERS.map(([pos, border], i) => (
          <span
            key={i}
            className={`absolute h-3 w-3 ${pos} ${border}`}
            style={{ borderColor: heat.color, opacity: 0.6 }}
          />
        ))}

        <CharStream
          key={pulse}
          target={word}
          typed={typed}
          heat={heat}
          showCaret={showCaret}
          reducedMotion={reducedMotion}
          className="font-word flex select-none justify-center text-4xl tracking-wider sm:text-6xl"
          style={{ animation: reducedMotion ? "none" : "wordIn 0.18s ease-out" }}
        />
      </Panel>

      <ParticleBurst particles={particles} />
    </div>
  );
}
