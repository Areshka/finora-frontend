---
name: fe-intl
description: Internationalisation with react-intl: locale configuration, message extraction and compilation, message ids, formatting, pluralisation, dictionaries. Use when adding user-facing text, translations, or locale-aware formatting.
---

# Internationalization & Localization

Follow these patterns for internationalization using react-intl and the established localization system. Dictionaries and translation scripts live in `src/application/locales` and `scripts/translations-manager.cjs`.

## Localization Setup

### Locale Configuration

The project uses react-intl with two languages:

- Ukrainian (`uk`) - default locale (`defaultLocale` in `src/shared/services/intl/i18n.config.ts`; browser language detection is off)
- English (`en`)
- Locale files live in `src/application/locales/`

### Locale File Structure

```
src/application/locales/
├── en/
│   ├── en.json
│   └── diff.json
├── uk/
│   ├── uk.json
│   └── diff.json
└── defaultMessages.json
```

## Translation Management

### Message Extraction

Use the configured script for translation management:

```bash
pnpm translations           # extract, compile and merge into en/uk
```

### Message Format

Follow the formatjs pattern for message IDs:

```json
{
  "common.save": "Save",
  "common.cancel": "Cancel",
  "auth.login.title": "Welcome Back",
  "auth.login.subtitle": "Sign in to your account",
  "workout.program.difficulty.{level}": "Difficulty: {level}",
  "workout.exercise.sets": "{count, plural, one {# set} other {# sets}}"
}
```

## Component Integration

### Which one to use

- **Default: `FormattedMessage`**, for any text that is rendered as content (inside JSX).
- **`useIntl().formatMessage`** only where a component cannot be rendered: props that take a string (`placeholder`, `title`, `alt`, a button's `label`), accessibility attributes (`aria-label`, `aria-description`), text passed to a function (toasts, `document.title`, validation messages), and anywhere else a plain string is required.
- Always give a `defaultMessage` with the `id`, so extraction (`pnpm translations`) picks the message up.
- Import `FormattedMessage` from `@/shared/components/intl` (a client re-export), never straight from `react-intl`.

### Content: `FormattedMessage`

```tsx
import { FormattedMessage } from '@/shared/components/intl'

const Component = () => (
  <Text>
    <FormattedMessage id="common.save" defaultMessage="Save" />
  </Text>
)
```

### Translation with Variables

```tsx
const Component = ({ userName, itemCount }) => (
  <Text>
    <FormattedMessage
      id="user.welcome"
      defaultMessage="Welcome, {name}! You have {count, plural, one {# item} other {# items}}"
      values={{ name: userName, count: itemCount }}
    />
  </Text>
)
```

### Rich Text Formatting

```tsx
const Component = () => (
  <Text>
    <FormattedMessage
      id="auth.terms"
      defaultMessage="I accept the <terms>terms</terms>"
      values={{
        terms: (chunks) => <span className="underline">{chunks}</span>,
      }}
    />
  </Text>
)
```

### Props, accessibility and plain strings: `useIntl`

```tsx
import { useIntl } from 'react-intl'

const Component = () => {
  const intl = useIntl()

  return (
    <Input
      placeholder={intl.formatMessage({ id: 'search.placeholder', defaultMessage: 'Search' })}
      aria-label={intl.formatMessage({ id: 'search.label', defaultMessage: 'Search operations' })}
    />
  )
}
```

## Date & Time Formatting

### Date Formatting

```typescript
import { useIntl } from 'react-intl'

const Component = ({ date }) => {
  const intl = useIntl()

  return (
    <Text>
      {intl.formatDate(date, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })}
    </Text>
  )
}
```

### Time Formatting

```typescript
const Component = ({ time }) => {
  const intl = useIntl()

  return (
    <Text>
      {intl.formatTime(time, {
        hour: '2-digit',
        minute: '2-digit',
      })}
    </Text>
  )
}
```

### Relative Time

```typescript
const Component = ({ date }) => {
  const intl = useIntl()

  return (
    <Text>
      {intl.formatRelativeTime(date, {
        numeric: 'auto',
      })}
    </Text>
  )
}
```

## Number Formatting

### Currency Formatting

```typescript
const Component = ({ amount, currency = 'USD' }) => {
  const intl = useIntl()

  return (
    <Text>
      {intl.formatNumber(amount, {
        style: 'currency',
        currency,
      })}
    </Text>
  )
}
```

### Number Formatting

```typescript
const Component = ({ count }) => {
  const intl = useIntl()

  return (
    <Text>
      {intl.formatNumber(count, {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      })}
    </Text>
  )
}
```

## Pluralization

### Simple Pluralization

```typescript
const Component = ({ count }) => {
  const intl = useIntl()

  return (
    <Text>
      {intl.formatMessage(
        { id: 'workout.exercises' },
        { count }
      )}
    </Text>
  )
}
```

### Complex Pluralization

```json
{
  "workout.exercises": "{count, plural, =0 {No exercises} =1 {One exercise} other {# exercises}}"
}
```

## Provider Setup

### IntlProvider Configuration

```typescript
import { IntlProvider } from 'react-intl'
import { useIntl } from '@/shared/services/intl'

const App = () => {
  const { locale, messages } = useIntl()

  return (
    <IntlProvider
      locale={locale}
      messages={messages}
      defaultLocale="en"
    >
      <AppContent />
    </IntlProvider>
  )
}
```

## Best Practices

### Message ID Naming

- Use dot notation for hierarchical organization
- Use descriptive, semantic names
- Group related messages by feature
- Use consistent naming patterns

### MANDATORY

- **ALWAYS** use `intl.formatMessage({ id: 'key', defaultMessage: 'text' })` pattern
- **NEVER** use `intl.formatMessage({ id: 'key' })` without defaultMessage
- **NEVER** manually edit translation files (en.json, uk.json)
- **ALWAYS** regenerate translations with `pnpm translations`
- Use hierarchical IDs: `feature.section.element` (e.g., `welcome.title`, `login.emailLabel`)
- Message IDs must be static string literals; no dynamic concatenation or variables. Only two options: inline `intl.formatMessage` with a literal ID/defaultMessage, or `defineMessages` with literal IDs/defaultMessages.

### defineMessages: when and why

- Use `defineMessages` from `react-intl` for any reusable or grouped message set (features/entities/shared libs) to keep a single source of truth and enable extraction.
- Inline `intl.formatMessage` is fine for one-off literals that are scoped to a small component.
- Avoid ad-hoc plain objects of keys/strings; they are not detected by extraction and lose type safety/defaultMessage enforcement.
- Purpose: consistent IDs, guaranteed `defaultMessage`, safer refactors, and reliable translation extraction.

### defineMessages examples

```typescript
import { defineMessages } from 'react-intl'

export const messages = defineMessages({
  loginTitle: {
    id: 'auth.login.title',
    defaultMessage: 'Welcome Back',
  },
  loginSubtitle: {
    id: 'auth.login.subtitle',
    defaultMessage: 'Sign in to your account',
  },
  programDifficulty: {
    id: 'workout.program.difficulty',
    defaultMessage: 'Difficulty: {level}',
  },
})
```

### Performance Considerations

- Use message extraction to avoid runtime errors
- Implement proper loading states for translations
- Cache translated content when appropriate
- Use lazy loading for large translation files
