import { MINIMAL_VIEWPORTS } from 'storybook/viewport'
import type { Meta, StoryObj } from '@storybook/react'

import { AuthLayout } from '@/widgets/layouts/auth'

/**
 * Auth Layout component provides a specialized layout structure for authentication-related pages.
 * It creates a focused environment for login, registration, and other auth-related operations
 * with minimalistic design and clear user flow.
 */
const meta = {
  title: 'layouts/Auth Layout',
  component: AuthLayout,
  tags: ['autodocs'],
  args: {
    children: <div className="w-full min-h-[300px] h-full" />,
  },
  parameters: {
    viewport: {
      options: MINIMAL_VIEWPORTS,
    },
  },
  render: (args) => <AuthLayout {...args} />,
} satisfies Meta<typeof AuthLayout>

export default meta

type Story = StoryObj<typeof meta>

/**
 * Desktop version of the Auth Layout
 * Presents authentication forms in a centered, well-spaced layout
 * optimized for desktop viewing
 */
export const Desktop: Story = {}

/**
 * Mobile version of the Auth Layout
 * Provides a compact, touch-friendly interface for authentication
 * forms on mobile devices
 */
export const Mobile: Story = {
  globals: {
    viewport: { value: 'mobile1', isRotated: false },
  },
}
