export default function ParticleBurst({ particles }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-visible">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute"
          style={{
            width: p.size,
            height: p.size,
            background: p.color,
            borderRadius: p.square ? "1px" : "9999px",
            boxShadow: `0 0 10px ${p.color}`,
            "--tx": `${Math.cos((p.angle * Math.PI) / 180) * p.dist}px`,
            "--ty": `${Math.sin((p.angle * Math.PI) / 180) * p.dist}px`,
            animation: "particleFly 0.7s cubic-bezier(0.1,0.8,0.3,1) forwards",
          }}
        />
      ))}
    </div>
  );
}
