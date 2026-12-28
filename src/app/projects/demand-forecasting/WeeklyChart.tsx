import { useState } from "react";
import { weeks, type Model, type Report } from "@/lib/forecast";
import { pct, period, short } from "./format";
import { ChartInspector, PointControls } from "./ChartInspector";
import s from "./dashboard.module.css";

const series = [
  { model: "Gradient boosting", color: "var(--mint)", pattern: "", shape: "circle" },
  { model: "4-week average", color: "var(--amber)", pattern: "9 4", shape: "square" },
  { model: "In-stock average", color: "var(--cyan)", pattern: "3 4", shape: "diamond" },
  { model: "Last week", color: "#9cbdea", pattern: "12 4 2 4", shape: "triangle" },
] as const;

type Props = { trends: Report["ranking"][]; filters: Report["filters"] };

export default function WeeklyChart({ trends, filters }: Props) {
  const [hidden, setHidden] = useState<Model[]>([]);
  const [index, setIndex] = useState(() => {
    const selected = weeks.findIndex(w => w === filters.week);
    return selected < 0 ? weeks.length - 1 : selected;
  });
  const lines = series.map(line => ({
    ...line,
    values: trends.map(scores => scores.find(score => score.model === line.model)!.wape),
  }));
  // Keep the percentage scale steady when individual lines are hidden.
  const values = lines.flatMap(line => line.values).filter(v => v !== null);
  const bottom = Math.floor(Math.min(...values) / 2) * 2;
  const step = Math.ceil((Math.max(...values) - bottom) / 5);
  const x = (i: number) => (i + .5) * 100 / weeks.length;
  const y = (value: number) => 100 - 20 * (value - bottom) / step;
  const visible = lines.filter(line => !hidden.includes(line.model));
  const description = visible.map(line => line.model + " " + pct(line.values[index])).join(", ");
  const controls = { count: weeks.length, index, select: setIndex };

  return (
    <>
      <div className={s.heading}>
        <h2>Weekly WAPE trends</h2>
        <PointControls {...controls} label="week" description={period(weeks[index])} />
      </div>
      <p>All five weeks stay visible for the selected stockout duration ({filters.outage}).
        Select a week on the chart to inspect WAPE. Toggle models below to compare lines.</p>
      <div role="group" aria-label="Visible forecasting models" className={s.series}>
        {lines.map(({ model, color, pattern, shape, values }) => {
          const shown = !hidden.includes(model);
          const last = shown && visible.length === 1;
          return (
            <button key={model} aria-pressed={shown} aria-disabled={last} onClick={() => {
              if (!last) setHidden(shown ? [...hidden, model] : hidden.filter(m => m !== model));
            }}>
              <span className={s.sample} style={{ color }}>
                <svg width="32" height="12" aria-hidden="true">
                  <path d="M0 6h32" stroke="currentColor" strokeWidth="2" strokeDasharray={pattern} />
                </svg>
                <i data-shape={shape} />
              </span>
              <span>{model}</span>
              <b style={{ color }}>{shown ? pct(values[index]) : "Hidden"}</b>
            </button>
          );
        })}
      </div>
      <div className={`${s.plot} ${s.trendPlot}`}>
        {[0, 1, 2, 3, 4, 5].map(i => (
          <span className={s.tick} style={{ bottom: i * 20 + "%" }} key={i}>
            <span>{bottom + step * i}%</span>
          </span>
        ))}
        {weeks.map((week, i) => (
          <span className={s.weekLabel} key={week} data-current={index === i} style={{ left: x(i) + "%" }}>
            {short(week)}
          </span>
        ))}
        <div className={s.cursor} style={{ left: x(index) + "%" }} />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {visible.map(({ model, color, pattern, values }) => (
            <path key={model} fill="none" stroke={color} strokeDasharray={pattern}
              strokeWidth={model === filters.model ? 3 : 2} strokeLinejoin="round" vectorEffect="non-scaling-stroke"
              d={values.map((v, i) => v === null ? "" :
                `${i === 0 || values[i - 1] === null ? "M" : "L"}${x(i)} ${y(v)}`).join(" ")} />
          ))}
        </svg>
        {visible.map(({ model, shape, color, values }) => values.map((v, i) => v !== null && (
          <i key={model + i} data-shape={shape} data-current={index === i}
            style={{ color, left: x(i) + "%", top: y(v) + "%" }} />
        )))}
        <ChartInspector {...controls} label="Inspect weekly WAPE"
          description={`${period(weeks[index])}, ${description}`} />
      </div>
    </>
  );
}
