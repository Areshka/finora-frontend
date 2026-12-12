import type { Meta, StoryObj } from '@storybook/react'
import { AlertCircleIcon, TerminalIcon } from 'lucide-react'

import { Alert, AlertDescription, AlertTitle } from '@/shared/components/ui/alert'
import { Box } from '@/shared/components/primitives/box'
import { Icon } from '@/shared/components/primitives/icon'

/**
 * Displays a callout for user attention.
 */
const meta: Meta<typeof Alert> = {
  title: 'ui/Alert',
  component: Alert,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive'],
    },
  },
  args: {
    variant: 'default',
  },
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <Box className="w-full max-w-md">
        <Story />
      </Box>
    ),
  ],
  render: (args) => (
    <Alert {...args} icon={<Icon as={TerminalIcon} className="size-4" />}>
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>You can add components to your app using the cli.</AlertDescription>
    </Alert>
  ),
}

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the alert.
 */
export const Default: Story = {}

/**
 * Use the `destructive` variant for errors that need attention.
 */
export const Destructive: Story = {
  args: {
    variant: 'destructive',
  },
  render: (args) => (
    <Alert {...args} icon={<Icon as={AlertCircleIcon} className="size-4" />}>
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>Your session has expired. Please log in again.</AlertDescription>
    </Alert>
  ),
}
