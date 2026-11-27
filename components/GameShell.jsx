import Atmosphere from "@/components/Atmosphere";

/**
 * The root surface every phase renders into: background layers, screen shake,
 * and the glitch wrapper around the active content.
 */
export default function GameShell({
  heat,
  streak = 0,
  shake = false,
  glitch = false,
  breakFlash = false,
  reducedMotion = false,
  onClick,
  children,
}) {
  return (
    <div
      className="font-terminal relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden"
      style={{ background: "#02040A", animation: shake ? "screenShake 0.4s linear" : "none" }}
      onClick={onClick}
    >
      <Atmosphere
        heat={heat}
        streak={streak}
        breakFlash={breakFlash}
        reducedMotion={reducedMotion}
      />
      <div
        className="relative z-10 flex w-full flex-col items-center"
        style={{ animation: glitch && !reducedMotion ? "glitchClip 0.5s steps(1) both" : "none" }}
      >
        {children}
      </div>
    </div>
  );
}
