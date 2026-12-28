import { useState } from "react";
import { examples } from "@/data/forecast-v1";
import { models, percent, weeks, type Report } from "@/lib/forecast";
import { number, pct, short } from "./format";
import s from "./dashboard.module.css";

export default function Stockouts({ report }: { report: Report }) {
  const { segments, filters } = report;
  const total = segments.reduce((sum, r) => sum + r.rows_scored, 0);
  const share = percent(total - segments[0].rows_scored, total);
  const [index, setIndex] = useState(0);
  const example = examples[index];
  return (
    <div className={s.stack}>
      <div className={s.panel}>
        <h2><span className={s.accent}>{pct(share, false, 2)}</span> of store-product days had a recorded stockout</h2>
        <p>All durations in the selected period, counting each observation once for {filters.model}. Sales and forecasts are normalized.</p>
        <div className={s.distribution} aria-hidden="true">
          {segments.map(r => <i key={r.outage} style={{ width: (percent(r.rows_scored, total) ?? 0) + "%" }} />)}
        </div>
        <div className={s.scroll} tabIndex={0} role="region" aria-label="Stockout distribution and performance">
          <table>
            <thead><tr><th>Duration</th><th>Observations</th><th>Share</th><th>Actual</th><th>Forecast</th><th>WAPE</th><th>Bias</th></tr></thead>
            <tbody className={s.segments}>{segments.map(r => (
              <tr key={r.outage} data-active={filters.outage === r.outage}>
                <th scope="row">{r.outage}</th><td>{number(r.rows_scored)}</td>
                <td>{pct(percent(r.rows_scored, total), false, 2)}</td><td>{number(r.actual, 1)}</td>
                <td>{number(r.forecast, 1)}</td><td>{pct(r.wape)}</td><td>{pct(r.bias, true)}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <p>Stockout hours cover 06:00–22:00. These groups use actual outages recorded after prediction. Future outage duration is unknown when the forecast is made.</p>
      </div>
      <div className={s.panel}>
        <span className={s.kicker}>Two Tuesday sales declines</span>
        <h2>Would you reduce next week’s replenishment order?</h2>
        <p>These two examples were selected after evaluation. Dates and outages stay fixed. Change the model to compare its July 2 forecast.</p>
        <div className={s.choices}>
          {examples.map(({ pair, hours, history }, i) => (
            <button key={pair[0]} aria-pressed={index === i} onClick={() => setIndex(i)}>
              Store {pair[0]} · Product {pair[1]}
              <strong>{number(history[3], 1)} → {number(history[4], 1)}</strong>
              {hours[4] ? `${hours[4]} stockout hours on July 2` : "No recorded outage on July 2"}
            </button>
          ))}
        </div>
        <div className={s.case}>
          <div className={s.scroll} tabIndex={0} role="region" aria-label="Five Tuesday observations">
            <table>
              <thead><tr><th>Tuesday</th><th>Sales</th><th>Hours out</th></tr></thead>
              <tbody>{weeks.map((week, i) => (
                <tr key={week}>
                  <th scope="row">{short(new Date(Date.parse(week) + 6 * 86400000).toISOString())}</th>
                  <td>{number(example.history[i], 1)}
                    <i className={s.cellBar} style={{ width: example.history[i] / Math.max(...example.history) * 100 + "%" }} />
                  </td>
                  <td>{example.hours[i]}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
          <div aria-live="polite">
            <h3>July 2 forecast · {number(example.forecast[models.indexOf(filters.model)], 1)}</h3>
            <p>{index === 0
              ? "Check when the shelf was empty before cutting the order. Twelve hours out of stock could have limited sales. The data cannot tell us how much of the decline reflects unmet demand."
              : "The latest Tuesday had no recorded outage during the measured hours. Sales varied widely on earlier Tuesdays. Check whether a promotion ended or customer demand changed before reducing the order."}</p>
            <p>Compare promotion calendars, deliveries and shelf availability. Estimating lost sales would require a validated demand recovery model.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
