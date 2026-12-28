import type { Day } from "@/lib/forecast";
import { number, short } from "./format";
import { ChartInspector, PointControls } from "./ChartInspector";
import s from "./dashboard.module.css";

export default function ErrorChart({ days, day, select }: {
  days: Day[]; day: Day; select: (day: Day) => void;
}) {
  const index = days.findIndex(row => row.day === day.day);
  const limit = Math.max(1, Math.ceil(Math.max(...days.map(d => Math.abs(d.error))) / 500)) * 500;
  const controls = { count: days.length, index, select: (i: number) => select(days[i]) };
  const reading = short(day.day) + " · " + (day.error > 0 ? "+" : "") + number(day.error, 1);

  return (
    <div className={s.errorChart}>
      <div className={s.heading}>
        <h3>Daily signed error</h3>
        <div className={s.errorKey}><span>− Underforecast</span><span>+ Overforecast</span></div>
        <PointControls {...controls} label="exception day" description={reading} />
      </div>
      <p>Forecast minus recorded sales, in normalized units. Select a day to inspect it below.</p>
      <div className={`${s.plot} ${s.errorPlot}`}>
        {[-1, 0, 1].map(sign => (
          <span className={s.tick} data-zero={sign === 0} style={{ bottom: (sign + 1) * 50 + "%" }} key={sign}>
            <span>{number(limit * sign)}</span>
          </span>
        ))}
        {days.map((row, i) => (
          <div key={row.day} className={s.column} data-current={index === i}>
            <i data-under={row.error < 0} style={{ height: Math.abs(row.error) / limit * 50 + "%" }} />
            {(days.length === 7 || i % 7 === 3) && <span>{short(row.day)}</span>}
          </div>
        ))}
        <ChartInspector {...controls} label="Inspect daily signed error" description={reading} />
      </div>
    </div>
  );
}
