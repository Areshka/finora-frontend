import type { Meta, StoryObj } from '@storybook/react'

import { Separator } from '@/shared/components/ui/separator'
import { Box } from '@/shared/components/primitives/box'
import { TextBase } from '@/shared/components/primitives/text-base'

/**
 * Visually or semantically separates content.
 */
const meta = {
  title: 'ui/Separator',
  component: Separator,
  tags: ['autodocs'],
  argTypes: {},
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7531-6197&m=dev',
    },
  },
} satisfies Meta<typeof Separator>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the separator.
 */
export const Horizontal: Story = {
  render: () => (
    <Box className="flex flex-row gap-2">
      <TextBase>Left</TextBase>
      <Separator orientation="vertical" className="h-auto" />
      <TextBase>Right</TextBase>
    </Box>
  ),
}

/**
 * A vertical separator.
 */
export const Vertical: Story = {
  render: () => (
    <Box className="flex flex-col gap-2">
      <TextBase>Top</TextBase>
      <Separator orientation="horizontal" />
      <TextBase>Bottom</TextBase>
    </Box>
  ),
}
