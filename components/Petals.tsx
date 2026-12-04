// Decorative falling petals (pure CSS animation, deterministic so SSR matches).
export default function Petals() {
  const petals = Array.from({ length: 18 }, (_, i) => ({
    left: (i * 37) % 100,
    delay: (i * 1.7) % 14,
    duration: 12 + ((i * 5) % 9),
    size: 10 + ((i * 7) % 14),
    hue: i % 3 === 0 ? "#f08cb4" : i % 3 === 1 ? "#f6c453" : "#e8a0bf",
  }));

  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 1.4,
            background: p.hue,
            animationDelay: `-${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
