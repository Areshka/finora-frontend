import type { Meta, StoryObj } from '@storybook/react'

import { ScrollArea } from '@/shared/components/ui/scroll-area'
import { Text } from '../ui/text'
import { Box } from '../primitives/box'

/**
 * Augments native scroll functionality for custom, cross-browser styling.
 */
const meta = {
  title: 'ui/ScrollArea',
  component: ScrollArea,
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
    },
  },
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7531-6162&m=dev',
    },
  },
  args: {
    className: 'max-h-64 h-64 w-64 px-4 border rounded-theme-md',
  },
  render: (args) => (
    <ScrollArea {...args}>
      <Text variant="body3" className="my-4">
        Jokester began sneaking into the castle in the middle of the night and leaving jokes all
        over the place: under the king's pillow, in his soup, even in the royal toilet. The king was
        furious, but he couldn't seem to stop Jokester. And then, one day, the people of the kingdom
        discovered that the jokes left by Jokester were so funny that they couldn't help but laugh.
        And once they started laughing, they couldn't stop. The king was so angry that he banished
        Jokester from the kingdom, but the people still laughed, and they laughed, and they laughed.
        And they all lived happily ever after.
      </Text>
    </ScrollArea>
  ),
} as Meta<typeof ScrollArea>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the scroll area.
 */
export const Default: Story = {}
