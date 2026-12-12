import type { Meta, StoryObj } from '@storybook/react'
import { Bold, Italic } from 'lucide-react'

import { Icon } from '@/shared/components/primitives/icon'
import { Toggle } from '@/shared/components/ui/toggle'

/**
 * A two-state button that can be either on or off.
 */
const meta: Meta<typeof Toggle> = {
  title: 'ui/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: { disable: true },
    },
  },
  args: {
    'aria-label': 'Toggle bold',
  },
  render: ({ children, ...args }) => (
    <Toggle {...args}>{children ? children : <Icon as={Bold} size={16} />}</Toggle>
  ),
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7515-3399&m=dev',
    },
  },
}
export default meta

type Story = StoryObj<typeof Toggle>

/**
 * The default form of the toggle.
 */
export const Default: Story = {}

/**
 * Use the `outline` variant for a distinct outline, emphasizing the boundary
 * of the selection circle for clearer visibility
 */
export const Outline: Story = {
  args: {
    variant: 'outline',
    'aria-label': 'Toggle italic',
  },
  render: (args) => (
    <Toggle {...args}>
      <Icon as={Italic} size={16} />
    </Toggle>
  ),
}

/**
 * Use the text element to add a label to the toggle.
 */
export const WithText: Story = {
  render: (args) => (
    <Toggle {...args}>
      <Italic className="me-2 h-4 w-4" />
      Italic
    </Toggle>
  ),
  args: { ...Outline.args },
}

/**
 * Use the `sm` size for a smaller toggle, suitable for interfaces needing
 * compact elements without sacrificing usability.
 */
export const Small: Story = {
  args: {
    size: 'sm',
  },
}

/**
 * Use the `lg` size for a larger toggle, offering better visibility and
 * easier interaction for users.
 */
export const Large: Story = {
  args: {
    size: 'lg',
  },
}

/**
 * Add the `disabled` prop to prevent interactions with the toggle.
 */
export const Disabled: Story = {
  args: {
    disabled: true,
  },
}
