---
name: fe-forms
description: Form standards (react-hook-form + zod): model/form.ts hooks, ui/<slice>-form.tsx components, schema/types/defaults, submission and backend mapping, error and loading handling, null safety. Use when building or changing any form in features.
---

# Form Standards (Auth Feature)

Use these rules for all auth feature forms. Keep alignment with backend contracts.

## Architecture & Naming

- Keep FSD layout: `model/form.ts` for logic, `ui/<slice>-form.tsx` for UI. Export the hook as `use<SliceName>Form` and the UI component as `<SliceName>Form`.
- Use React Hook Form + Zod; colocate schema, types, default values, and submit handlers inside `model/form.ts`.
- Group imports: external → shared libs → feature libs. Avoid circular deps with other auth slices.

## Schema, Types, Defaults

- Define `SliceFormSchema = z.object({...})` and `export type SliceFormValues = z.infer<typeof SliceFormSchema>`.
- Allow nullable types when data can come from backend as `null`, especially for update flows. Use `z.number().nullable()`, `z.boolean().nullable()`, `z.string().nullable()` where appropriate.
- Derive `DefaultValues` via `WithNullable<SliceFormValues>` or explicit nullable fields. Keep a `DEFAULT_FORM_VALUES` constant filled with empty/null values.
- When pre-filling from backend, map API response to defaults, preserving `null` (`value ?? null`) and filling missing fields from `DEFAULT_FORM_VALUES`.

## Form Setup

- Initialize form with `useForm<DefaultValues, never, SliceFormValues>`, passing a `zodResolver` cast to `Resolver` when defaults are nullable.
- Expose `form`, `handleSubmit`, and loading flags. For multi-action submit (draft/continue), track separate loading booleans similar to `isDraftSubmitting` / `isContinueSubmitting`.
- Use `form.formState.isValid` (or specific flags) for button disabled logic; avoid manual validation toggles.

## Submission & Backend Mapping

- Always create a mapper from form values to API body. Strip empties: use `value ?? undefined` to avoid sending null/empty strings when the API expects omission.
- Include required auth headers/params inside the submit handler (e.g., `Authorization` token, resource `id`). Do not read tokens from global state inside hooks unless specified—accept them via props.
- For update flows, send the `id` and allow partial updates; default to empty string only when API requires non-nullable path params.
- Keep submit handler inside a `form.handleSubmit(async (values) => { ... })` block. Wrap mutations in `try/catch`. Create the error handler with `const handleFormError = useHandleFormError(form.setError)` from `@/shared/services/error`, then call `handleFormError(error)` in `catch`.
- After success, call `form.reset(values)` to keep current values as defaults; use `startTransition` for navigation or callbacks.

## Error & Loading Handling

- Derive loading state from `formState.isSubmitting` plus any `useTransition` flag; expose a combined `isPending`/`isSubmitting`.
- In `catch`, reset only the loading flags you set; do not swallow errors—pass them to the handler from `useHandleFormError`.
- Show validation errors with `<FormMessage />` and avoid custom inline error elements unless required.

## UI Layer

- Use shadcn form primitives: `<Form>`, `<FormField>`, `<FormItem>`, `<FormLabel>`, `<FormControl>`, `<FormMessage>`.
- Pass `control={form.control}` and use the provided `field` spread (`{...field}`) or explicit handlers for components without full spread support.
- Keep fields concise; extract complex fields (>20 LOC or with extra logic) into separate components colocated with the form UI.
- Buttons: disable on pending state; label actions clearly (e.g., "Save draft", "Continue").
- For submit wiring, always wrap fields in `FormContainer` and trigger submit via `FormSubmitTrigger` (do not bind submit to button directly).

## Data Handling & Null Safety

- Treat API data as nullable. When mapping defaults or payloads, use nullish coalescing (`?? null` / `?? undefined`) rather than falsy checks.
- Avoid implicit string-number conversions; explicitly coerce if the UI component returns strings for numeric inputs.
- For boolean/checkbox fields, handle tri-state (`boolean | null`) when backend can return `null`.
