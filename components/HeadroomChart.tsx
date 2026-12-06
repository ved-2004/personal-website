import type { Research } from "@/lib/content";

// Dot plot: one row per model, pass@1 (filled) to pass@8 (ring). The gap is the headroom.
const W = 600;
const LEFT = 130;
const RIGHT = 48;
const ROW = 36;
const TOP = 10;
const MIN = 50;
const MAX = 90;

const x = (v: number) => LEFT + ((v - MIN) / (MAX - MIN)) * (W - LEFT - RIGHT);

export default function HeadroomChart({ figure }: { figure: NonNullable<Research["figure"]> }) {
  const { rows, caption } = figure;
  const axisY = TOP + rows.length * ROW;
  return (
    <figure className="chart">
      <div className="legend" aria-hidden="true">
        <span><i className="dot filled" /> pass@1</span>
        <span><i className="dot ring" /> pass@8</span>
      </div>
      <svg viewBox={`0 0 ${W} ${axisY + 24}`} role="img" aria-label="pass@1 and pass@8 for each model. The same values are in the table below.">
        {[50, 60, 70, 80, 90].map((tick) => (
          <g key={tick}>
            <line className="grid" x1={x(tick)} x2={x(tick)} y1={TOP} y2={axisY} />
            <text className="tick" x={x(tick)} y={axisY + 17} textAnchor="middle">{tick}%</text>
          </g>
        ))}
        {rows.map((r, i) => {
          const y = TOP + i * ROW + ROW / 2;
          return (
            <g key={r.label}>
              <title>{`${r.label}: pass@1 ${r.pass1}%, pass@8 ${r.pass8}%`}</title>
              <rect x="0" y={y - ROW / 2} width={W} height={ROW} fill="transparent" />
              <text className="label" x="0" y={y + 4}>{r.label}</text>
              <line className="gap" x1={x(r.pass1)} x2={x(r.pass8)} y1={y} y2={y} />
              <circle className="p1" cx={x(r.pass1)} cy={y} r="5.5" />
              <circle className="p8" cx={x(r.pass8)} cy={y} r="5" />
              <text className="value" x={x(r.pass1) - 10} y={y + 4} textAnchor="end">{r.pass1.toFixed(1)}</text>
              <text className="value" x={x(r.pass8) + 10} y={y + 4}>{r.pass8.toFixed(1)}</text>
            </g>
          );
        })}
      </svg>
      <figcaption>{caption}</figcaption>
      <details>
        <summary>Show as table</summary>
        <table>
          <thead><tr><th scope="col">Model</th><th scope="col">pass@1</th><th scope="col">pass@8</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}><th scope="row">{r.label}</th><td>{r.pass1.toFixed(1)}%</td><td>{r.pass8.toFixed(1)}%</td></tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
