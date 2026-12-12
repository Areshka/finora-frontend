---
name: fe-ui-styling
description: UI standards: Tailwind className with design tokens from src/shared/styles, icons, fonts, shared Box/Text/Icon components. Use when styling any component, writing className, or choosing icons and fonts.
---

# UI Standards

## Design System Base

- Foundation: shadcn/ui (new-york) + our theme in `src/shared/styles` (color tokens, typography, radii, shadows).
- Use the shared primitives/UI library in `@/shared/components/ui` + `common`; extend via cva/variants, avoid one-off inline styles.
- Style with Tailwind `className`; avoid `style` and raw hex — stick to theme tokens (`primary`, `secondary`, `border`, `background`, etc.).

## Primitives vs UI Components

- Primitives live in `@/shared/components/primitives/*`. They are unstyled building blocks that expose core behavior (events, accessibility, linking) without visual opinions.
- UI components live in `@/shared/components/ui/*`. They wrap primitives with design tokens, states, and variants, ready to ship with our default look-and-feel.
- Use UI components when you want the standard styled version; use primitives when you need just the functionality and will apply your own styling/structure.
- Example: `link` in `ui` is the styled link ready for production. `link-base` in `primitives` provides navigation behavior only—pick it if you need to wrap custom content without inheriting default link styles.
- Defaults: use `Box` instead of raw `div`, the shared `Image` primitive instead of `img`, and the shared `Text` primitive for text.
- **Box flex behavior**: `Box` has `flex` and `flex-col` by default. When working with flex layouts, always explicitly specify the direction (`flex-row` or `flex-col`) to avoid unexpected layout behavior.
- **Hard rule**: Whenever you set `flex` or `inline-flex` anywhere (including on `Box`), you **must** also set an explicit direction (`flex-row` or `flex-col`). Do not skip this; every flex container needs a declared direction.

## Tailwind classes

- Theme source: `src/shared/styles/theme.css`.
- Typography: use preset utilities `text-bodyX-*`, `text-hX-*`, `font-heading` / `font-body`; do not set font sizes/weights manually.
- Component variants go through `cva` + `VariantProps`; merge classes via `cn`.
- Dark mode via the `dark` class + tokens, no inline colors.
- Spacing: prefer `gap-*` for layout spacing; avoid `space-x/space-y` or ad-hoc spacing classes when a gap will do.
- Theme token map (from `src/shared/styles/theme.css`) and how to use:
  - Backgrounds/foreground: `bg-background`, `text-foreground`.
  - Surfaces: `bg-card text-card-foreground`, `bg-popover text-popover-foreground`.
  - Borders/inputs: `border-border`, `border-border`.
  - States: `bg-primary text-primary-foreground`, `bg-secondary text-secondary-foreground`, `bg-accent text-accent-foreground`, `bg-destructive text-destructive-foreground`; use `hover`/`active` variants (`-hover`, `-pressed`) instead of custom hex.
  - Semantic: `bg-info text-info-foreground border-info-border`, same for `success`, `warning`, `error`.
  - Outline helpers: `bg-outline-hover`, `bg-outline-pressed` for neutral hover/press.
  - Typography: `font-heading` for headings, `font-body` for body; size/weight via `text-hX-*`, `text-bodyX-*` utilities.
  - Radii: `rounded-theme-sm | -md | -lg`; shadows: `shadow`, `shadow-sm|md|lg|xl|2xl`.
  - Layout sizing tokens: `w-11/h-11` (44px), `w-18/h-18` (72px) where consistent sizing is needed.

## Icons

- Single library: Lucide (`lucide-react`).
- Always render icons through the shared `Icon` component (`@/shared/components/primitives/icon`) so `className` maps to size and color. Keep `h-4 w-4 text-foreground`. Do not switch icon call sites to Uniwind `accent-*` or `colorClassName`.
- Size and color via Tailwind utilities (`h-4 w-4 text-foreground`, etc.) or `size`/`color` props; do not inline hex values.
- For buttons/interactive elements use `startIcon` / `endIcon` slots; wrap in `Box` if spacing is needed.

## Fonts

- Brand fonts: for headings (`--font-family-heading`) and for body (`--font-family-body`), connected via `next/font` in `src/shared/fonts/fonts.ts`.
- Use the shared `Text` component (`@/shared/components/ui/text`) where applicable to get preset variants/weights and proper HTML tags; prefer it over raw class stacks.
- Use `font-heading` / `font-body` and text tokens instead of manual `font-family` or numeric sizes.
- Base size is set in `globals.css`; do not override `html/body` locally—use classes.

## Class name rules

- Color comes from semantic tokens (`text-foreground`, `bg-background`). Those tokens already switch with the theme. Do not add a parallel `dark:` color utility for the same property.
- Class names are complete string literals. Do not build them with interpolation (`bg-${color}-500`).
- Screens use `className` on shared components.
- Units: keep token values in px (for example `10px`).
- Flex: set `flex-row`/`flex-col` explicitly. Note: `Box` component defaults to `flex flex-col`, so always specify direction explicitly when using flex layouts.
- Merge overlapping utilities with `cn`.
