import type { Meta, StoryObj } from '@storybook/react'

import { PendingContent, PendingRegion } from '../common/pending-region'

const meta: Meta<typeof PendingRegion> = {
  title: 'Common/PendingRegion',
  component: PendingRegion,
}

export default meta

type Story = StoryObj<typeof PendingRegion>

export const Default: Story = {
  render: () => (
    <PendingRegion>
      <PendingContent>The content of a page</PendingContent>
    </PendingRegion>
  ),
}
