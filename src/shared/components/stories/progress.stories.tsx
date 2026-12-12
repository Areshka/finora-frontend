import type { Meta, StoryObj } from '@storybook/react'

import { Progress } from '@/shared/components/ui/progress'

/**
 * Displays an indicator showing the completion progress of a task, typically
 * displayed as a progress bar.
 */
const meta = {
  title: 'ui/Progress',
  component: Progress,
  tags: ['autodocs'],
  argTypes: {},
  args: {
    value: 30,
    max: 100,
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7531-4326&m=dev',
    },
  },
} satisfies Meta<typeof Progress>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the progress.
 */
export const Default: Story = {}

/**
 * When the progress is indeterminate.
 */
export const Indeterminate: Story = {
  args: {
    value: undefined,
  },
}

/**
 * When the progress is completed.
 */
export const Completed: Story = {
  args: {
    value: 100,
  },
}
