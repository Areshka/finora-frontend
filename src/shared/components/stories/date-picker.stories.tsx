import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'

import { DatePicker } from '@/shared/components/ui/date-picker'

/**
 * A day chosen in a calendar popover. The value is a day as `YYYY-MM-DD`.
 */
const meta = {
  title: 'ui/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  args: {
    value: '2026-12-10',
    min: '2000-01-01',
    max: '2100-12-31',
    onChange: () => undefined,
  },
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof DatePicker>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the date picker.
 */
export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value)

    return (
      <div className="w-64">
        <DatePicker {...args} value={value} onChange={setValue} />
      </div>
    )
  },
}
