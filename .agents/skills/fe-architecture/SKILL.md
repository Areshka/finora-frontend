---
name: fe-architecture
description: Feature-Sliced Design structure of this web app: layers, slices, segments, import/export rules, file naming, environment, storage, Next.js router integration. Use when creating or moving files, adding a slice or segment, or deciding where code lives.
---

## FSD Project Structure

Feature Sliced Design (FSD) is an architectural methodology that organizes code into a hierarchical structure of **layers**, **slices**, and **segments**.

### Core Concepts

**Flow**: `layer => slice => segment`
**Structure**: `layer/slice/segment`

### Layers

Layers are the first level in FSD hierarchy and are standardized across all FSD projects. There are 6 layers (from top to bottom):

- **App** — everything that makes the app run (routing, global styles, providers)
- **Views** — full pages or large parts of a page in nested routing (composition layer)
- **Widgets** — large self-contained chunks of functionality or UI, delivering entire use cases (composition layer)
- **Features** — reusable implementations of entire product features, forms, actions that bring business value
- **Entities** — business entities that the project works with (user, product, etc.)
- **Shared** — reusable functionality detached from business specifics

**Important**: App and Shared layers don't have slices - they consist of segments directly.

#### Layer Structure

```
app/              # Next.js routes (App layer, repo root; re-exports views)
src/
├── application/  # App layer: providers, locales, global types
├── views/        # Views layer (pages composition)
├── widgets/      # Widgets layer (large UI chunks)
├── features/     # Features layer (business features)
├── entities/     # Entities layer (business entities)
└── shared/       # Shared layer (reusable code)
```

#### Shared Layer Structure

Canonical layout of `src/shared/` (every top-level entry on disk):

```
src/shared/
├── assets/       # static assets (images, icons)
├── components/   # shared UI (see tree below)
├── config/       # shared non-env config (media breakpoints, …)
├── env/          # typed env schema
├── fonts/        # next/font setup
├── hooks/        # shared React hooks
├── lib/          # own utilities (deep-merge-objects, is-empty-value, zustand helpers, …)
├── providers/    # shared providers (e.g. react-query)
├── schemas/      # shared Zod / validation schemas
├── services/     # API client, storage, formatters, intl, error handling, …
├── styles/       # Tailwind theme (config.ts, theme.css)
├── tests/        # test helpers and utils
└── types/        # shared TypeScript types
```

Put first-party helpers in `lib/`. There is no `helpers/` or `libs/` folder — do not create one.

```
src/shared/components/
├── ui/           # design-system controls (Button, Input, …) — one file per component, deep-path import
├── common/       # composed / product-facing building blocks (logo, search input, nav link, …)
├── primitives/   # unstyled platform primitives (Box, ButtonBase, TextBase, Slot, …)
├── stories/      # Storybook stories
└── intl.tsx      # FormattedMessage re-export (default for text in JSX; `useIntl` only for props, a11y attributes and plain strings)
```

There is no barrel `components/index.ts`. Import by deep path, e.g. `@/shared/components/ui/button`.

**Component Library Rules:**

- All components are styled with Tailwind `className` and theme tokens from `src/shared/styles`. Engine notes: `.agents/skills/fe-ui-styling/SKILL.md`.
- Styled UI builds on `primitives/`
- Each component has proper TypeScript interfaces
- New `ui/` or `common/` components need a story under `stories/`

### Slices

Slices are the second level in FSD hierarchy. They group code by its meaning for the product, business, or application.

#### Key Rules for Slices:

- Slices cannot use other slices on the same layer
- **Slices cannot contain other slices** - a slice cannot have nested slices inside it
- **Slices contain only segments** - all segments (ui/, api/, model/, etc.) must be at the same level within a slice
- This ensures high cohesion and low coupling
- Slice names are determined by your business domain
- Feature slice names must describe the task (e.g., `createAccount`, `login`)

#### Correct Slice Structure:

✅ **Good**: All segments at the same level within a slice

```
features/create-listing/
├── ui/
│   ├── create-listing-form.tsx
│   └── index.ts
├── api/
│   ├── create-listing.ts
│   └── index.ts
├── model/
│   ├── create-listing-store.ts
│   └── index.ts
└── index.ts
```

❌ **Bad**: Slice inside another slice

```
features/create-listing/
├── ui/
│   └── form/          # ❌ This is a nested slice - NOT ALLOWED
│       ├── ui/
│       └── index.ts
└── index.ts
```

❌ **Bad**: Slice with segments inside a segment of another slice

```
features/create-listing/
├── ui/
│   └── form/          # ❌ This creates a slice inside segment - NOT ALLOWED
│       ├── ui/
│       ├── api/
│       └── index.ts
└── index.ts
```

