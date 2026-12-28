import { rows } from "@/data/forecast-v1";
import { compare, outages, weeks, type Report, type Model } from "@/lib/forecast";
import { pct, short } from "./format";
import WeeklyChart from "./WeeklyChart";
import s from "./dashboard.module.css";

export default function Performance({ report, setModel }: { report: Report; setModel: (model: Model) => void }) {
  const { ranking, filters } = report;
  const trends = weeks.map(week => compare(rows, { ...filters, week }));
  const segments = outages.map(outage => compare(rows, { ...filters, outage }));
  return (
    <div className={s.stack}>
      <div className={s.panel}>
        <h2>Forecast performance</h2>
        <p>Ranked by WAPE for the selected week and availability. Select a model to update the dashboard.</p>
        <div className={s.scroll} tabIndex={0} role="region" aria-label="Forecast performance rankings">
          <table className={s.ranking}>
            <thead><tr><th>Rank</th><th>Model</th><th>WAPE</th><th>Signed bias</th><th>Reduction vs. 4-week average</th></tr></thead>
            <tbody>{ranking.map((r, i) => (
              <tr key={r.model} data-active={r.model === filters.model}>
                <td>{i + 1}</td>
                <th scope="row"><button onClick={() => setModel(r.model)} aria-pressed={filters.model === r.model}>{r.model}</button></th>
                <td>{pct(r.wape)}</td><td>{pct(r.bias, true)}</td>
                <td className={(r.change ?? 0) < 0 ? s.negative : undefined}>{r.model === "4-week average" ? "Baseline" : pct(r.change, true, 2)}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <p>Read bias alongside WAPE. Overestimates at one store can cancel shortfalls at another, making the total look accurate. WAPE counts the size of each miss before combining them.</p>
      </div>
      <div className={s.panel}>
        <WeeklyChart key={filters.week} trends={trends} filters={filters} />
        <p>All models by Wednesday start date. Table bars start at zero and share one scale.</p>
        <Matrix columns={weeks.map(short)} data={trends} active={weeks.findIndex(w => w === filters.week)} report={report} />
      </div>
      <div className={s.panel}>
        <h2>WAPE by recorded stockout duration</h2>
        <p>All segments for the selected period. Store and product mix can differ between segments.</p>
        <Matrix columns={outages} data={segments} active={outages.findIndex(o => o === filters.outage)} report={report} />
      </div>
    </div>
  );
}

function Matrix({ columns, data, report, active }: {
  columns: readonly string[]; data: Report["ranking"][]; report: Report; active: number;
}) {
  const max = Math.max(1, ...data.flat().map(r => r.wape ?? 0));
  return (
    <div className={s.scroll} tabIndex={0} role="region" aria-label={`WAPE by ${data.length === 5 ? "week" : "outage"}`}>
      <table className={s.matrix}>
        <thead><tr><th>Model</th>{columns.map((c, i) => <th key={c} data-active={i === active}>{c}</th>)}</tr></thead>
        <tbody>{report.ranking.map(({ model }) => (
          <tr key={model} data-active={report.filters.model === model}>
            <th scope="row">{model}</th>
            {data.map((scores, i) => {
              const value = scores.find(r => r.model === model)!.wape;
              return <td key={columns[i]} data-active={i === active}>{pct(value)}
                <i className={s.cellBar} style={{ width: 100 * (value ?? 0) / max + "%" }} /></td>;
            })}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
