# Gleaminary

Gleaminary is [Deva Penumaka](https://github.com/deva-penumaka)'s professional engineering portfolio and independent technical laboratory. Its focus is how data, software and AI can improve decisions in manufacturing and supply chain operations.

**Status** — The responsive homepage introduces Deva and the planned Shipment & Invoice Reconciliation project. The project will use synthetic data.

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
├── src/app/
│   ├── globals.css      Global styles and Tailwind theme
│   ├── layout.tsx       Root layout, fonts and metadata
│   └── page.tsx         Homepage at /
├── src/components/      Conveyor and reconciliation illustrations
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

The App Router maps pages under `src/app/` to URLs. The root layout wraps the homepage. The `@/*` import alias resolves to `src/*`.

As the site grows, keep portfolio content separate from presentation and business logic. Use Server Components by default and reserve Client Components for interactive features. Independently deployable data projects will live in separate repositories linked from their case studies.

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

1. Develop the shipment and invoice reconciliation project using synthetic data.
2. Publish case studies with reproducible methods, evidence and limitations.
3. Add automated tests to CI, then review accessibility and performance before deployment.
4. Explore interactive analytics and evaluated AI demonstrations.

## Data privacy and integrity

Use public, authorized or clearly labeled synthetic and simulated data. Document sources and limitations. Exclude confidential employer information, sensitive personal details and credentials. Distinguish measured outcomes from estimates and label work in progress accurately.

## Author

[Deva Penumaka](https://github.com/deva-penumaka) · [Gleaminary repository](https://github.com/deva-penumaka/gleaminary-web)
