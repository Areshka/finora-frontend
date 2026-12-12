import type { Meta, StoryObj } from '@storybook/react'

import { formatNumber } from '@/shared/services/formatters/format-number'

/**
 * The formatNumber service provides robust number formatting capabilities using the Intl.NumberFormat API.
 * Key features:
 * - Locale-aware number formatting
 * - Configurable decimal places
 * - Support for different number systems and notations
 * - Handles currency and unit formatting
 */
const meta = {
  title: 'services/Format Number',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const NumberFormatExample = () => {
  const examples = [
    { value: 1234.5678, options: undefined },
    { value: 1234.5678, options: undefined },
    { value: 1234.5678, options: { minimumFractionDigits: 2 } },
    { value: 1234.5678, options: { maximumFractionDigits: 3 } },
    { value: 1234.5678, locale: 'de-DE' },
  ]

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold">Number Format Examples</h3>
      {examples.map((example, index) => (
        <div key={index} className="space-y-1">
          <p>Input: {example.value}</p>
          <p>Options: {JSON.stringify(example.options ?? {})}</p>
          <p>Locale: {example.locale ?? 'en-US'}</p>
          <p>Output: {formatNumber(example.value, example.options, example.locale)}</p>
          <hr />
        </div>
      ))}
    </div>
  )
}

/**
 * Demonstrates various number formatting options using different locales and configurations.
 * Useful for displaying numerical values in a user-friendly format.
 */
export const NumberFormat: Story = {
  render: () => <NumberFormatExample />,
}
