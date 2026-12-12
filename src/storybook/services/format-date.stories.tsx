import type { Meta, StoryObj } from '@storybook/react'

import { formatDate } from '@/shared/services/formatters/format-date'

/**
 * The formatDate service provides robust date formatting capabilities using the Intl.DateTimeFormat API.
 * Key features:
 * - Locale-aware formatting
 * - Multiple date styles (full, long, numeric)
 * - Customizable date components (year, month, day)
 * - Cross-browser compatibility
 */
const meta = {
  title: 'services/Format Date',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const DateFormatExample = () => {
  const examples = [
    { date: '2023-12-25', options: undefined },
    { date: '2023-12-25', locale: 'de-DE' },
    {
      date: '2023-12-25',
      options: {
        year: 'numeric',
        month: '2-digit',
        day: 'numeric',
      } as const,
    },

    {
      date: '2023-12-25',
      options: { dateStyle: 'full' } as const,
    },
    {
      date: '2023-12-25',
      options: { dateStyle: 'long' } as const,
    },
  ]

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold">Date Format Examples</h3>
      {examples.map((example, index) => (
        <div key={index} className="space-y-1">
          <p>Input: {example.date}</p>
          <p>Options: {JSON.stringify(example.options ?? {})}</p>
          <p>Locale: {example.locale ?? 'en-US'}</p>
          <p>Output: {formatDate(example.date, example.options, example.locale)}</p>
          <hr />
        </div>
      ))}
    </div>
  )
}

/**
 * Illustrates different date formatting options across various locales and styles.
 * Perfect for displaying dates in a culturally appropriate format.
 */
export const DateFormat: Story = {
  render: () => <DateFormatExample />,
}
