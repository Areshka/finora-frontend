import type { Meta, StoryObj } from '@storybook/react'

import {
  CoinsIllustration,
  PieIllustration,
  ProfileIllustration,
  UploadIllustration,
} from '@/shared/components/common/illustrations'
import { PageBanner } from '@/shared/components/common/page-banner'

/**
 * Bright page header with a gradient, colour glows and one of the decorative illustrations.
 */
const meta = {
  title: 'common/PageBanner',
  component: PageBanner,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: {
    title: 'Dashboard',
    description: 'Income, expenses and what is left this month',
  },
} satisfies Meta<typeof PageBanner>

export default meta
type Story = StoryObj<typeof meta>

export const Pie: Story = { args: { illustration: <PieIllustration className="h-auto w-full" /> } }
export const Upload: Story = {
  args: { illustration: <UploadIllustration className="h-auto w-full" /> },
}
export const Profile: Story = {
  args: { illustration: <ProfileIllustration className="h-auto w-full" /> },
}
export const Coins: Story = {
  args: { illustration: <CoinsIllustration className="h-auto w-full" /> },
}
