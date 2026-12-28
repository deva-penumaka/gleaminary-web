import type { Week } from "@/lib/forecast";

const date = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short", day: "numeric" });
export function short(day: string) {
  return date.format(new Date(day));
}

export function period(week: Week) {
  const end = new Date(week);
  end.setUTCDate(end.getUTCDate() + 6);
  return short(week) + " – " + date.format(end);
}

export function number(value: number, digits = 0) {
  return value.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function compactCount(value: number) {
  return value.toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 2 });
}

export function pct(value: number | null, signed = false, digits = 3) {
  if (value === null) return "N/A";
  return (signed && value > 0 ? "+" : "") + value.toFixed(digits).replace("-", "−") + "%";
}

export function direction(bias: number | null) {
  if (bias === null) return "Unavailable";
  return bias < 0 ? "Underforecast" : bias > 0 ? "Overforecast" : "Balanced";
}
