// Concentric rings like a Placido disc — the ophthalmic motif behind the
// hero and the download section. A slow ripple runs outwards (CSS .ring).
export default function PlacidoRings({
  className = "",
  rings = 11,
  color = "#9cc6ff",
}: {
  className?: string;
  rings?: number;
  color?: string;
}) {
  const items = Array.from({ length: rings }, (_, i) => i);
  return (
    <svg className={className} viewBox="0 0 800 800" fill="none" aria-hidden="true">
      {items.map((i) => (
        <circle
          key={i}
          className="ring"
          cx="400"
          cy="400"
          r={40 + i * 34}
          stroke={color}
          strokeOpacity="0.12"
          strokeWidth={i % 3 === 0 ? 1.4 : 0.8}
          style={{ ["--rd" as string]: `${(i * 0.32).toFixed(2)}s` }}
        />
      ))}
      {/* crosshair ticks */}
      {[0, 90, 180, 270].map((deg) => (
        <line
          key={deg}
          x1="400"
          y1="20"
          x2="400"
          y2="44"
          stroke={color}
          strokeOpacity="0.35"
          strokeWidth="1.2"
          transform={`rotate(${deg} 400 400)`}
        />
      ))}
    </svg>
  );
}
