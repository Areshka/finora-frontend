import { MINIMAL_VIEWPORTS } from 'storybook/viewport'
import type { Meta, StoryObj } from '@storybook/react'

import { AccountLayout } from '@/widgets/layouts/account'

/**
 * AccountLayout component provides a specialized layout structure for authentication-related pages.
 * It creates a focused environment for login, registration, and other auth-related operations
 * with minimalistic design and clear user flow.
 */
const meta: Meta<typeof AccountLayout> = {
  title: 'layouts/Account Layout',
  component: AccountLayout,
  tags: ['autodocs'],
  args: {
    children: (
      <div className="w-full min-h-[300px] h-full">
        <h1 className="text-h3-normal">Account Layout</h1>
      </div>
    ),
  },
  parameters: {
    viewport: {
      options: MINIMAL_VIEWPORTS,
    },
  },
  render: (args) => <AccountLayout {...args} />,
} satisfies Meta<typeof AccountLayout>

export default meta

type Story = StoryObj<typeof meta>

/**
 * Desktop version of the AccountLayout
 * Presents authentication forms in a centered, well-spaced layout
 * optimized for desktop viewing
 */
export const Desktop: Story = {}

/**
 * Mobile version of the AccountLayout
 * Provides a compact, touch-friendly interface for authentication
 * forms on mobile devices
 */
export const Mobile: Story = {
  globals: {
    viewport: { value: 'mobile1', isRotated: false },
  },
}
