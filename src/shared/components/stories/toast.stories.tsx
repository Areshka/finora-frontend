import type { Meta, StoryObj } from '@storybook/react'

import { Box } from '@/shared/components/primitives/box'
import { Toast } from '@/shared/components/ui/toast'

/**
 * Presentational toast card. For the live toast() API and host, see ui/Toaster.
 */
const meta: Meta<typeof Toast> = {
  title: 'ui/Toast',
  component: Toast,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'success', 'error', 'warning', 'info'],
    },
  },
  args: {
    description: 'Your message has been sent.',
    onClose: () => {},
  },
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7516-6559&m=dev',
    },
  },
  decorators: [
    (Story) => (
      <Box className="flex items-center justify-center p-4">
        <Story />
      </Box>
    ),
  ],
}

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the toast.
 */
export const Default: Story = {}

/**
 * Use the `title` prop to provide a title for the toast.
 */
export const WithTitle: Story = {
  args: {
    title: 'Uh oh! Something went wrong.',
    description: 'There was a problem with your request.',
  },
}

/**
 * Use the `action` prop to provide an action for the toast.
 */
export const WithAction: Story = {
  args: {
    title: 'Uh oh! Something went wrong.',
    description: 'There was a problem with your request.',
    action: {
      label: 'Try again',
      onClick: () => {},
    },
  },
}

/**
 * Use the `error` variant to indicate a destructive action.
 */
export const Error: Story = {
  args: {
    variant: 'error',
    title: 'Uh oh! Something went wrong.',
    description: 'There was a problem with your request.',
    action: {
      label: 'Try again',
      onClick: () => {},
    },
  },
}

/**
 * Use the `success` variant to indicate a successful action.
 */
export const Success: Story = {
  args: {
    variant: 'success',
    title: 'Success',
    description: 'Your message has been sent.',
  },
}

/**
 * Use the `warning` variant to indicate a warning.
 */
export const Warning: Story = {
  args: {
    variant: 'warning',
    title: 'Warning',
    description: 'Your message has been sent.',
  },
}

/**
 * Use the `info` variant to indicate an informational message.
 */
export const Info: Story = {
  args: {
    variant: 'info',
    title: 'Info',
    description: 'Your message has been sent.',
  },
}
