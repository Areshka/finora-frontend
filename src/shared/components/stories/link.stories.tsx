import type { Meta, StoryObj } from '@storybook/react'

import { Link } from '@/shared/components/ui/link'

const meta = {
  title: 'ui/Link',
  component: Link,
  args: { href: { pathname: '/about' } },
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7511-6688&m=dev',
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Link>

export default meta
type Story = StoryObj<typeof meta>

/**
 *  Link with default styling
 */
export const Default: Story = {
  args: {
    children: 'Primary Link',
  },
}

/**
 *  External link that opens in new tab
 */
export const External: Story = {
  args: {
    href: 'https://google.com',
    children: 'External Link',
  },
}

/**
 *  Link with different text variant
 */
export const WithVariant: Story = {
  args: {
    variant: 'h4',
    children: 'Custom Variant Link',
  },
}

/**
 *  Link with different text weight
 */
export const WithWeight: Story = {
  args: {
    weight: 'bold',
    children: 'Bold Link',
  },
}

/**
 *  Disabled link state
 */
export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Disabled Link',
  },
}

/**
 *  Link with custom className
 */
export const CustomStyle: Story = {
  args: {
    className: 'text-destructive hover:text-destructive-hover',
    children: 'Custom Styled Link',
  },
}
