import { useState } from "react";
import { exceptionSummary, priority, type Day, type Report } from "@/lib/forecast";
import { direction, number, pct, short } from "./format";
import ErrorChart from "./ErrorChart";
import s from "./dashboard.module.css";

const sorts = {
  "Date": (a: Day, b: Day) => a.day.localeCompare(b.day),
  "Largest absolute bias": (a: Day, b: Day) => Math.abs(b.bias ?? 0) - Math.abs(a.bias ?? 0),
  "Largest shortfall": (a: Day, b: Day) => a.error - b.error,
  "Largest excess": (a: Day, b: Day) => b.error - a.error,
};

export default function Exceptions({ report, investigate }: { report: Report; investigate: () => void }) {
  const { days, biggest, score, filters } = report;
  const [sort, setSort] = useState<keyof typeof sorts>("Date");
  const [day, setDay] = useState(biggest);
  const { high, shortfall } = exceptionSummary(days);

  return (
    <div className={s.stack}>
      <div className={s.panel}>
        <div className={s.heading}>
          <h2>Planning exceptions</h2>
          <button className={s.primary} onClick={() => {
            investigate();
            setDay(shortfall ?? biggest);
            setSort("Date");
          }}>Investigate June 19–25</button>
        </div>
        <p>The shortcut selects gradient boosting across all outage groups for that week.</p>
        <dl className={s.summary}>
          <div>
            <dt>High-priority days</dt>
            <dd><strong>{high} of {days.length}</strong>Absolute bias ≥ 10%</dd>
          </div>
          <div>
            <dt>Largest underforecast</dt>
            <dd>{shortfall ? (
              <><strong>{number(-shortfall.error, 1)}</strong>{short(shortfall.day)} · normalized sales units</>
            ) : <><strong>None</strong>No daily shortfall</>}</dd>
          </div>
          <div>
            <dt>Selected period bias</dt>
            <dd><strong>{pct(score.bias, true, 2)}</strong>{direction(score.bias)}</dd>
          </div>
        </dl>
        <ErrorChart days={days} day={day} select={setDay} />
        <div className={s.case}>
          <div id="exception-detail" tabIndex={-1} className={s.detail} aria-live="polite">
            <span className={s.kicker}>{filters.model} · {pct(score.bias, true)} period bias</span>
            <h3>{short(day.day)} · {direction(day.bias)} · {pct(day.bias, true)}</h3>
            <p>Across {number(day.rows_scored)} observations, the forecast was {number(day.forecast, 1)} against {number(day.actual, 1)} recorded sales. Signed error was {number(day.error, 1)} on the normalized scale.</p>
          </div>
          <div>
            <h3>Suggested investigations</h3>
            <ul>
              <li>Review promotion dates and unusual customer demand.</li>
              <li>Check inventory availability and replenishment timing.</li>
              <li>Compare orders with shipments for discrepancies.</li>
            </ul>
            <p>These checks can help test possible explanations. The scores alone cannot establish a cause.</p>
          </div>
        </div>
      </div>
      <div className={s.panel}>
        <div className={s.heading}>
          <h2>Daily breakdown</h2>
          <label>Sort days
            <select value={sort} onChange={e => setSort(e.target.value as keyof typeof sorts)}>
              {Object.keys(sorts).map(key => <option key={key}>{key}</option>)}
            </select>
          </label>
        </div>
        <p>Demonstration thresholds for absolute daily bias · High ≥ 10%, Review ≥ 5% to &lt; 10%, Routine &lt; 5%. Select a date to inspect normalized sales above.</p>
        <div className={s.scroll} tabIndex={0} role="region" aria-label="Daily planning exceptions">
          <table>
            <thead><tr><th>Date</th><th>Actual sales</th><th>Forecast sales</th><th>Signed error</th><th>Bias</th><th>Direction</th><th>Priority</th></tr></thead>
            <tbody>{[...days].sort(sorts[sort]).map(row => (
              <tr key={row.day} data-active={row.day === day.day}>
                <th scope="row">
                  <button aria-pressed={row.day === day.day} onClick={() => {
                    setDay(row);
                    document.getElementById("exception-detail")?.focus();
                  }}>{short(row.day)}</button>
                </th>
                <td>{number(row.actual, 1)}</td><td>{number(row.forecast, 1)}</td>
                <td>{row.error > 0 && "+"}{number(row.error, 1)}</td><td>{pct(row.bias, true)}</td>
                <td>{direction(row.bias)}</td><td className={priority(row) === "High" ? s.negative : undefined}>{priority(row)}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
