export const models = ["Last week", "4-week average", "In-stock average", "Gradient boosting"] as const;
export const outages = ["No recorded outage", "1–3 hours", "4+ hours"] as const;
export const weeks = ["2024-05-29", "2024-06-05", "2024-06-12", "2024-06-19", "2024-06-26"] as const;
export const repository = "https://github.com/deva-penumaka/gleaminary-demand-forecasting";
export const dataset = "https://huggingface.co/datasets/Dingdong-Inc/FreshRetailNet-50K";

export type Model = typeof models[number];
export type Week = typeof weeks[number];
export type Outage = typeof outages[number];
export type Filters = { model: Model; week: Week | "All weeks"; outage: Outage | "All observations" };
export const defaults: Filters = { model: "Gradient boosting", week: "All weeks", outage: "All observations" };

type Totals = { rows_scored: number; actual: number; forecast: number; abs_error: number; error: number };
export type Fact = Totals & { week: Week; day: string; outage: Outage; model: Model };
export type Example = { pair: [number, number]; history: number[]; hours: number[]; forecast: number[] };
export const fields = ["week", "day", "outage", "model", "rows_scored", "actual", "forecast", "abs_error", "error"] as const satisfies readonly (keyof Fact)[];

export function select(rows: Fact[], { model, week, outage }: Filters) {
  return rows.filter(r => r.model === model && (week === "All weeks" || r.week === week)
    && (outage === "All observations" || r.outage === outage));
}

export function percent(value: number, total: number) {
  return total === 0 ? null : 100 * value / total;
}

export function summarize(rows: Fact[]) {
  const sums = { actual: 0, forecast: 0, error: 0, abs_error: 0, rows_scored: 0 };
  for (const row of rows) {
    if (row.model !== rows[0].model) throw new Error("Aggregate one model at a time");
    sums.actual += row.actual;
    sums.forecast += row.forecast;
    sums.error += row.error;
    sums.abs_error += row.abs_error;
    sums.rows_scored += row.rows_scored;
  }
  return { ...sums, wape: percent(sums.abs_error, sums.actual), bias: percent(sums.error, sums.actual) };
}

export function reduction(wape: number | null, baseline: number | null) {
  return wape === null || baseline === null ? null : percent(baseline - wape, baseline);
}

export function daily(rows: Fact[]) {
  const days = new Map<string, Fact[]>();
  for (const row of rows) {
    if (!days.has(row.day)) days.set(row.day, []);
    days.get(row.day)!.push(row);
  }
  return [...days.keys()].sort().map(day => ({ day, ...summarize(days.get(day)!) }));
}

export type Day = ReturnType<typeof daily>[number];

export function priority({ bias }: Day) {
  if (bias === null) return "N/A";
  if (Math.abs(bias) >= 10) return "High";
  return Math.abs(bias) >= 5 ? "Review" : "Routine";
}

export function exceptionSummary(days: Day[]) {
  const high = days.filter(day => priority(day) === "High").length;
  const shortfall = days.reduce<Day | null>((worst, day) =>
    day.error < (worst?.error ?? 0) ? day : worst, null);
  return { high, shortfall };
}

export function compare(rows: Fact[], filters: Filters) {
  const scores = models.map(model => ({ model, ...summarize(select(rows, { ...filters, model })) }));
  const baseline = scores.find(s => s.model === "4-week average")!.wape;
  return scores.map(s => ({ ...s, change: reduction(s.wape, baseline) }))
    .sort((a, b) => (a.wape ?? Infinity) - (b.wape ?? Infinity));
}

export function analyze(rows: Fact[], filters: Filters) {
  const selected = select(rows, filters);
  const ranking = compare(rows, filters);
  const score = ranking.find(s => s.model === filters.model)!;
  const weekly = weeks.map(week => ({
    week, ...summarize(select(rows, { ...filters, week })),
  }));
  const segments = outages.map(outage => ({
    outage, ...summarize(select(rows, { ...filters, outage })),
  }));
  const days = daily(selected);
  const biggest = days.reduce((a, b) => Math.abs(b.error) > Math.abs(a.error) ? b : a);
  return { filters, selected, score, ranking, weekly, segments, days, biggest };
}

export type Report = ReturnType<typeof analyze>;

export function csv(rows: Fact[]) {
  // Labels are from closed sets, dates are ISO and the remaining fields are numeric.
  return [fields.join(","), ...rows.map(row => fields.map(key => row[key]).join(","))].join("\r\n") + "\r\n";
}
