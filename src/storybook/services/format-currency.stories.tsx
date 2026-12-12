import type { Meta, StoryObj } from '@storybook/react'

import { formatCurrency } from '@/shared/services/formatters/format-currency'

/**
 * The formatCurrency service provides robust internationalization utilities for currency formatting.
 * It leverages the Intl.NumberFormat API to ensure accurate and locale-aware currency displays.
 *
 * Key features:
 * - Supports multiple currency formats (USD, EUR, JPY, etc.)
 * - Handles different locales (en-US, de-DE, etc.)
 * - Configurable decimal places and grouping
 * - Automatic symbol placement based on locale
 */
const meta = {
  title: 'services/Format Currency',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const CurrencyFormatExample = () => {
  const examples = [
    { value: 1234.5678, options: undefined },
    { value: 1234.5678, options: { currency: 'EUR' } },
    { value: 1234.5678, options: { currency: 'JPY' } },
    { value: 1234.5678, locale: 'de-DE', options: { currency: 'EUR' } },
  ]

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold">Currency Format Examples</h3>
      {examples.map((example, index) => (
        <div key={index} className="space-y-1">
          <p>Input: {example.value}</p>
          <p>Options: {JSON.stringify(example.options ?? {})}</p>
          <p>Locale: {example.locale ?? 'en-US'}</p>
          <p>Output: {formatCurrency(example.value, example.options, example.locale)}</p>
          <hr />
        </div>
      ))}
    </div>
  )
}

/**
 * Shows how to format monetary values with different currency symbols and locales.
 * Essential for displaying prices and financial information.
 */
export const CurrencyFormat: Story = {
  render: () => <CurrencyFormatExample />,
}
