# TS-OHS-compliance-verification (MMS PRO)

A browser app for running **occupational health and safety (OHS / SSM) compliance checks** at a workplace and producing a printable verification report. The interface and all checklist content are in Romanian.

An inspector picks a checklist, answers each question, rates the risk of each finding, and gets a report. The report lists the corrective measures, ranks them by priority and shows how the risks are spread across levels.

## Tech stack

- React 19 + TypeScript, built with Vite
- React Router for navigation
- Tailwind CSS 4 for styling, with print-specific styles for the report
- `react-minimal-pie-chart` for the risk distribution chart, `lucide-react` for icons
- Storybook (with Vitest + Playwright) for the risk table and pie chart components

## Getting started

The project uses [pnpm](https://pnpm.io/).

```sh
pnpm install
pnpm dev               # start the dev server
pnpm build             # type-check and build for production
pnpm preview           # serve the production build
pnpm lint              # run ESLint
pnpm storybook         # run Storybook on port 6006
```
