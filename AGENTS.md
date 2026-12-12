# Finora Frontend — Agent Guide

Single source of instructions for coding agents. `CLAUDE.md` imports this file. Detailed conventions are skills in `.agents/skills/<name>/SKILL.md` (exposed through symlinks in `.claude/skills` and `.cursor/skills`). Read the relevant one before editing that area.

## What this repo is

Finora, a personal finance web app. A single Next.js project (web only), organised by Feature-Sliced Design. The default UI language is Ukrainian.

## Layout

```
app/              Next.js routes (app/[locale]/...), API routes, globals.css
src/
  application/    providers, translations (locales/)
  views/          page-level compositions
  widgets/        layouts, error and not-found screens
  features/       user actions (auth, account, ...)
  entities/       business entities (auth, user)
  shared/         components (ui/, common/, primitives/, stories/), services, lib, hooks,
                  config, env, styles (theme), fonts, assets
  storybook/      extra stories
e2e/              Playwright tests
scripts/          translations manager
.storybook/       Storybook config and design-token stories
```

## Commands

Node 22+ (`.nvmrc`), pnpm. Copy `.env.example` to `.env` first.

```bash
pnpm install
pnpm dev                    # http://localhost:3001
pnpm build && pnpm start
pnpm typecheck
pnpm lint
pnpm test:ci
pnpm e2e
pnpm storybook              # :6006
pnpm translations           # extract + compile react-intl messages
pnpm generate:api-types     # OpenAPI -> api-types.ts (never hand-edit)
```

## Rules agents get wrong

1. **Imports.** Use the `@/` alias (`@/shared/...` is `src/shared/...`). FSD layering: `app > views > widgets > features > entities > shared`; a layer imports only from layers below it, slices on the same layer never import each other, and every slice exposes its API via `index.ts`.
2. **Web only.** There is no React Native code; do not add `.web.tsx` / `.native.tsx` suffixes.
3. **Styling.** Tailwind `className` with tokens from `src/shared/styles`. No inline styles or ad-hoc colours.
4. **API.** Endpoints go in a slice's `api/` segment and use the shared `client` from `shared/services/api`. Never edit `api-types.ts`.
5. **Text.** All user-facing strings go through react-intl with extracted messages.
6. **Generated files** are off limits: `api-types.ts`, compiled translations.
7. **New shared component** = one file in `shared/components/ui` or `common`, imported by its deep path (there is no barrel `index.ts`), plus a story in `shared/components/stories`.

## Specs and planning

Product description, specs and plans live in `../finora-specs` (BMad Method). Read the spec of a story before implementing it; a pull request names the spec it implements. Code is written only after the spec is approved; small fixes that change no behaviour need no spec.

## Where to read more

| Area                                   | Skill                           |
| -------------------------------------- | ------------------------------- |
| FSD structure, slices, segments        | `fe-architecture`               |
| TypeScript / React style               | `fe-coding-standards`           |
| REST API client, codegen, auth tokens  | `fe-api` (+ `references/auth.md`) |
| Tailwind tokens, icons, fonts          | `fe-ui-styling`                 |
| Forms                                  | `fe-forms`                      |
| Internationalisation                   | `fe-intl`                       |
| Figma to code                          | `fe-figma-to-code`              |
