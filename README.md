# Gleaminary

Gleaminary is [Deva Penumaka](https://github.com/deva-penumaka)'s professional engineering portfolio and independent technical laboratory. Its focus is how data, software and AI can improve decisions in manufacturing and supply chain operations.

**Status** — The homepage features [Fresh Retail Demand Forecasting](src/app/projects/demand-forecasting/page.tsx), an interactive historical backtest at `/projects/demand-forecasting`.

**Planned deployment destination** — [gleaminary.com](https://gleaminary.com). The site has not yet been deployed.

## Professional objectives

Deva brings a background in mechanical engineering, data analytics engineering, manufacturing operations, supply chain management, ERP systems and business intelligence.

The portfolio will connect technical work to operational questions. For example, how should a planner balance stockout risk against the cost of excess inventory?

- **Data analytics and analytics engineering** — Define trustworthy metrics and explain how they inform decisions.
- **Data, cloud and software engineering** — Show how pipelines and applications are designed, tested and maintained.
- **AI and agentic AI** — Evaluate model and agent behavior, document failure cases and identify where human review matters.

Each planned case study will give business readers a concise explanation of the problem and outcome, followed by implementation details, trade-offs and evidence for technical reviewers.

## Technology stack

| Area | Technology |
| --- | --- |
| Runtime and packages | Node.js 26 LTS and npm |
| Application | Next.js 16 App Router and React 19 |
| Language | TypeScript 5 with strict checking |
| Styling and bundling | Tailwind CSS 4 and Turbopack |
| Code quality | ESLint 10 with Next.js and TypeScript rules |

## Local development

### Prerequisites

Install Git, Node.js 26 LTS (the current development runtime) and npm. Verify the tools in Windows PowerShell.

```powershell
git --version
node --version
npm --version
```

### Install and run

From the directory where you keep your projects, clone the [repository](https://github.com/deva-penumaka/gleaminary-web) and install the versions recorded in `package-lock.json`.

```powershell
git clone https://github.com/deva-penumaka/gleaminary-web.git
Set-Location gleaminary-web
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) or the address printed in the terminal. Edit [src/app/page.tsx](src/app/page.tsx) to change the homepage. Press `Ctrl+C` to stop the server.

### Available npm scripts

Run these commands from the repository root.

| PowerShell command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server with live updates. |
| `npm run lint` | Check the source with ESLint. |
| `npm run build` | Create an optimized production build locally. |
| `npm run start` | Serve a successful production build locally. |

## Current project structure

```text
gleaminary-web/
├── .github/workflows/ci.yml  GitHub Actions validation workflow
├── public/              Brand mark, favicon and conveyor artwork
├── scripts/             Forecast import and standalone Node tests
├── src/app/
│   ├── globals.css      Global styles and Tailwind theme
│   ├── layout.tsx       Root layout, fonts and metadata
│   ├── page.tsx         Homepage at /
│   └── projects/demand-forecasting/  Dashboard route and scoped styles
├── src/components/      Career, conveyor and forecast illustration
├── src/data/            Career content and versioned reporting snapshot
├── src/lib/forecast.ts  Types, selection, scoring and CSV serialization
├── .gitignore           Files excluded from Git
├── AGENTS.md            AI development instructions
├── eslint.config.mjs    Lint rules
├── next.config.ts       Next.js and Turbopack settings
├── package-lock.json    Locked dependency versions
├── package.json         Dependencies and npm scripts
├── README.md            Project guide
└── tsconfig.json        TypeScript settings and import aliases
```

## Architecture

The App Router maps pages under `src/app/` to URLs. The root layout wraps both pages. The `@/*` import alias resolves to `src/*`.

## Fresh Retail Demand Forecasting

Open [the local dashboard](http://localhost:3000/projects/demand-forecasting) after starting the site. The [forecasting repository](https://github.com/deva-penumaka/gleaminary-demand-forecasting) owns raw data validation, feature engineering, training, backtesting and SQL scoring. The website includes a small static snapshot, so builds and filtering require no sibling checkout, database, credentials or forecasting service. Updates require a reviewed refresh and rebuild.

The route's `page.tsx`, `Engineering.tsx` and `PowerBI.tsx` render on the server. `Dashboard.tsx` manages shared filters, KPIs, tabs and downloads. `Overview.tsx`, `SalesChart.tsx`, `Performance.tsx`, `Stockouts.tsx` and `Exceptions.tsx` present the analysis. CSS modules scope dashboard styles. `format.ts` uses UTC for calendar dates. The homepage's `ForecastDiagram.tsx` uses the same daily aggregation on the server.

### Power BI report guide

The [Power BI project](https://github.com/deva-penumaka/gleaminary-powerbi) imports seven [dimensional Parquet tables](https://github.com/deva-penumaka/gleaminary-demand-forecasting/blob/main/docs/power-bi-model.md) from the same historical backtest. The sixth tab describes the Desktop report and its relationships. Its benchmark panel always uses the full evaluation snapshot so it can be compared with the [verification results](https://github.com/deva-penumaka/gleaminary-powerbi/blob/main/docs/runtime-verification.md). Dashboard filters still control the top KPIs and CSV export.

The gallery presents five static Power BI Desktop captures. Select a preview to enlarge it, then use **Zoom in** to inspect figures. Press **Escape** or select **Close** to return to the gallery. The site needs no Power BI service connection, credentials, PBIX or warehouse files.

To refresh previews, replace the reviewed 16:9 PNGs in `public/images/power-bi/`, update the dimensions and alternative text in `src/data/power-bi.ts`, run the regression tests and rebuild. Check for private details before publishing. Next.js optimizes thumbnails and the viewer loads the original PNG on demand. The server omits missing images while preserving page descriptions. The gallery test flags missing assets.

| Report page | PNG filename |
| --- | --- |
| Executive overview | `overview.png` |
| Forecast performance | `performance.png` |
| Stockout intelligence | `stockouts.png` |
| Store and product rankings | `stores-and-products.png` |
| Demand planning exceptions | `exceptions.png` |

### Snapshot v1

Yangyang Wang et al. (2025), [FreshRetailNet-50K](https://huggingface.co/datasets/Dingdong-Inc/FreshRetailNet-50K), [paper](https://arxiv.org/abs/2505.16319), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Gleaminary selected fields and examples, engineered predictors, fitted a model and aggregated results. The 97-day source panel covers March 28 through July 2, 2024. Each Wednesday from May 29 through June 26 starts a seven-day evaluation, ending July 2.

- `output/forecast.csv` supplies 420 rows in `src/data/forecast-v1.ts`. Each row represents one Wednesday origin, target day, observed outage segment and model. Each model covers the same 1,750,000 store-product days.
- `output/scores.csv` supplies 24 rounded SQL benchmarks in `src/data/scores-v1.json` for validation only.
- `output/Gleaminary-Forecast.html` supplies two illustrative Tuesday histories and July 2 predictions. The importer extracts the JSON literal with `JSON.parse` and never executes report code.

### Refresh and validate

From the website root with Node 26, supply the path to validated reporting outputs. Only the first command requires those files. The importer checks unquoted UTF-8 schemas, finite numbers, unique combinations, date coverage, consistent counts and sales, model order, examples and score agreement before writing the two files.

```powershell
node scripts/import-forecast.mjs ../gleaminary-demand-forecasting/output
node --test scripts/forecast.test.mjs scripts/power-bi.test.mjs
npm run lint
npx next typegen
npx tsc --noEmit
npm run build
git diff --check
```

Review the generated diff and recheck the homepage figures, example descriptions, date ranges and investigation shortcut. Version new coverage or schemas separately and update the importer, types, tests and UI together. The standalone tests exercise 96 filter combinations and compare 24 weekly and pooled scores with a tolerance of 0.0005 percentage points. Run these tests locally in addition to the existing website CI checks.

### Reading the results

Group by a single model before summing `rows_scored` or `actual`. WAPE is `100 × sum(abs_error) / sum(actual)`. Bias is `100 × sum(error) / sum(actual)`, with error equal to forecast minus actual. Absolute errors were calculated per store-product day before aggregation. Averaging daily ratios changes their weights. Taking the absolute difference of totals hides offsetting errors.

Relative WAPE reduction is `100 × (baseline WAPE − model WAPE) / baseline WAPE`. The four-week weekday average uses identical dates and outage groups. Negative reduction means higher error. Calculate before display rounding and show N/A for zero denominators. Export includes only the selected model, period and outage rows. Weekly and outage comparisons retain the other weeks or segments for context.

The illustrative investigation priorities use absolute daily bias of at least 10% for High, 5% to below 10% for Review and below 5% for Routine. They have no validated operational costs behind them. Try sorting June 19–25 by shortfall, then compare the net gap with WAPE to see how offsetting errors affect interpretation.

Sales are normalized. Stockouts between 06:00 and 22:00 can constrain observed sales, and target-day outage groups are available only retrospectively. Two selected examples and five evaluation weeks cannot establish causation, annual performance, lost demand, order quantities or savings.

## Development workflow

1. Define the change and how to verify it. Inspect the working tree and use a focused branch.
2. Make a small change, review the diff and [run the CI checks locally](#reproduce-the-checks-locally).
3. Check affected pages on small and large screens and navigate by keyboard.
4. Review the results and use Conventional Commits, such as `docs: clarify local setup`.

### AI-assisted engineering

[AGENTS.md](AGENTS.md) guides AI contributors. Agents inspect existing code and the installed Next.js documentation, explain trade-offs in plain language and report supporting checks. Deva reviews the work and authorizes commits, pushes, merges and deployments.

## Continuous integration

Continuous integration (CI) checks changes in a clean environment so reviewers can catch problems before merging. The [GitHub Actions workflow](.github/workflows/ci.yml) runs on pull requests targeting `main` and on pushes to `main`. Once the workflow is on the default branch, maintainers can also select **Actions → CI → Run workflow** to start a manual run.

The **Validate application** job uses Ubuntu and Node.js 26. It caches npm downloads, installs dependencies from the lockfile, runs ESLint, generates Next.js route types, checks TypeScript without emitting JavaScript and builds the production application. A failed step stops the job. The workflow does not deploy the site.

### Reproduce the checks locally

From the repository root, run these commands in PowerShell with Node.js 26. Stop at the first failure. `npm ci` replaces the existing `node_modules` directory, so skip that step if you already have a matching installation and only want to rerun the checks.

```powershell
npm ci
npm run lint
npx next typegen
npx tsc --noEmit
npm run build
```

If a sandboxed build reports `connect EACCES 127.0.0.1` while a CSS worker connects to Turbopack, the environment denied a local connection. Record the build as blocked until you can verify it in a local terminal or on GitHub Actions. This error alone does not establish an application defect.

### View results

Open the pull request's **Checks** tab or the repository's [Actions tab](https://github.com/deva-penumaka/gleaminary-web/actions). Select a **CI** run, open **Validate application** and expand a step to read its log.

## Planned roadmap

1. Evaluate the forecasting methods over longer seasonal histories.
2. Publish case studies with reproducible methods, evidence and limitations.
3. Add automated tests to CI, then review accessibility and performance before deployment.
4. Explore interactive analytics and evaluated AI demonstrations.

## Data privacy and integrity

Use public, authorized or clearly labeled synthetic and simulated data. Document sources and limitations. Exclude confidential employer information, sensitive personal details and credentials. Distinguish measured outcomes from estimates and label work in progress accurately.

## Author

[Deva Penumaka](https://github.com/deva-penumaka) · [Gleaminary repository](https://github.com/deva-penumaka/gleaminary-web)
