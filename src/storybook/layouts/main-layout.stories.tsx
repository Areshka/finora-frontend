import type { Meta, StoryObj } from '@storybook/react'
import { MINIMAL_VIEWPORTS } from 'storybook/viewport'

import { NextAuthProvider } from '@/application/providers/next-auth-provider'

import { MainLayout } from '@/widgets/layouts/main'

/**
 * Main Layout component represents the primary layout structure used across the storefront.
 * It provides a consistent page structure with header, main content area, and footer.
 */
const meta: Meta<typeof MainLayout> = {
  title: 'layouts/Main Layout',
  component: MainLayout,
  tags: ['autodocs'],
  args: {
    children: <div className="min-h-[300px] h-full" />,
  },
  parameters: {
    viewport: {
      options: MINIMAL_VIEWPORTS,
    },
  },
  render: (args) => (
    <>
      <style>
        {`
       .sb-show-main.sb-main-padded {
          padding: 0;
          height: 100vh;
          display: flex;
          flex-direction: column;
       }

       #storybook-root {
          display: flex;
          flex-direction: column;
          flex: 1;
       }
     `}
      </style>
      <NextAuthProvider>
        <MainLayout {...args} />
      </NextAuthProvider>
    </>
  ),
} satisfies Meta<typeof MainLayout>

export default meta

type Story = StoryObj<typeof MainLayout>

/**
 * Desktop version of the Main Layout
 * Displays the full-width layout with all navigation elements visible
 */
export const Desktop: Story = {}

/**
 * Mobile version of the Main Layout
 * Adapts the layout for mobile devices with responsive navigation
 * and optimized content display for smaller screens
 */
export const Mobile: Story = {
  globals: {
    viewport: { value: 'mobile1', isRotated: false },
  },
}