**Important**: If you need to organize code within a slice, distribute it between segments (ui/, api/, model/, lib/) at the same level, not by creating nested slices.

#### Structural Grouping:

Closely related slices can be grouped in directories, but they maintain isolation:

```
features/auth/
├── login/        # Separate slice
├── sign-up/      # Separate slice
└── forgot-password/  # Separate slice
```

Note: `/features/auth` is NOT a slice - it's just a directory grouping. Each subdirectory (`login/`, `sign-up/`, etc.) is a separate slice with its own segments.

### Segments

Segments are the third level and group code by technical nature. Conventional segment names:

- **ui/** — UI components, date formatters, styles
- **api/** — external API interactions, backend requests
- **model/** — data models, schemas, stores, business logic
- **lib/** — library code needed by other modules in the slice
- **config/** — configuration files, feature flags

**Structure**: Keep segments flat, avoid nesting.

#### Data Flow Direction

- **API → Model → UI**: retrieving, processing, displaying data
- **UI → Model → API**: input, processing, sending data

### Import Rules

- Modules can only import from layers strictly below
- Use only index.ts (public API) from other slices
- No cross-slice imports within the same layer

### Environment

- Use env via `import { env } from '@/shared/env'`; never read `process.env` directly (eslint rule enforces this).
- New variables: add to `shared/env/schema.ts` and expose them in `shared/env/env.ts` (`NEXT_PUBLIC_` prefix for client values).
- `env` is fully typed (`AppEnv`); rely on the typed keys (e.g., `env.APP_URL`, `env.API_URL`, `env.APP_ENV`).

### Storage

- Storage is unified in `@/shared/services/storage`: use `Storage.getItem/setItem/removeItem` and `Storage.getSecureItem/setSecureItem/removeSecureItem` instead of `localStorage` or cookies directly.
- Storage options are controlled via the optional config `{ type: 'localStorage' | 'sessionStorage' | 'cookies', cookieConfig }`; defaults to `localStorage`.
- Add new storage keys only in `shared/services/storage/storage.keys.ts`, then consume them through the storage API to keep typing consistent.

### Global Formatters & Utilities

- Shared formatters live in `shared/services/formatters`: use `formatNumber`, `formatCurrency`, and `formatDate` instead of ad-hoc `Intl.*` calls to keep defaults consistent and centralize locale handling.
- Cross-layer utilities live in `shared/lib` (e.g., `is-of-type`, `deep-merge-objects`, `omit-empty-values`, `context-factory`). Prefer these helpers before adding new ones; place any new generic utility under `shared/lib` with an `index.ts` re-export.

### File Naming Conventions

- Use **kebab-case** for all files: `user-profile.tsx`, `auth-form.ts`
- Use **camelCase** for functions and variables

### Export Rules

#### Public API Rule

- Every slice must have `index.ts` with re-exports
- External modules can only import from `index.ts`
- Use named exports in `src/` folder, avoid default exports

```typescript
// features/auth-form/index.ts
export { Form as AuthForm } from './ui'
export * as authFormModel from './model'
```

#### Import Examples

✅ **Good**: Import from public API

```typescript
import { AuthForm } from '@/features/auth-form'
```

❌ **Bad**: Direct import from internal structure

```typescript
import { AuthForm } from '@/features/auth-form/ui/auth-form'
```

### Next.js App Router Integration

#### Server and client components

- Components are server components by default. Add `'use client'` only where it is needed (state, effects, event handlers, browser APIs, hooks such as `useIntl`, `useSession`, `useRouter`).
- Push `'use client'` as low in the tree as possible: put it on the smallest leaf that needs it (a button, a control, a form), not on a page, a view or a layout. A view that only lays out data and renders children stays on the server and passes data down as props.
- When one small part of a component needs the client, split it into a separate client component and keep the rest on the server, rather than marking the whole file.
- A client component can render server components only when they are passed to it as `children` / props, not imported inside it.
- `FormattedMessage` from `@/shared/components/intl` is already a client re-export, so server components may use it for text without turning client themselves.

- Pages in `app/` folder should re-export from `views/` layer
- Only use Views layer and above in Next.js pages
- Read data on the server: an `async` `page.tsx` takes `params` / `searchParams`, gets the session and the data, and passes them to the view as props (see `app/[locale]/(app)/account/my-account/page.tsx`). Do not use `useQuery` for reading what a page needs on first render; `useMutation` stays for writes.
- Handle route parameters properly:

```tsx
// app/listing/[slug]/page.tsx
import { ListingView } from '@/views/listing'

export interface ListingPageProps {
  params: { slug: string }
}

const ListingPage = ({ params }: ListingPageProps) => {
  return <ListingView slug={params.slug} />
}

export default ListingPage
```

