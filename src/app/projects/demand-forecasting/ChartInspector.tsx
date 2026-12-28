import type { CSSProperties } from "react";
import s from "./dashboard.module.css";

interface Props {
  label: string;
  description: string;
  count: number;
  index: number;
  select: (index: number) => void;
}

// The invisible range spans the plot. One thumb-width corresponds to one column.
export function ChartInspector({ label, description, count, index, select }: Props) {
  return (
    <input type="range" min={0} max={count - 1} value={index}
      className={s.inspector} style={{ "--columns": count } as CSSProperties}
      aria-label={label} aria-valuetext={description}
      onChange={e => select(e.target.valueAsNumber)} />
  );
}

export function PointControls({ index, count, select, label, description }: Props) {
  return (
    <div className={s.pointControls}>
      <button aria-label={`Previous ${label}`} disabled={!index} onClick={() => select(index - 1)}>‹</button>
      <strong aria-live="polite">{description}</strong>
      <button aria-label={`Next ${label}`} disabled={index === count - 1} onClick={() => select(index + 1)}>›</button>
    </div>
  );
}
