# JobResonance

Frontend for a job matching platform with two roles: job seekers and recruiters. This repo is a
UI-only build. All data comes from static fixtures in `src/data`, so there is no backend or API key
to set up.

![Job Seeker dashboard](docs/screenshots/02-seeker-dashboard.png)

| Job details                                         | Recruiter dashboard                                                 |
| --------------------------------------------------- | ------------------------------------------------------------------- |
| ![Job details](docs/screenshots/03-job-details.png) | ![Recruiter dashboard](docs/screenshots/06-recruiter-dashboard.png) |
| **Candidates**                                      | **Campaigns (dark theme)**                                          |
| ![Candidates](docs/screenshots/07-candidates.png)   | ![Campaigns](docs/screenshots/09-campaigns-dark.png)                |

## Getting started

Node.js 22 or newer.

```bash
npm install
npm run dev
```

On the login screen pick **Job Seeker** or **Recruiter**. Actions that would save data show a
"Demo mode" toast instead.

## Stack

React 19, TypeScript, Vite, React Router (data mode), Redux Toolkit, Tailwind CSS 4, Recharts,
Vitest and Testing Library.

## Structure

```
src/
├── app/          router, route guards, providers, error boundary
├── components/   shared UI primitives and the app layout
├── config/       site info, route paths, navigation per role
├── data/         static fixtures
├── features/     auth, dashboard, jobs, applications, resume, profile,
│                 candidates, campaigns, settings
├── hooks/
├── lib/          helpers (cn, formatters, demo api)
├── store/        Redux store and session slice
└── types/
```

Each feature folder has its own `api/`, `components/` and `pages/`. The `api/` functions return
fixture data today; replacing them with real HTTP calls is the only change needed to hook up a
backend.

## Scripts

| Command             | Description          |
| ------------------- | -------------------- |
| `npm run dev`       | Start the dev server |
| `npm run build`     | Type-check and build |
| `npm run lint`      | ESLint               |
| `npm run typecheck` | TypeScript, no emit  |
| `npm test`          | Run tests            |
| `npm run format`    | Format with Prettier |
