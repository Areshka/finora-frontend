# Finora Frontend

Web app of Finora, a personal finance application. The default UI language is Ukrainian, English is also available.

Sign in, sign up, email verification, password reset and the account page are in place. Finance features are not built yet.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript
- Tailwind CSS, Radix UI
- NextAuth, TanStack Query, openapi-fetch
- react-hook-form and zod
- react-intl
- Vitest, Playwright, Storybook

The code is organised by [Feature-Sliced Design](https://feature-sliced.design/).

## Getting started

You need Node.js 22 (see `.nvmrc`) and pnpm (the version is pinned in `package.json`).

```bash
pnpm install
cp .env.example .env
pnpm dev
```

The app runs on http://localhost:3001.

Signing in, registration and the account page need the backend API, expected on http://localhost:3000.

### Environment variables

| Variable                           | Purpose                                  |
| ---------------------------------- | ---------------------------------------- |
| `NEXT_PUBLIC_APP_ENV`              | Environment name, `local` for local work |
| `NEXT_PUBLIC_APP_URL`              | Address of this app                      |
| `NEXT_PUBLIC_API_URL`              | Address of the backend API               |
| `NEXT_PUBLIC_ASSETS_URL`           | Address of uploaded assets               |
| `NEXT_PUBLIC_IMGPROXY_ORIGIN_HOST` | Image proxy host                         |
| `NEXTAUTH_URL`                     | Address NextAuth uses for callbacks      |
| `NEXTAUTH_SECRET`                  | Session encryption secret                |
| `GOOGLE_CLIENT_ID`                 | Google OAuth client, also in the backend |
| `GOOGLE_CLIENT_SECRET`             | Secret of that client                    |
| `GOOGLE_ISSUER`                    | Only for the fake Google of the tests    |

Without the two Google keys the Google button is hidden. The client's authorized redirect URI is the app address plus `/api/auth/callback/google`.

`.env.example` leaves `NEXTAUTH_SECRET` empty. Set your own, a different one for every deployed environment:

```bash
openssl rand -base64 32
```

## Scripts

| Command                   | What it does                                 |
| ------------------------- | -------------------------------------------- |
| `pnpm dev`                | Development server                           |
| `pnpm build`              | Production build                             |
| `pnpm start`              | Serve the production build                   |
| `pnpm build:analyze`      | Build with webpack and the bundle report     |
| `pnpm typecheck`          | Type check the app and the e2e tests         |
| `pnpm lint`               | ESLint (`pnpm lint:fix` to apply fixes)      |
| `pnpm format`             | Prettier                                     |
| `pnpm test`               | Unit tests in watch mode                     |
| `pnpm test:ci`            | Unit tests, single run                       |
| `pnpm e2e`                | Playwright tests                             |
| `pnpm storybook`          | Component catalogue on http://localhost:6006 |
| `pnpm translations`       | Extract and compile translations             |
| `pnpm generate:api-types` | Generate API types from OpenAPI              |

### End-to-end tests

Start the app with `pnpm dev`, then in another terminal:

```bash
pnpm e2e:install
pnpm e2e --project=chromium
```

The Google tests are skipped unless the web app and the API both run with `GOOGLE_ISSUER=http://localhost:8026` and the same `GOOGLE_CLIENT_ID`; any made-up ID and secret will do. The run starts the fake Google itself.

`e2e:install` downloads Chromium only. To run every browser from the Playwright config, install them with `pnpm exec playwright install --with-deps` and run `pnpm e2e`.

### API types

`pnpm generate:api-types` reads `../finora-backend/openapi.json`, so it expects the backend repository next to this one. Refresh that file first with `pnpm generate:openapi` in the backend. Do not edit `src/shared/services/api/api-types.ts` by hand.

## Project structure

```
app/              Next.js routes (app/[locale]/...), API routes, global styles
src/
  application/    providers and translations
  views/          page compositions
  widgets/        layouts, error and not-found screens
  features/       user actions
  entities/       business entities
  shared/         UI components, services, hooks, config, styles
e2e/              Playwright tests
eslint/           ESLint configuration
scripts/          translations manager
.storybook/       Storybook configuration
```

A layer imports only from the layers below it: `app > views > widgets > features > entities > shared`. Use the `@/` alias for `src/`.

## Contributing

1. Create a branch from `develop`.
2. Open a pull request into `develop`.
3. A release is a pull request from `develop` into `main`; other branches cannot be merged into `main`.

Pull requests run type checking, lint and unit tests.

Coding conventions are in [AGENTS.md](AGENTS.md) and `.agents/skills/`.
