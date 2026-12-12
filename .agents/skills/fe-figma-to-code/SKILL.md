---
name: fe-figma-to-code
description: Transform Figma-generated code into production code using the design system: semantic Box, responsive layout, text variants, shared components, icons, images, final cleanup. Use when implementing a Figma design or converting Figma/MCP output into components.
---

# Figma to Code Transformation Rules

Transform Figma code following these rules in order. Show only the result without descriptions.

## Core Principle

**The main goal is to use existing design system components correctly, not to create new styles.**

- **Most components already exist** in the design system (`@/shared/components/ui`, `@/shared/components/primitives`, `@/shared/components/common`)
- **Focus on:**
  - **Correct component selection** - identify and use the right component from the design system
  - **Proper layout and positioning** - use flex, grid, spacing utilities for positioning elements
  - **Component props configuration** - set correct variants, sizes, and props (not custom styles)
- **Do NOT:**
  - Create custom styles when a component variant exists
  - Add decorative styles (colors, padding, margins, borders) that components already handle
  - Reinvent components that already exist in the design system

**Remember:** Components have built-in styling. Your job is to choose the right component and position it correctly, not to style it from scratch.

## General Rules

- **Remove** unnecessary wrappers inside buttons and links, move classes to button/link element
- **Remove excessive styles from Figma**: Figma exports often include unnecessary style parameters. When using components (Button, Link, Text, etc.), **do not add redundant styles** - these components already have their own styling. Only preserve essential positioning and layout classes, remove decorative styles (colors, padding, margins, borders) that are already handled by the component variants.
- **Static class names.** Emit complete string literals on the shared components. Do not generate dynamic classes (`bg-${color}`).

## Step 1: Semantic Structure

### Use Box with `as` prop

Replace generic `div` elements with `Box` component using semantic `as` prop:

```tsx
// Before
<div className="Section">...</div>
<section className="Article">...</section>

// After
<Box as="section" className="Section">...</Box>
<Box as="article" className="Article">...</Box>
```

**Semantic mapping:**

- Sections → `as="section"`
- Articles → `as="article"`
- Navigation → `as="nav"`
- Headers/Footers → `as="header"` / `as="footer"`
- Lists → `as="ul"` / `as="ol"` with `as="li"` for items
- Forms → `as="form"`, `as="fieldset"`, `as="legend"`

**Important:**

- This is often a section, not full page - be careful with global tags like `h1`
- Ensure proper heading hierarchy (h1 → h2 → h3, no skipping)
- Add accessibility attributes where needed (`aria-label`, `aria-describedby`, `role`)
- Account for display differences (block vs inline) - add Tailwind classes if needed

## Step 2: Responsive Layout

### Containers

Replace `ContainerXl`, `ContainerLg`, `ContainerMd`, `ContainerSm` with:

- `container-2xl`
- `container-xl`
- `container-lg`
- `container-md`
- `container-sm`

They are defined in `src/shared/styles/theme.css` (max width follows the Tailwind `--breakpoint-*` tokens). Remove excessive horizontal padding (handled by container classes). Use a **12-column grid**.

### Grid Application

1. Find row elements that occupy full container width
2. Check if elements can be arranged in 12-column grid
3. Apply `grid` to container, adapt children to grid columns
4. Only fixed-width elements can be exceptions
5. Repeat for every layout element

### Flex Optimization

- Optimize while maintaining original behavior
- All children must obey flex container
- **Review all flex styles from Figma**: Figma may export incorrect flex properties (e.g., `inline-flex` where not needed). **Always review and explicitly specify**:
  - `flex` or `inline-flex` (only when necessary)
  - Direction: `flex-row` or `flex-col` (always required, as `Box` defaults to `flex flex-col`)
  - Remove unnecessary `inline-flex` where regular `flex` or block layout is appropriate
- **Mandatory**: Any time you apply `flex`/`inline-flex`, you must also apply an explicit direction (`flex-row` or `flex-col`). No flex container should be left without a direction.

### Media Elements

- Use `aspect-ratio` utilities: `aspect-video`, `aspect-square`, `aspect-[16/9]`

**Don't:**

- Add responsive text sizes (handled by Text component)
- Change styles not related to positioning

## Step 3: Text Variants

### Apply text variants

Map text classes to `text-[variant]-[weight]` format:

1. **Match variant** using this table:
   - `text-[56px]` → `h1`
   - `text-5xl` → `h2`
   - `text-[40px]` → `h3`
   - `text-[32px]` → `h4`
   - `text-2xl` → `h5`
   - `text-xl` → `body2`
   - `text-lg` → `body3`
   - `text-base` → `body4`
   - `text-sm` → `body5`
   - `text-xs` → `body6`

