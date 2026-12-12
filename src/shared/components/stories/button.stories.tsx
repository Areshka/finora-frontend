import type { Meta, StoryObj } from '@storybook/react'
import { ArrowRight, Mail } from 'lucide-react'

import { Button } from '@/shared/components/ui/button'
import { Icon } from '@/shared/components/primitives/icon'

/**
 * Displays a button or a component that looks like a button.
 */
const meta = {
  title: 'ui/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
    },
  },
  args: {
    variant: 'primary',
    size: 'md',
    children: 'Button',
  },
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7511-6595&m=dev',
    },
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the button, used for primary actions and commands.
 */
export const Default: Story = {}

/**
 * Use the `outline` button to reduce emphasis on secondary actions, such as
 * canceling or dismissing a dialog.
 */
export const Outline: Story = {
  args: {
    variant: 'outline',
  },
}

/**
 * Use the `ghost` button is minimalistic and subtle, for less intrusive
 * actions.
 */
export const Ghost: Story = {
  args: {
    variant: 'ghost',
  },
}

/**
 * Use the `secondary` button to call for less emphasized actions, styled to
 * complement the primary button while being less conspicuous.
 */
export const Secondary: Story = {
  args: {
    variant: 'secondary',
  },
}

/**
 * Use the `destructive` button to indicate errors, alerts, or the need for
 * immediate attention.
 */
export const Destructive: Story = {
  args: {
    variant: 'destructive',
  },
}

/**
 * Use the `sm` size for a smaller button, suitable for interfaces needing
 * compact elements without sacrificing usability.
 */
export const Small: Story = {
  args: {
    size: 'sm',
  },
}

/**
 * Use the `lg` size for a larger button, offering better visibility and
 * easier interaction for users.
 */
export const Large: Story = {
  args: {
    size: 'lg',
  },
}

/**
 * Use the `xl` size for a larger button, offering better visibility and
 * easier interaction for users.
 */
export const ExtraLarge: Story = {
  args: {
    size: 'xl',
  },
}

/**
 * Use the "icon" size for a button with only an icon.
 */
export const WithIcon: Story = {
  args: {
    ...Secondary.args,
    size: 'icon',
  },
  render: (args) => (
    <Button {...args}>
      <Icon as={Mail} size={16} />
    </Button>
  ),
}

/**
 * Add the `disabled` prop to prevent interactions with the button.
 */
export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

/**
 * Use the `startIcon` prop to add an icon at the beginning of the button text.
 */
export const WithStartIcon: Story = {
  args: {
    children: 'Send Email',
  },
  render: (args) => <Button startIcon={<Icon as={Mail} size={16} />} {...args} />,
}

/**
 * Use the `endIcon` prop to add an icon at the end of the button text.
 */
export const WithEndIcon: Story = {
  args: {
    children: 'Next Step',
  },
  render: (args) => <Button endIcon={<Icon as={ArrowRight} size={16} />} {...args} />,
}

/**
 * Use both `startIcon` and `endIcon` props to add icons on both sides of the button text.
 */
export const WithBothIcons: Story = {
  args: {
    children: 'Navigate',
  },
  render: (args) => (
    <Button
      startIcon={<Icon as={ArrowRight} size={16} />}
      endIcon={<Icon as={ArrowRight} size={16} />}
      {...args}
    />
  ),
}

/**
 * Use the `loading` prop to show a loading state with a spinner.
 */
export const LoadingState: Story = {
  args: {
    children: 'Processing',
    loading: true,
  },
}

/**
 * Combine `loading` state with icons to show how they interact.
 */
export const LoadingWithIcons: Story = {
  args: {
    children: 'Submitting',
    loading: true,
  },
  render: (args) => (
    <Button
      startIcon={<Icon as={Mail} size={16} />}
      endIcon={<Icon as={ArrowRight} size={16} />}
      {...args}
    />
  ),
}
