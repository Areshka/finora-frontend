import type { Meta, StoryObj } from '@storybook/react'

import { Skeleton } from '@/shared/components/ui/skeleton'
import { Box } from '../primitives/box'

/**
 * Use to show a placeholder while content is loading.
 */
const meta = {
  title: 'ui/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  argTypes: {},
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7531-6199&m=dev',
    },
  },
} satisfies Meta<typeof Skeleton>

export default meta

type Story = StoryObj<typeof Skeleton>

/**
 * The default form of the skeleton.
 */
export const Default: Story = {
  render: (args) => (
    <Box className="flex flex-row items-center gap-4">
      <Skeleton {...args} className="h-12 w-12 rounded-full" />
      <Box className="flex flex-col gap-2">
        <Skeleton {...args} className="h-4 w-[250px]" />
        <Skeleton {...args} className="h-4 w-[200px]" />
      </Box>
    </Box>
  ),
}
