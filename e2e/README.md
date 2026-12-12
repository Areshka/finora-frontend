# E2E Web (Playwright)

Web E2E tests — web counterpart to `apps/e2e-native/`.

## Setup

```bash
# Install browsers (first time only)
pnpm --filter e2e-web test:install
```

## Running tests

```bash
# Run all tests (headless)
pnpm e2e:web

# Run with Playwright UI (recommended for development)
pnpm e2e:web:ui

# Run headed (see the browser)
pnpm --filter e2e-web test:headed

# Open last HTML report
pnpm e2e:web:report
```

> **Prerequisites**: The web app must be running on `http://localhost:3001`
>
> ```bash
> pnpm dev  # or: pnpm --filter web dev
> ```

## Structure

```
apps/e2e-web/
├── playwright.config.ts
├── fixtures/
├── helpers/
└── tests/
    └── smoke.spec.ts
```
