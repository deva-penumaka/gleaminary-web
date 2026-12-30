"use client";

import { useState, type ReactNode } from "react";
import { rows } from "@/data/forecast-v1";
import { analyze, csv, defaults, models, outages, weeks, type Filters, type Report } from "@/lib/forecast";
import { compactCount, direction, number, pct, period } from "./format";
import Overview from "./Overview";
import Performance from "./Performance";
import Stockouts from "./Stockouts";
import Exceptions from "./Exceptions";
import s from "./dashboard.module.css";

const tabs = [
  ["Overview", "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"],
  ["Forecast performance", "M3 3v18h18M6 15l5-6 4 3 6-8"],
  ["Stockout intelligence", "M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7 5l9 5"],
  ["Planning exceptions", "M12 2L1 21h22ZM12 9v5m0 3v.5"],
  ["Engineering", "M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18"],
  ["Power BI", "M3 12h5v9H3zM10 7h5v14h-5zM17 2h5v19h-5z"],
];
const shortTabs = ["Overview", "Forecasts", "Stockouts", "Exceptions", "Engineering", "Power BI"];

function download({ filters, selected }: Report) {
  const blob = new Blob(["\uFEFF", csv(selected)], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "forecast-" + [filters.model, filters.week, filters.outage].join("-").toLowerCase().replaceAll(" ", "-") + ".csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function Metrics({ score }: Pick<Report, "score">) {
  const { wape, bias, rows_scored, change } = score;
  const metrics = [
    ["Forecast WAPE", pct(wape, false, 2), "Lower is better", "mint"],
    ["Signed forecast bias", pct(bias, true, 2), direction(bias), "amber"],
    ["Relative WAPE reduction", pct(change, true, 2), "vs. 4-week average", (change ?? 0) < 0 ? "coral" : "mint"],
    ["Evaluated observations", compactCount(rows_scored), "store-product days", "ink", number(rows_scored)],
  ];
  return (
    <dl className={s.metrics} aria-live="polite" aria-atomic="true">
      {metrics.map(([label, value, note, tone, exact]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            <strong key={value} style={{ color: `var(--${tone})` }} aria-hidden={exact ? true : undefined}>{value}</strong>
            {exact && <span className="max-[520px]:sr-only">{exact} </span>}
            {note}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function Dashboard({ engineering, powerBI }: { engineering: ReactNode; powerBI: ReactNode }) {
  const [filters, setFilters] = useState<Filters>(defaults);
  const [tab, setTab] = useState(0);
  const report = analyze(rows, filters);
  const setModel = (model: Filters["model"]) => setFilters({ ...filters, model });

  function activate(index: number) {
    setTab(index);
    const button = document.getElementById("tab-" + index);
    button?.focus({ preventScroll: true });
    button?.scrollIntoView({ inline: "nearest", block: "nearest", behavior: "instant" });
  }

  return (
    <>
      <div className={s.filters} role="group" aria-label="Dashboard filters">
        <label>Forecasting model
          <select value={filters.model} onChange={e => setModel(e.target.value as Filters["model"])}>
            {models.map(m => <option key={m}>{m}</option>)}
          </select>
        </label>
        <label>Evaluation week
          <select value={filters.week} onChange={e => setFilters({ ...filters, week: e.target.value as Filters["week"] })}>
            <option value="All weeks">All five weeks</option>
            {weeks.map(w => <option key={w} value={w}>{period(w)}</option>)}
          </select>
        </label>
        <label>Recorded stockout duration
          <select value={filters.outage} onChange={e => setFilters({ ...filters, outage: e.target.value as Filters["outage"] })}>
            {[defaults.outage, ...outages].map(o => <option key={o}>{o}</option>)}
          </select>
        </label>
        <button className={s.button} onClick={() => setFilters(defaults)}>
          <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M3 3v5h5M3 8a7 7 0 1 1 1 6" />
          </svg>Reset filters
        </button>
        <button className={s.primary} onClick={() => download(report)}>
          <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M10 1v12m-5-5 5 5 5-5M2 13v5h16v-5" />
          </svg>Export CSV
        </button>
      </div>
      <Metrics score={report.score} />
      <div className={s.helpers}>
        <details>
          <summary>Metric definitions</summary>
          <p>The current selection includes {number(report.score.rows_scored)} store-product days.</p>
          <p>WAPE divides summed absolute store-product-day errors by total recorded sales. Bias divides summed signed errors (forecast minus sales) by total sales. Both are percentages.</p>
          <p>Relative reduction divides the decrease in WAPE by the four-week weekday average’s WAPE on the same observations. Negative means worse. N/A indicates an undefined ratio. Each store-product day counts once.</p>
        </details>
        <button className={s.biShortcut} onClick={() => activate(5)}>Power BI ↓</button>
        <button onClick={() => activate(4)}>Methodology ↓</button>
      </div>
      <div className={s.tabRow}>
        <button className={s.tabArrow} aria-label="Previous analysis tab" disabled={tab === 0}
          onClick={() => activate(tab - 1)}>‹</button>
        <div className={s.tabs} role="tablist" aria-label="Forecast analysis" onKeyDown={event => {
          const next = {
            ArrowRight: (tab + 1) % tabs.length,
            ArrowLeft: (tab + tabs.length - 1) % tabs.length,
            Home: 0,
            End: tabs.length - 1,
          }[event.key];
          if (next === undefined) return;
          event.preventDefault();
          activate(next);
        }}>
          {tabs.map(([name, path], i) => (
            <button key={name} id={`tab-${i}`} role="tab" aria-controls={`panel-${i}`}
              aria-selected={tab === i} tabIndex={tab === i ? 0 : -1} onClick={() => activate(i)}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
                <path d={path} />
              </svg><span>{name}</span><span>{shortTabs[i]}</span>
            </button>
          ))}
        </div>
        <button className={s.tabArrow} aria-label="Next analysis tab" disabled={tab === tabs.length - 1}
          onClick={() => activate(tab + 1)}>›</button>
      </div>
      {tabs.map(([name], i) => (
        <section key={name} role="tabpanel" hidden={i !== tab} id={`panel-${i}`} aria-labelledby={`tab-${i}`} tabIndex={0}>
          {tab === i && [
            <Overview key="overview" report={report} setModel={setModel} investigate={() => activate(3)} />,
            <Performance key="performance" report={report} setModel={setModel} />,
            <Stockouts key="stockouts" report={report} />,
            <Exceptions key={JSON.stringify(filters)} report={report}
              investigate={() => {
                setFilters({ ...defaults, week: "2024-06-19" });
                requestAnimationFrame(() => document.getElementById("exception-detail")?.focus());
              }} />,
            engineering,
            powerBI,
          ][i]}
        </section>
      ))}
    </>
  );
}
