import { existsSync } from "node:fs";
import { join } from "node:path";
import ReportPreview from "./ReportPreview";
import { rows } from "@/data/forecast-v1";
import { dimensions, powerBIRepository, reportPages, warehouse } from "@/data/power-bi";
import { analyze, defaults, percent, repository } from "@/lib/forecast";
import { number, pct } from "./format";
import s from "./dashboard.module.css";
import bi from "./power-bi.module.css";

function ReportGallery() {
  return (
    <section className={s.stack} aria-labelledby="report-previews">
      <header className={bi.intro}>
        <div className={s.heading}>
          <h2 id="report-previews">Power BI report previews</h2>
          <span className={s.kicker}>Power BI Desktop · {reportPages.length} pages · 93 native visuals</span>
        </div>
        <p>These screenshots show the full historical backtest. The filters above update the interactive web dashboard and CSV export only.</p>
      </header>
      <div className={bi.report}>
        {reportPages.map((page, index) => {
          const available = existsSync(join(process.cwd(), "public", "images", "power-bi", page.filename));
          return (
            <article className={s.panel} key={page.filename}>
              {available ? <ReportPreview page={page} number={index + 1} /> : <h3>{page.title}</h3>}
              <p>{page.description}</p>
            </article>
          );
        })}
        <Benchmark />
      </div>
    </section>
  );
}

function Benchmark() {
  const { ranking, score, segments, days } = analyze(rows, defaults);
  const baseline = ranking.find(row => row.model === "4-week average")!;
  const scale = Math.max(score.wape ?? 0, baseline.wape ?? 0, 1);
  const affected = segments[1].rows_scored + segments[2].rows_scored;
  const improvement = score.wape === null || baseline.wape === null
    ? "N/A" : number(baseline.wape - score.wape, 3) + " percentage points";

  return (
    <section className={s.insight}>
      <span className={s.kicker}>Historical backtest · All {days.length} evaluation days</span>
      <h2>Which forecast had lower error?</h2>
      <p>These benchmarks cover all 50,000 store-product combinations and stay fixed when you change the dashboard filters.</p>
      <dl className={bi.benchmark}>
        {[score, baseline].map(({ model, wape }) => (
          <div key={model}>
            <dt>{model} WAPE</dt>
            <dd>
              {pct(wape)}
              <span aria-hidden="true"><i style={{ width: (wape ?? 0) / scale * 100 + "%" }} /></span>
            </dd>
          </div>
        ))}
      </dl>
      <p>Gradient boosting reduced WAPE by <strong>{improvement}</strong>, an <strong>{pct(score.change, false, 2)}</strong> relative reduction against the four-week weekday average.</p>
      <p>Stockouts affected <strong>{pct(percent(affected, score.rows_scored), false, 2)}</strong> of evaluated store-product days. Recorded sales can understate demand when shelves are empty. This backtest cannot establish inventory improvements or savings.</p>
      <p><a href={powerBIRepository + "/blob/main/docs/runtime-verification.md"}>Check the benchmark evidence ↗</a></p>
      <div className={bi.sources}>
        <a className={s.primary} href={powerBIRepository}>Power BI source ↗</a>
        <a className={s.button} href={repository}>Forecasting source ↗</a>
      </div>
    </section>
  );
}

function Relationship({ field, sales = false }: { field: string; sales?: boolean }) {
  return (
    <div className={bi.relationship} data-sales={sales} aria-hidden="true">
      <span>{field}</span>
      <b>*</b><i /><b>1</b>
    </div>
  );
}

function SemanticModel() {
  return (
    <section className={s.panel}>
      <span className={s.kicker}>Power BI semantic model · {number(warehouse.sales + warehouse.forecasts)} combined fact records</span>
      <h2>How the dimensions filter sales and forecasts</h2>
      <p>Nine active relationships carry filters in one direction, from each unique dimension key (1) to many fact rows (*).</p>
      <figure className={bi.schema}>
        <div>
          <div className={bi.tables}>
            <strong>FactSales<small>{number(warehouse.sales)} rows</small></strong>
            <span>Dimensions</span>
            <strong>FactForecast<small>{number(warehouse.forecasts)} rows</small></strong>
          </div>
          {dimensions.map(dim => (
            <div className={bi.row} key={dim.name}>
              {dim.sales ? <Relationship field={dim.key} sales /> : <div />}
              <strong>{dim.name}<small>{dim.detail}</small></strong>
              <span className="sr-only">{dim.key} filters {dim.sales ? "FactSales and " : ""}FactForecast.</span>
              <Relationship field={dim.key} />
            </div>
          ))}
        </div>
        <figcaption>
          FactSales records one row per store, product and day. FactForecast records one row per store, product, target day and model.
          Only FactForecast has a model key. The fact tables have no direct relationship.
        </figcaption>
      </figure>
      <h3>Why the measure table stands alone</h3>
      <p><code>_Measures</code> groups 30 explicit DAX measures and has no relationships. Each model repeats the same observed sales, so the paired measures require one model at a time. The benchmark switches to the four-week average while keeping the same dates, stores, products and availability filters.</p>
      <p><a href={powerBIRepository + "/blob/main/project/GleaminaryForecast.SemanticModel/definition/tables/_Measures.tmdl"}>Inspect DAX measures ↗</a></p>
    </section>
  );
}

export default function PowerBI() {
  return (
    <div className={s.stack}>
      <ReportGallery />
      <SemanticModel />
    </div>
  );
}
