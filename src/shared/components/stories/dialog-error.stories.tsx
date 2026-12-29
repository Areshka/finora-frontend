import type { Meta, StoryObj } from '@storybook/react'

import { DialogError } from '@/shared/components/common/dialog-error'

/**
 * Why the action of a dialog failed. It stays in the dialog, above the buttons.
 */
const meta = {
  title: 'common/DialogError',
  component: DialogError,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: {
    reason: 'failure',
    children: 'Could not delete. Try again',
  },
} satisfies Meta<typeof DialogError>

export default meta
type Story = StoryObj<typeof meta>

export const Failure: Story = {}
export const TooManyRequests: Story = { args: { reason: 'too-many-requests' } }
