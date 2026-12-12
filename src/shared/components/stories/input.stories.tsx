import type { Meta, StoryObj } from '@storybook/react'
import { Search, X } from 'lucide-react'

import { Input } from '@/shared/components/ui/input'
import { Box } from '@/shared/components/primitives/box'
import { Label } from '@/shared/components/ui/label'
import { HelperText } from '@/shared/components/ui/helper-text'
import { TextBase } from '@/shared/components/primitives/text-base'
import { Button } from '../ui/button'
import { Icon } from '../primitives/icon'

/**
 * Displays a form input field or a component that looks like an input field.
 */
const meta = {
  title: 'ui/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {},
  args: {
    className: 'w-96',
    placeholder: 'Email',
    disabled: false,
  },
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7512-7087&m=dev',
    },
  },
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the input field.
 */
export const Default: Story = {}

/**
 * The default form of the input field.
 */
export const Small: Story = {
  args: {
    size: 'sm',
  },
}

/**
 * Use the `disabled` prop to make the input non-interactive and appears faded,
 * indicating that input is not currently accepted.
 */
export const Disabled: Story = {
  args: { disabled: true },
}

/**
 * Use the `Label` component to includes a clear, descriptive label above or
 * alongside the input area to guide users.
 */
export const WithLabel: Story = {
  render: (args) => (
    <Box className="flex flex-col gap-1.5">
      <Label htmlFor="email">{args.placeholder}</Label>
      <Input {...args} id="email" />
    </Box>
  ),
}

/**
 * Use a text element below the input field to provide additional instructions
 * or information to users.
 */
export const WithHelperText: Story = {
  render: (args) => (
    <Box className="flex flex-col gap-1.5">
      <Label htmlFor="email-2">{args.placeholder}</Label>
      <Input {...args} id="email-2" />
      <HelperText>Enter your email address.</HelperText>
    </Box>
  ),
}

/**
 * Use the `Button` component to indicate that the input field can be submitted
 * or used to trigger an action.
 */
export const WithButton: Story = {
  render: (args) => (
    <Box className="flex flex-col gap-2">
      <Input {...args} />
      <Button>
        <TextBase>Subscribe</TextBase>
      </Button>
    </Box>
  ),
}

/**
 * Displays an input field with error state styling.
 * Use this variation when you need to show validation errors.
 */
export const WithError: Story = {
  args: {
    'aria-invalid': true,
  },
  render: (args) => <Input {...args} id="email-2" />,
}

/**
 * Demonstrates an input field with both start and end icons.
 */
export const WithIcons: Story = {
  args: {
    placeholder: 'Search...',
  },
  render: (args) => (
    <Input
      startIcon={<Icon as={Search} size={16} />}
      endIcon={<Icon as={X} size={16} />}
      {...args}
    />
  ),
}
