/**
 * Hero illustration: crop rows seen across a field, with a few monitoring
 * points and a strip of readings building into a record. Purely abstract —
 * it shows the idea, not the hardware.
 */
const rows = [446, 396, 352, 314, 281, 252, 227, 206, 188];
const nodes = [
  { row: 1, x: 118, delay: 1.25 },
  { row: 3, x: 402, delay: 1.4 },
  { row: 5, x: 214, delay: 1.55 },
  { row: 7, x: 468, delay: 1.7 },
];
const readings = [22, 26, 24, 30, 34, 31, 37, 42, 40, 46, 50, 48, 55, 60];

function rowPath(y: number) {
  return `M -10 ${y} C 140 ${y - 30}, 300 ${y + 26}, 570 ${y - 18}`;
}
// y on the curve at a given x (approximation good enough for placing dots)
function yAt(y: number, x: number) {
  const t = (x + 10) / 580;
  const p0 = y, p1 = y - 30, p2 = y + 26, p3 = y - 18;
  const mt = 1 - t;
  return mt * mt * mt * p0 + 3 * mt * mt * t * p1 + 3 * mt * t * t * p2 + t * t * t * p3;
}

export function FieldLines({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 70 560 410"
      className={className}
      role="img"
      aria-label="Illustration: rows across a field with a few monitoring points, and a strip of readings that grows over time."
    >
      {/* readings strip — the farm record growing */}
      <g transform="translate(300 78)">
        {readings.map((h, i) => (
          <rect
            key={i}
            className="field-node"
            style={{ ["--delay" as string]: `${1.8 + i * 0.05}s` }}
            x={i * 17}
            y={80 - h}
            width="9"
            height={h}
            rx="2"
            fill="#dbb563"
            opacity={0.35 + i * 0.045}
          />
        ))}
      </g>

      {/* field rows */}
      {rows.map((y, i) => (
        <path
          key={y}
          className="field-row"
          style={{ ["--len" as string]: "700", ["--delay" as string]: `${0.1 + i * 0.09}s` }}
          d={rowPath(y)}
          fill="none"
          stroke="#b9d8a6"
          strokeOpacity={0.85 - i * 0.07}
          strokeWidth={2.6 - i * 0.18}
          strokeLinecap="round"
        />
      ))}

      {/* monitoring points */}
      {nodes.map((n) => {
        const cy = yAt(rows[n.row], n.x);
        return (
          <g key={`${n.row}-${n.x}`} className="field-node" style={{ ["--delay" as string]: `${n.delay}s` }}>
            <circle cx={n.x} cy={cy} r="15" fill="none" stroke="#dbb563" strokeOpacity="0.45" strokeWidth="1.5" />
            <circle cx={n.x} cy={cy} r="6.5" fill="#dbb563" />
          </g>
        );
      })}
    </svg>
  );
}
