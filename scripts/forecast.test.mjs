import { test } from "node:test";
import assert from "node:assert/strict";
import { rows, examples } from "../src/data/forecast-v1.ts";
import scores from "../src/data/scores-v1.json" with { type: "json" };
import { analyze, csv, defaults, exceptionSummary, models, outages, reduction, summarize, weeks } from "../src/lib/forecast.ts";
import { compactCount, pct } from "../src/app/projects/demand-forecasting/format.ts";

test("reconcile all published weekly and pooled scores to half a rounding unit", () => {
  assert.equal(rows.length, 420);
  assert.equal(scores.length, 24);
  for (const week of ["All weeks", ...weeks]) {
    for (const model of models) {
      const { score } = analyze(rows, { ...defaults, model, week });
      const sql = scores.find(r => r.period === week && r.model === model);
      assert.equal(score.rows_scored, week === "All weeks" ? 1750000 : 350000);
      assert.equal(compactCount(score.rows_scored), week === "All weeks" ? "1.75M" : "350K");
      assert.ok(Math.abs(score.wape - sql.wape_pct) <= 0.0005);
      assert.ok(Math.abs(score.bias - sql.bias_pct) <= 0.0005);
    }
  }
});

test("every filter combination uses matching observations and unrounded baseline", () => {
  for (const week of ["All weeks", ...weeks]) {
    for (const outage of ["All observations", ...outages]) {
      for (const model of models) {
        const report = analyze(rows, { week, outage, model });
        const { score, days, ranking, selected } = report;
        assert.equal(days.length, week === "All weeks" ? 35 : 7);
        assert.equal(selected.length, days.length * (outage === "All observations" ? 3 : 1));
        assert.equal(ranking.length, 4);
        const { high, shortfall } = exceptionSummary(days);
        assert.equal(high, days.filter(d => Math.abs(d.bias) >= 10).length);
        assert.equal(shortfall?.error ?? 0, Math.min(0, ...days.map(d => d.error)));
        for (const rival of ranking) {
          assert.equal(rival.actual, score.actual);
          assert.equal(rival.rows_scored, score.rows_scored);
        }
        const baseline = ranking.find(r => r.model === "4-week average");
        const expected = 100 * (1 - score.abs_error / baseline.abs_error);
        assert.ok(Math.abs(expected - score.change) < 1e-10);
        assert.equal(csv(selected).trim().split("\r\n").length, selected.length + 1);
      }
    }
  }
});

test("default dashboard, June shortcut, illustrative histories and UTF-8 CSV", () => {
  const result = analyze(rows, defaults);
  assert.equal(pct(result.score.wape, false, 2), "35.55%");
  assert.equal(pct(result.score.bias, true, 2), "−1.04%");
  assert.equal(result.score.change.toFixed(2), "8.87");
  assert.equal(result.biggest.day, "2024-06-10");
  const june = analyze(rows, { ...defaults, week: "2024-06-19" });
  assert.equal(june.score.bias.toFixed(3), "-9.598");
  assert.equal(june.biggest.day, "2024-06-21");
  assert.equal(june.biggest.error.toFixed(2), "-9985.88");
  assert.match(csv(june.selected), /1–3 hours,Gradient boosting/);
  assert.deepEqual(examples.map(e => [...e.history.slice(-2), e.hours.at(-1)]), [[19.2, 4.3, 12], [12.1, 6.5, 0]]);
});

test("planning indicators use daily shortfalls and pooled period bias", () => {
  const june = analyze(rows, { ...defaults, week: "2024-06-19" });
  const { high, shortfall } = exceptionSummary(june.days);
  assert.equal(june.days.length, 7);
  assert.equal(high, 4);
  assert.equal(shortfall.day, "2024-06-21");
  assert.equal((-shortfall.error).toFixed(1), "9985.9");
  assert.equal(pct(june.score.bias, true, 2), "−9.60%");
  const excess = analyze(rows, { ...defaults, week: "2024-05-29", outage: "4+ hours" });
  assert.equal(exceptionSummary(excess.days).shortfall, null);
});

test("mixed models are rejected, undefined ratios stay unavailable and opposite errors do not cancel in WAPE", () => {
  assert.throws(() => summarize([rows[0], rows[1]]));
  assert.equal(summarize([]).bias, null);
  assert.equal(summarize([]).wape, null);
  assert.equal(reduction(3, 0), null);
  assert.equal(reduction(null, 1), null);
  const result = summarize([
    { ...rows[0], actual: 10, forecast: 20, error: 10, abs_error: 10 },
    { ...rows[0], actual: 90, forecast: 80, error: -10, abs_error: 10 },
  ]);
  assert.equal(result.bias, 0);
  assert.equal(result.wape, 20);
});
