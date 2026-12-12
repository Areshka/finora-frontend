import type { Meta, StoryObj } from '@storybook/react'

import { Loader } from '@/shared/components/ui/loader'

/**
 * Renders an accessible label associated with controls.
 */
const meta = {
  title: 'ui/Loader',
  component: Loader,
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: { type: 'text' },
    },
  },
  args: {},
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Loader>

export default meta

type Story = StoryObj<typeof Loader>

/**
 * The default form of the label.
 */
export const Default: Story = {}
