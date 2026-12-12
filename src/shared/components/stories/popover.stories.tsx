import type { Meta, StoryObj } from '@storybook/react'

import { Popover, PopoverContent, PopoverTrigger } from '@/shared/components/ui/popover'
import { TextBase } from '@/shared/components/primitives/text-base'
import { ButtonBase } from '../primitives/button-base'

/**
 * Displays rich content in a portal, triggered by a button.
 */
const meta: Meta<typeof Popover> = {
  title: 'ui/Popover',
  component: Popover,
  tags: ['autodocs'],
  argTypes: {},

  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger asChild>
        <ButtonBase>
          <TextBase>Open</TextBase>
        </ButtonBase>
      </PopoverTrigger>
      <PopoverContent>
        <TextBase>Place content for the popover here.</TextBase>
      </PopoverContent>
    </Popover>
  ),
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7525-2930&m=dev',
    },
  },
} satisfies Meta<typeof Popover>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the popover.
 */
export const Default: Story = {}
