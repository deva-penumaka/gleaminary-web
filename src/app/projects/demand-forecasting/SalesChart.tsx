import { useState } from "react";
import type { Day } from "@/lib/forecast";
import { number, short } from "./format";
import s from "./dashboard.module.css";

export default function SalesChart({ days }: { days: Day[] }) {
  const [index, setIndex] = useState(days.length - 1);
  const day = days[index];
  const values = days.flatMap(d => [d.actual, d.forecast]);
  const min = Math.min(...values);
  const span = Math.max(...values) - min;
  const interval = span > 12000 ? 1000 : 250;
  const step = Math.max(interval, Math.ceil(span / (4 * interval)) * interval);
  const floor = Math.max(0, Math.floor(min / step) * step);
  const x = (i: number) => 100 * i / (days.length - 1);
  const y = (value: number) => 100 - 20 * (value - floor) / step;
  const points = (key: "actual" | "forecast") => days.map((d, i) => `${x(i)},${y(d[key])}`).join(" ");
  const ticks = [0, 1, 2, 3, 4].map(i => Math.round(i * (days.length - 1) / 4));

  return (
    <div className={s.panel}>
      <div className={s.heading}>
        <h2>Actual vs. forecast</h2>
        <div className={s.legend}><span>Actual</span><span>Forecast</span></div>
      </div>
      <p>Daily normalized sales</p>
      <div className={s.plot}>
        {[0, 1, 2, 3, 4, 5].map(i => (
          <span className={s.tick} style={{ bottom: i * 20 + "%" }} key={i}>
            <span>{number(floor + step * i)}</span>
          </span>
        ))}
        {ticks.map((i, j) => (
          <span key={i} className={s.date} style={{ left: x(i) + "%", transform: `translateX(-${j * 25}%)` }}>
            {short(days[i].day)}
          </span>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="area" x2="0" y2="1">
              <stop stopColor="var(--mint)" stopOpacity=".18" />
              <stop offset="1" stopColor="var(--mint)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={`0,100 ${points("actual")} 100,100`} fill="url(#area)" />
          <g fill="none" strokeWidth="2.5" strokeLinejoin="round">
            <polyline points={points("actual")} stroke="var(--mint)" vectorEffect="non-scaling-stroke" />
            <polyline points={points("forecast")} stroke="var(--amber)" strokeDasharray="6 4" vectorEffect="non-scaling-stroke" />
          </g>
        </svg>
        <div className={s.cursor} style={{ left: x(index) + "%" }}>
          <i style={{ top: y(day.actual) + "%", background: "var(--mint)" }} />
          <i style={{ top: y(day.forecast) + "%", background: "var(--amber)" }} />
        </div>
        <input type="range" aria-label="Inspect daily normalized sales" min="0" max={days.length - 1}
          value={index} onChange={e => setIndex(e.target.valueAsNumber)}
          aria-valuetext={`${short(day.day)}, actual ${number(day.actual, 1)}, forecast ${number(day.forecast, 1)}`}
          onPointerMove={e => {
            if (e.pointerType !== "mouse" || e.buttons) return;
            const box = e.currentTarget.getBoundingClientRect();
            setIndex(Math.round((e.clientX - box.left) / box.width * (days.length - 1)));
          }} />
      </div>
      <div className={s.reading} aria-live="polite" aria-atomic="true">
        <button aria-label="Previous day" disabled={index === 0} onClick={() => setIndex(index - 1)}>‹</button>
        <strong>{short(day.day)}</strong>
        <button aria-label="Next day" disabled={index === days.length - 1} onClick={() => setIndex(index + 1)}>›</button>
        <span>Actual <b>{number(day.actual, 1)}</b></span>
        <span>Forecast <b>{number(day.forecast, 1)}</b></span>
      </div>
    </div>
  );
}
