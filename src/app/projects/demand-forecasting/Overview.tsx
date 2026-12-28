import type { Model, Report } from "@/lib/forecast";
import { number, pct, period, short } from "./format";
import SalesChart from "./SalesChart";
import s from "./dashboard.module.css";

interface Props {
  report: Report;
  setModel: (model: Model) => void;
  investigate: () => void;
}

export default function Overview({ report, setModel, investigate }: Props) {
  const { days, ranking, biggest, filters, weekly } = report;
  const maxWape = Math.max(1, ...ranking.map(r => r.wape ?? 0));
  const maxBias = Math.max(1, ...weekly.map(r => Math.abs(r.bias ?? 0)));
  return (
    <div className={s.overview}>
      <SalesChart key={filters.week} days={days} />
      <div className={s.panel}>
        <h2>Model comparison</h2>
        <p>WAPE · Lower is better. Select a model to explore.</p>
        <div className={s.bars}>
          {ranking.map(r => (
            <button key={r.model} aria-pressed={r.model === filters.model} onClick={() => setModel(r.model)}>
              <span>{r.model}</span><b>{pct(r.wape)}</b>
              <span><i style={{ width: 100 * (r.wape ?? 0) / maxWape + "%" }} /></span>
            </button>
          ))}
        </div>
      </div>
      <div className={s.panel}>
        <h2>Weekly forecast bias</h2>
        <p>All five weeks for this model and stockout filter. Underforecast left of zero, overforecast right.</p>
        <div className={s.bias}>
          {weekly.map(({ week, bias }) => (
            <div key={week} data-active={filters.week === week}>
              <span>{period(week)}</span>
              <div>
                <i style={{ width: Math.abs(bias ?? 0) / maxBias * 50 + "%",
                  ...((bias ?? 0) < 0 ? { right: "50%", background: "var(--coral)" } : { left: "50%" }) }} />
              </div>
              <b>{pct(bias, true)}</b>
            </div>
          ))}
        </div>
      </div>
      <div className={s.insight}>
        <span className={s.kicker}>Planning insight</span>
        <h2>{short(biggest.day)} had the largest daily gap</h2>
        <p>The forecast was <strong>{number(Math.abs(biggest.error), 1)}</strong> {biggest.error < 0 ? "below" : "above"} recorded sales on the normalized scale ({pct(biggest.bias, true)} bias).</p>
        <p>Check availability and promotion timing before {biggest.error < 0 ? "increasing" : "reducing"} supply.</p>
        <button className={s.link} onClick={investigate}>Inspect planning exceptions →</button>
      </div>
    </div>
  );
}