2. **Extract weight** from `font-[weight]`: normal, medium, semibold, bold

3. **Compose** `text-[variant]-[weight]` and replace original classes

4. **Add** `font-heading` for h1-h5 variants (not element names)

5. **Remove** custom `font-['some text']` fonts

**Fallback:** If no match, maintain original styling. Don't create utilities.

## Step 4: Components

**CRITICAL:** Always prioritize using existing design system components over creating custom styled elements. Components already have all necessary styling - you only need to:

1. Identify the correct component
2. Configure it with proper props (variant, size, etc.)
3. Position it correctly in the layout

### Custom Components

- **FIRST**: Check for existing components in the design system before creating anything custom
- Check `@/shared/components/ui`, `@/shared/components/primitives` and `@/shared/components/common`
- Use existing components **in priority** - they already have all styling built-in
- Use **named imports** for compound components:
  ```tsx
  import { Select, SelectContent, SelectItem } from '@/shared/components/ui/select'
  ```
- Only create custom components if no suitable component exists in the design system

### Text Component

**Use for:** `h1-h6` (tags), `p`, `span`, `b`, `strong`, `em`, `i`, `small`, etc.

**Don't use for:** `<button>` (use Button), `<a>` (use Link)

```tsx
// Before
<h1 className="text-h1-bold font-heading">Title</h1>

// After
<Text variant="h1" weight="bold" as="h1" className="text-foreground">
  Title
</Text>
```

- Set `variant` and `weight` props
- Pass original tag as `as` prop
- Preserve additional classes and color utilities
- **Remove redundant styles**: Do not add padding, margins, or other decorative styles from Figma - the Text component handles typography styling. Only preserve layout/positioning classes if needed.

### Link Component

**Convert:** Elements with class `Link` or `<a>` tags

```tsx
// Before
<a className="Link text-body2-medium">Click</a>

// After
<Link variant="body2" weight="medium" href="/path">Click</Link>
```

- Link has `variant` and `weight` props (built on Text)
- Preserve `href` and link-specific props
- **Remove redundant styles**: Do not add colors, padding, margins, or other decorative styles from Figma - the Link component handles its own styling. Only preserve layout/positioning classes if needed.

### Button Component

**Convert:** Elements with class `Button` or `<button>` tags

**Size mapping:**

- `h-10` → `size="sm"`
- `h-11` → `size="md"` (default)
- `h-12` → `size="lg"`
- `h-14` → `size="xl"`
- square `h-10 w-10` → `size="icon"` / `"icon-rounded"`

**Variant mapping:**

- `bg-primary` → `variant="primary"` (default)
- `bg-secondary` → `variant="secondary"`
- `bg-destructive` → `variant="destructive"`
- `bg-outline`/`border` → `variant="outline"`
- `bg-ghost` → `variant="ghost"`

- **MANDATORY**: Icons MUST be passed via `startIcon`/`endIcon` props, NEVER as children

  ```tsx
  // ❌ WRONG - icon as child
  <Button>
    <Icon as={PlusIcon} />
    Click me
  </Button>

  // ✅ CORRECT - icon in slot
  <Button startIcon={<Icon as={PlusIcon} />}>
    Click me
  </Button>
  ```

- Remove wrapper divs, transfer classes to button
- **Remove redundant styles**: Do not add colors, padding, margins, borders, or other decorative styles from Figma - the Button component handles all styling through its variants and size props. Only preserve layout/positioning classes if absolutely necessary.

### Icons

Use Lucide via `lucide-react` with the shared `Icon` primitive. Do not introduce other icon packages.

```tsx
import { CreditCard } from 'lucide-react'
import { Icon } from '@/shared/components/primitives/icon'
;<Icon as={CreditCard} className="h-4 w-4 text-foreground" />
```

**Fallback:** Leave as-is if no Lucide match

### Images

- Use `Image` component from `@/shared/components/primitives/image`
- Import: `import { Image } from '@/shared/components/primitives/image'`
- Required props: `src`, `alt`
- Optional props: `width`, `height`, `resizeMode`, `fill`
- Use `resizeMode` instead of `object-fit` (e.g., `resizeMode="cover"`)

### Card Components

- **Only apply** if element has `Card` capitalized class

## Step 5: Final Cleanup

- Delete remaining capitalized classes after component replacement
- Ensure compliance with `.agents/skills/fe-ui-styling/SKILL.md`
- Use theme tokens from `src/shared/styles`
