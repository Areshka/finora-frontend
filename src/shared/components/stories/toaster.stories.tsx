import type { Meta, StoryObj } from '@storybook/react'

import { Box } from '@/shared/components/primitives/box'
import { Button } from '@/shared/components/ui/button'
import { toast, Toaster, type ToastOptions } from '@/shared/components/ui/toaster'

/**
 * Host for the toast() API. Mount once in the app layout.
 * Presentational variants of the card live under ui/Toast.
 */
const meta = {
  title: 'ui/Toaster',
  component: Toaster,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7516-6559&m=dev',
    },
  },
  render: (args) => (
    <Box className="flex min-h-48 flex-col items-center justify-center gap-3">
      <Button
        onClick={() => {
          toast(args as ToastOptions)
        }}
      >
        Show Toast
      </Button>
      <Toaster />
    </Box>
  ),
} satisfies Meta<typeof Toaster>

export default meta

type Story = Omit<StoryObj<typeof meta>, 'args'> & {
  args: ToastOptions
}

/**
 * The default form of the toast.
 */
export const Default: Story = {
  args: {
    description: 'Your message has been sent.',
  },
}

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
