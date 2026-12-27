<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Gleaminary engineering standards

Gleaminary is Deva Penumaka's engineering portfolio and independent technical laboratory. Connect data, AI and software projects to business decisions, especially in manufacturing and supply chains. Show the reasoning, implementation and evidence behind each result.

### Stack and architecture

- Use the Next.js App Router, React, strict TypeScript, Tailwind CSS and npm. Use the existing `@/*` alias for imports from `src/`.
- Default to Server Components. Use Client Components only where interaction, state or browser APIs require them.
- Separate presentation, content and business logic. Keep modules small and add directories or abstractions only when a concrete need arises.
- Keep independently deployable data projects in separate repositories. Document significant architectural decisions and their trade-offs.

### Interface and accessibility

- Build a distinctive, professional interface with responsive layouts, consistent typography and spacing. Avoid clutter and unnecessary animation.
- Target WCAG 2.2 AA. Use semantic HTML, support keyboard navigation with visible focus, and provide meaningful loading and error states.

### Evidence, privacy and security

- Never invent accomplishments or metrics. State project status accurately and distinguish measured results from estimates.
- Cite dataset sources, document limitations and label synthetic or simulated data. Exclude confidential employer information and sensitive personal details.
- Never commit credentials, secrets or API keys. Keep private credentials server-side, validate external inputs and explain the security implications of new integrations.

### AI-assisted development and Git

- Inspect the implementation and working tree first. Stay within scope, preserve unrelated changes and avoid unnecessary dependencies.
- Explain important choices and alternatives in beginner-friendly language. Suggest a relevant concept or exercise Deva can explore independently.
- Use focused feature branches and Conventional Commits. Never manufacture GitHub activity.
- Obtain authorization before committing, pushing, merging or deploying. Require explicit authorization before rewriting Git history.

### Validation and handoff

- Choose checks appropriate to the task. For code changes, run linting and TypeScript validation. Run relevant automated tests when available and a production build for significant application changes.
- Summarize changed files and report which checks passed, failed or were skipped and why. Support every validation claim with evidence.
