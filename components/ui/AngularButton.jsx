import { CLIP } from "@/lib/heat";

export default function AngularButton({ children, onClick, primary = false }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className="font-display relative px-8 py-4 text-sm font-bold tracking-[0.2em] transition-all hover:scale-[1.04] active:scale-95 sm:text-base"
      style={{
        clipPath: CLIP,
        color: primary ? "#22D3EE" : "#64748B",
        background: primary ? "rgba(34,211,238,0.08)" : "rgba(30,41,59,0.4)",
        border: `1px solid ${primary ? "rgba(34,211,238,0.4)" : "rgba(100,116,139,0.25)"}`,
        boxShadow: primary
          ? "0 0 24px rgba(34,211,238,0.15), inset 0 0 20px rgba(34,211,238,0.05)"
          : "none",
      }}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}
