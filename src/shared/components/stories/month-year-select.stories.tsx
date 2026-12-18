import type { Meta, StoryObj } from '@storybook/react'

import { MonthYearSelect } from '../common/month-year-select'

const meta: Meta<typeof MonthYearSelect> = {
  title: 'Common/MonthYearSelect',
  component: MonthYearSelect,
  args: { value: '2026-12', onChange: () => {} },
}

export default meta

type Story = StoryObj<typeof MonthYearSelect>

export const Default: Story = {}
