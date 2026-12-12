import type { Meta, StoryObj } from '@storybook/react'
import { Heart } from 'lucide-react'

import { Rating } from '@/shared/components/ui/rating'

/**
 * The Rating component provides an intuitive way to display and collect user ratings.
 * It supports both interactive and read-only modes, customizable icons, and various sizes.
 * Perfect for product reviews, feedback forms, and content rating systems.
 */
const meta = {
  title: 'ui/Rating',
  component: Rating,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Rating>

export default meta
type Story = StoryObj<typeof Rating>

/**
 * Interactive rating component with default configuration.
 * Users can click stars to select a rating.
 * Features smooth animations and clear visual feedback.
 */
export const Default: Story = {}

/**
 * Static rating display variant.
 * Ideal for showing aggregate ratings or review scores where user interaction is not needed.
 * Supports decimal values for precise rating display.
 */
export const ReadOnly: Story = {
  args: {
    value: 4.6,
    isReadOnly: true,
  },
}

/**
 * Extended rating scale with 10 stars.
 * Provides more granular rating options when greater precision is needed.
 * Suitable for detailed evaluation systems.
 */
export const MaxStars: Story = {
  args: {
    value: 6,
    maxStars: 10,
  },
}

/**
 * Rating component with custom heart icon.
 * Demonstrates the component's flexibility with different icon choices.
 * Perfect for creating themed or context-specific rating displays.
 */
export const CustomIcon: Story = {
  args: {
    value: 4,
    icon: Heart,
  },
}

/**
 * Large-sized rating component variant.
 * Shows size customization capabilities with heart icons.
 * Useful for creating visual hierarchy or emphasis in the interface.
 */
export const Sizes: Story = {
  args: {
    value: 4,
    icon: Heart,
    size: 'lg',
  },
}
