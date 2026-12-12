import type { Meta, StoryObj } from '@storybook/react'

import { Box } from '@/shared/components/primitives/box'
import { HelperText } from '@/shared/components/ui/helper-text'
import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'

/**
 * Supporting text shown under a form control.
 */
const meta = {
  title: 'ui/HelperText',
  component: HelperText,
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
    },
  },
  args: {
    children: 'We will never share your email.',
  },
  parameters: {
    layout: 'centered',
  },
  render: (args) => <HelperText {...args} />,
} satisfies Meta<typeof HelperText>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of helper text.
 */
export const Default: Story = {}

/**
 * Helper text under a labelled input.
 */
export const WithInput: Story = {
  render: (args) => (
    <Box className="flex w-80 flex-col gap-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" placeholder="you@example.com" />
      <HelperText {...args} />
    </Box>
  ),
}

/**
 * Error-styled helper text via className.
 */
export const Error: Story = {
  args: {
    children: 'Please enter a valid email address.',
    className: 'text-destructive',
  },
}
