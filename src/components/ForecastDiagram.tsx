import { rows } from "@/data/forecast-v1";
import { daily, defaults, select } from "@/lib/forecast";

export function ForecastDiagram() {
  const days = daily(select(rows, defaults));
  const points = (field: "actual" | "forecast") => days.map((day, i) =>
    `${10 + i * 14},${(210 - (day[field] - 40000) / 200).toFixed(2)}`
  ).join(" ");

  return (
    <figure className="forecast-diagram">
      <figcaption className="flex flex-wrap justify-between gap-2">
        <span className="text-[var(--mint)]">━━ Actual sales</span>
        <span className="text-[#ffca76]">┄┄ Gradient boosting</span>
      </figcaption>
      <svg viewBox="0 0 496 220" role="img" aria-label="Daily normalized sales and forecasts over five weeks. Sales peaked on June 30.">
        <defs>
          <linearGradient id="sales-fill" x2="0" y2="1">
            <stop stopColor="#78f5ce" stopOpacity=".24" />
            <stop offset="1" stopColor="#78f5ce" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke="#457086" strokeDasharray="3 5">
          {[10, 60, 110, 160, 210].map(y => <path key={y} d={`M10 ${y}h476`} />)}
          {[10, 108, 206, 304, 402, 486].map(x => <path key={x} d={`M${x} 10v200`} />)}
        </g>
        <polygon points={`10,210 ${points("actual")} 486,210`} fill="url(#sales-fill)" />
        <g strokeWidth="3" fill="none" strokeLinejoin="round" strokeLinecap="round">
          <polyline points={points("actual")} stroke="var(--mint)" />
          <polyline points={points("forecast")} stroke="#ffca76" strokeDasharray="7 7" />
        </g>
      </svg>
      <div className="flex justify-between gap-2">
        <span>May 29</span><span>Normalized sales</span><span>Jul 2</span>
      </div>
    </figure>
  );
}
