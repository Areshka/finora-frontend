import type { Meta, StoryObj } from '@storybook/react'
import { FolderCode } from 'lucide-react'

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/shared/components/ui/empty'
import { Button } from '@/shared/components/ui/button'
import { Box } from '@/shared/components/primitives/box'
import { Icon } from '@/shared/components/primitives/icon'
import { cn } from '@/shared/lib/utils'

/**
 * Compound empty placeholder: media, title, description, and optional actions.
 */
const meta = {
  title: 'ui/Empty',
  component: Empty,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  render: ({ className, ...args }) => (
    <Empty {...args} className={cn('min-w-[320px]', className)}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon as={FolderCode} className="size-6" />
        </EmptyMedia>
        <EmptyTitle>No Projects Yet</EmptyTitle>
        <EmptyDescription>
          You haven&apos;t created any projects yet. Get started by creating your first project.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Box className="flex flex-row gap-2">
          <Button>Create Project</Button>
          <Button variant="outline">Import Project</Button>
        </Box>
      </EmptyContent>
    </Empty>
  ),
} satisfies Meta<typeof Empty>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Outline: Story = {
  args: {
    className: 'border border-dashed',
  },
}

export const Background: Story = {
  args: {
    className: 'bg-muted',
  },
}
