import { CLIP } from "@/lib/heat";

export default function Panel({ children, className = "", style = {} }) {
  return (
    <div
      className={"relative " + className}
      style={{
        clipPath: CLIP,
        background: "linear-gradient(160deg, rgba(15,23,42,0.72), rgba(2,6,16,0.85))",
        border: "1px solid rgba(56,189,248,0.14)",
        backdropFilter: "blur(10px)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
