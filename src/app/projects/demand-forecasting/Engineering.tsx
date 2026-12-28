import { dataset, repository } from "@/lib/forecast";
import s from "./dashboard.module.css";

const steps = [
  ["Validate", "Parquet · Python", "M2 5l10-4 10 4-10 4zM2 11l10 4 10-4M2 17l10 4 10-4"],
  ["Build features", "28 days · NumPy", "M2 3h20v18H2zM2 9h20M2 15h20M9 3v18M16 3v18"],
  ["Predict", "4 methods · 7 days", "M3 4v16h18M6 14l5-6 4 4 6-8"],
  ["Score", "SQLite · SQL", "M3 6a9 4 0 1 0 18 0a9 4 0 1 0-18 0v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0"],
  ["Publish reports", "CSV · Next.js", "M2 3h20v18H2zM6 17v-4M12 17V7M18 17V9"],
];

export default function Engineering() {
  return (
    <div className={s.stack}>
      <div className={s.panel}>
        <h2>From shelf history to a seven-day forecast</h2>
        <p>Planners need enough fresh food to avoid empty shelves while limiting waste. This historical test asks how well four methods predict recorded sales before the next week begins.</p>
        <ol className={s.pipeline} aria-label="Forecasting workflow">
          {steps.map(([step, tech, path]) => (
            <li key={step}>
              <svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" strokeWidth="1.6" fill="none" aria-hidden="true"><path d={path} /></svg>
              <strong>{step}</strong><span>{tech}</span>
            </li>
          ))}
        </ol>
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
            <h3>Reproducibility</h3>
            <p>The forecasting repository has 36 lightweight tests covering reporting, score reconciliation and feature boundaries. GitHub Actions also offers a separate manual workflow to refit, reproduce the full backtest and compare regenerated reports.</p>
            <p><a href={repository}>Forecasting repository ↗</a> · <a href={repository + "/actions"}>GitHub Actions ↗</a></p>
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
