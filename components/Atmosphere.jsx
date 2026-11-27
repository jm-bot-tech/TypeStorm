const HUD_CORNERS = [
  ["top-4 left-4", "border-t-2 border-l-2"],
  ["top-4 right-4", "border-t-2 border-r-2"],
  ["bottom-4 left-4", "border-b-2 border-l-2"],
  ["bottom-4 right-4", "border-b-2 border-r-2"],
];

/** Every non-interactive background layer: grid, glow, scanlines, vignette, brackets. */
export default function Atmosphere({ heat, streak, breakFlash, reducedMotion }) {
  return (
    <>
      {/* perspective grid floor */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[45vh]"
        style={{
          backgroundImage: `linear-gradient(${heat.color}22 1px, transparent 1px), linear-gradient(90deg, ${heat.color}22 1px, transparent 1px)`,
          backgroundSize: "44px 44px",
          transform: "perspective(500px) rotateX(62deg)",
          transformOrigin: "top",
          maskImage: "linear-gradient(to bottom, transparent, black 30%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 30%)",
          animation: reducedMotion ? "none" : "gridScroll 2.4s linear infinite",
          transition: "background-image 0.6s ease",
        }}
      />
      {/* heat glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 70% 55% at 50% 42%, ${heat.bg}, transparent 70%)`,
          opacity: streak > 0 ? 1 : 0.5,
        }}
      />
      {/* scanlines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{ background: "repeating-linear-gradient(0deg, transparent 0 2px, #94A3B8 2px 3px)" }}
      />
      {/* vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55))" }}
      />
      {/* HUD corner brackets */}
      {HUD_CORNERS.map(([pos, border], i) => (
        <span
          key={i}
          className={`absolute h-8 w-8 ${pos} ${border} pointer-events-none transition-colors duration-500`}
          style={{ borderColor: `${heat.color}55` }}
        />
      ))}
      {/* streak-break flash */}
      {breakFlash && (
        <div
          className="pointer-events-none absolute inset-0 z-40"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(244,63,94,0.25), rgba(80,7,36,0.5))",
            animation: "flashFade 0.45s ease-out forwards",
          }}
        />
      )}
    </>
  );
}
