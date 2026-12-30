import { powerBIRepository } from "@/data/power-bi";
import { dataset, repository } from "@/lib/forecast";
import s from "./dashboard.module.css";

const steps = [
  ["FreshRetailNet-50K", "97 days of sales and availability", "M2 5l10-4 10 4-10 4zM2 11l10 4 10-4M2 17l10 4 10-4"],
  ["Python data validation", "Checksums, keys and coverage", "M2 3h20v18H2zM2 9h20M2 15h20M9 3v18M16 3v18"],
  ["Feature engineering and forecasting", "28 days of history · 7-day horizon", "M3 4v16h18M6 14l5-6 4 4 6-8"],
];

function Architecture() {
  return (
    <figure className={s.pipeline} aria-label="Forecasting and reporting architecture">
      <ol aria-label="Shared forecasting workflow">
        {steps.map(([step, tech, path]) => (
          <li key={step}>
            <svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" strokeWidth="1.6" fill="none" aria-hidden="true"><path d={path} /></svg>
            <strong>{step}</strong><span>{tech}</span>
          </li>
        ))}
      </ol>
      <div className={s.branch}>Two reporting paths from the same backtest</div>
      <svg width="100%" height="32" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
        <path d="M50 0V14M25 32V14H75V32" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className={s.paths}>
        <ol aria-label="Power BI workflow">
          <li>Dimensional Parquet warehouse<span>5 dimensions and 2 facts</span></li>
          <li>Power BI semantic model<span>Power Query imports all seven tables</span></li>
          <li>DAX measures<span>Accuracy, bias, stockouts and rankings</span></li>
          <li>Interactive reports<span>5 pages in Power BI Desktop</span></li>
        </ol>
        <ol aria-label="SQL reporting and web workflow">
          <li>Daily aggregates<span>420 rows by date, outage and model</span></li>
          <li>CSV and SQLite reports<span>Daily CSV plus 24 SQL benchmark scores</span></li>
          <li>Validated web snapshot<span>Check daily totals against SQL scores</span></li>
          <li>Next.js dashboard<span>Recalculate filtered metrics from daily rows</span></li>
        </ol>
      </div>
    </figure>
  );
}

export default function Engineering() {
  return (
    <div className={s.stack}>
      <div className={s.panel}>
        <h2>From shelf history to a seven-day forecast</h2>
        <p>Planners need enough fresh food to avoid empty shelves while limiting waste. This historical test asks how well four methods predict recorded sales before the next week begins.</p>
        <Architecture />
        <div className={s.notes}>
          <section>
            <h3>Source and quality checks</h3>
            <p>Python verifies file checksums. Pandas and PyArrow read five fields from the training and evaluation files. The pipeline checks for missing values, duplicates, invalid outage hours and gaps in each 97-day history.</p>
            <p>The March 28–July 2, 2024 panel has 4.85 million daily records across 50,000 anonymous store-product pairs. A common scaling factor preserves sales comparisons. Physical order quantities and revenue cannot be recovered here.</p>
          </section>
          <section>
            <h3>Three weekday benchmarks</h3>
            <p>Each Wednesday, use the preceding 28 complete days. Repeat last week’s matching weekday, average all four weekday matches, or average only matches with zero recorded stockout hours. The in-stock method falls back to all four if none qualify.</p>
            <p>Every prediction in the seven-day horizon uses the same history. Target-day stockouts enter only after forecasting, for retrospective analysis.</p>
          </section>
          <section>
            <h3>Gradient boosting</h3>
            <p>Ten features describe the three benchmarks, recent sales, variability, scale, historical outages and day offset. The scale is mean daily sales over 28 days plus 0.1.</p>
            <p>Scikit-learn fits histogram-based gradient boosting once on 280,000 examples from 10,000 sampled pairs over four May weeks. Predictions are converted back to normalized sales and clipped at zero.</p>
          </section>
          <section>
            <h3>Rolling evaluation</h3>
            <p>Model parameters stay fixed. Features refresh each Wednesday for five weeks, using newly completed days. Each method scores the same 1.75 million store-product days.</p>
            <p>WAPE measures total absolute error as a percentage of sales. Bias uses signed error instead. Relative reduction measures the share of baseline WAPE removed. SQLite pools errors before division, and this page recalculates ratios from the daily CSV.</p>
          </section>
          <section>
            <h3>Dimensional warehouse and Parquet publication</h3>
            <p>The warehouse keeps individual store-product days for drill-down. Before publishing seven Parquet files, the builder checks keys and counts, reconciles 420 daily aggregates and reruns the 24 SQL benchmarks. A manifest and quality report document each build.</p>
            <p><a href={repository + "/blob/main/docs/power-bi-model.md"}>Warehouse guide ↗</a> · <a href={repository + "/blob/main/score.sql"}>SQL benchmarks ↗</a></p>
          </section>
          <section>
            <h3>Power Query, semantic modeling and DAX</h3>
            <p>A single Power Query parameter, <code>WarehousePath</code>, points all imports to the same warehouse. TMDL defines the tables, relationships and measures. DAX compares each forecast with the four-week baseline under the same store and product filters.</p>
            <p><a href={powerBIRepository + "/tree/main/project/GleaminaryForecast.SemanticModel/definition"}>TMDL definitions ↗</a> · <a href={powerBIRepository + "/blob/main/scripts/verify.dax"}>DAX verification ↗</a></p>
          </section>
          <section>
            <h3>Report generation and regression testing</h3>
            <p>Python templates generated the initial PBIR page and visual definitions. Power BI Desktop saves the reviewed version. GitHub Actions CI runs 39 Power BI regression tests and validates schemas, model references, navigation and visual layout. Desktop checks cover rendering and filter behavior.</p>
            <p><a href={powerBIRepository}>Power BI source ↗</a> · <a href={powerBIRepository + "/blob/main/scripts/generate.py"}>PBIR generator ↗</a> · <a href={powerBIRepository + "/blob/main/docs/repository.md"}>CI guide ↗</a></p>
          </section>
          <section>
            <h3>Reproducibility</h3>
            <p>The forecasting tests cover reporting, score reconciliation and feature boundaries. GitHub Actions also offers a separate manual workflow to refit, reproduce the full backtest and compare regenerated reports.</p>
            <p><a href={repository}>Forecasting source ↗</a> · <a href={repository + "/actions"}>GitHub Actions ↗</a> · <a href="https://github.com/deva-penumaka/gleaminary-web">Website source ↗</a></p>
          </section>
          <section>
            <h3>Limits and next steps</h3>
            <p>Five weeks cannot establish annual seasonality. Some evaluated series also appeared in training. Limited availability can hide demand, and the results cannot establish savings or service improvements.</p>
            <p>Extend the backtest across seasons and unseen stores. Validate demand recovery on masked in-stock periods before simulating replenishment with shelf life and lead times.</p>
          </section>
        </div>
        <p>Yangyang Wang et al. (2025) · <a href={dataset}>FreshRetailNet-50K</a> · <a href="https://arxiv.org/abs/2505.16319">Research paper</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Gleaminary selected fields and examples, engineered features, fitted the model and aggregated forecasts. No endorsement is implied.</p>
      </div>
    </div>
  );
}
