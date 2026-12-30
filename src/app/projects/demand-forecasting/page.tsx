import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { dataset, repository } from "@/lib/forecast";
import Dashboard from "./Dashboard";
import Engineering from "./Engineering";
import PowerBI from "./PowerBI";
import s from "./dashboard.module.css";

export const metadata: Metadata = {
  title: "Fresh Retail Demand Forecasting · Gleaminary",
  description: "Compare four forecasts in a five-week FreshRetailNet-50K backtest. Explore stockouts, planning exceptions and the Power BI report and semantic model.",
};

export default function ForecastPage() {
  return (
    <div className={s.app}>
      <a className="skip-link" href="#analysis">Skip to analysis</a>
      <header className={s.header}>
        <nav className={s.frame} aria-label="Portfolio">
          <Link href="/" className="brand">
            <Image src="/gleaminary.svg" alt="" width={40} height={44} />
            <span>Gleaminary</span>
          </Link>
          <Link href="/#projects">← Back to projects</Link>
          <a href={repository}>GitHub ↗</a>
        </nav>
      </header>
      <main className={s.frame} id="analysis">
        <div className={s.intro}>
          <div className={s.meta}>
            <span>Historical backtest</span>
            <span>May 29 – July 2, 2024</span>
            <a href={dataset}>FreshRetailNet-50K ↗</a>
          </div>
          <h1>Fresh Retail Demand Forecasting</h1>
          <p>Can better sales forecasts help food retailers balance product availability and waste? This project evaluates four forecasting methods across 50,000 store-product combinations.</p>
        </div>
        <Dashboard engineering={<Engineering />} powerBI={<PowerBI />} />
        <div className={s.credit}>
          Derived forecasts by Gleaminary · <a href={dataset}>FreshRetailNet-50K</a> · Yangyang Wang et al. (2025) · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
        </div>
      </main>
    </div>
  );
}
