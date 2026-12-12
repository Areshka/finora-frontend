import type { Meta, StoryObj } from '@storybook/react'
import { Info } from 'lucide-react'

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/shared/components/ui/collapsible'
import { TextBase } from '@/shared/components/primitives/text-base'
import { Icon } from '@/shared/components/primitives/icon'

/**
 * An interactive component which expands/collapses a panel.
 */
const meta = {
  title: 'ui/Collapsible',
  component: Collapsible,
  tags: ['autodocs'],
  argTypes: {},
  args: {
    className: 'w-full h-12',
    disabled: false,
  },
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7524-2708&m=dev',
    },
  },
  render: (args) => (
    <Collapsible {...args}>
      <CollapsibleTrigger className="flex flex-row gap-2">
        <TextBase as="h3" className="font-semibold">
          Can I use this in my project?
        </TextBase>
        <Icon as={Info} size={24} />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <TextBase>
          Yes. Free to use for personal and commercial projects. No attribution required.
        </TextBase>
      </CollapsibleContent>
    </Collapsible>
  ),
} satisfies Meta<typeof Collapsible>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the collapsible.
 */
export const Default: Story = {}

/**
 * Use the `disabled` prop to disable the interaction.
 */
export const Disabled: Story = {
  args: {
    disabled: true,
  },
}
