import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { rows } from "../src/data/forecast-v1.ts";
import { dimensions, reportPages, warehouse } from "../src/data/power-bi.ts";
import { analyze, defaults, models, percent } from "../src/lib/forecast.ts";

test("Power BI benchmarks reconcile to the full historical dashboard snapshot", () => {
  const { score, ranking, days, segments } = analyze(rows, defaults);
  const baseline = ranking.find(r => r.model === "4-week average");
  assert.equal(score.model, "Gradient boosting");
  assert.equal(score.wape.toFixed(3), "35.548");
  assert.equal(baseline.wape.toFixed(3), "39.007");
  assert.equal((baseline.wape - score.wape).toFixed(3), "3.459");
  assert.equal(score.change.toFixed(2), "8.87");
  const affected = segments[1].rows_scored + segments[2].rows_scored;
  assert.equal(affected, 720716);
  assert.equal(percent(affected, score.rows_scored).toFixed(2), "41.18");
  assert.equal(days.length, 35);
  assert.equal(warehouse.forecasts, score.rows_scored * models.length);
  assert.equal(warehouse.sales, 97 * 50000);
  assert.equal(warehouse.sales + warehouse.forecasts, 11850000);
});

test("four dimension keys filter sales and all five filter forecasts", () => {
  const shared = ["Date", "Product", "Store", "Availability"];
  assert.deepEqual(dimensions.filter(d => d.sales).map(d => d.name), shared.map(name => "Dim" + name));
  assert.deepEqual(dimensions.map(d => [d.name, d.key]),
    [...shared, "Model"].map(name => ["Dim" + name, name + "Key"]));
});

test("each Power BI page has a distinct local screenshot and a planning explanation", () => {
  assert.deepEqual(reportPages.map(page => page.filename), [
    "overview.png", "performance.png", "stockouts.png", "stores-and-products.png", "exceptions.png",
  ]);
  assert.equal(new Set(reportPages.map(page => page.title)).size, 5);
  for (const page of reportPages) assert.ok(page.description.trim());
});

test("all five gallery images are distinct PNGs with accurate dimensions and descriptions", () => {
  const images = reportPages.map(({ filename, width, height, alt }) => {
    const png = readFileSync(new URL("../public/images/power-bi/" + filename, import.meta.url));
    assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", filename);
    assert.equal(png.readUInt32BE(16), width, filename);
    assert.equal(png.readUInt32BE(20), height, filename);
    assert.equal(width * 9, height * 16, filename);
    assert.ok(alt.trim(), filename);
    return png;
  });
  assert.equal(new Set(reportPages.map(page => page.alt)).size, 5);
  for (const [index, image] of images.entries()) {
    assert.ok(!images.slice(0, index).some(other => other.equals(image)));
  }
});
