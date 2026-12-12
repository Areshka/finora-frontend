import type { Meta, StoryObj } from '@storybook/react'

import {
  RadioGroup,
  RadioGroupItem,
  RadioGroupItemControl,
  RadioGroupItemLabel,
} from '@/shared/components/ui/radio-group'
import { useState } from 'react'
import { action } from 'storybook/actions'
import { Box } from '../primitives/box'
import { Label } from '../ui/label'

/**
 * A set of checkable buttons—known as radio buttons—where no more than one of
 * the buttons can be checked at a time.
 */
const meta = {
  title: 'ui/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  argTypes: {},
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7515-4157&m=dev',
    },
  },
  args: {
    value: 'comfortable',
    className: 'grid gap-2 grid-cols-[1rem_1fr] items-center',
    onValueChange: action('onValueChange'),
  },
  render: (args) => {
    const [selectedValue, setSelectedValue] = useState('comfortable')
    return (
      <RadioGroup
        {...args}
        value={selectedValue}
        onValueChange={setSelectedValue}
        className="justify-start"
      >
        <Box className="flex flex-row items-center gap-2">
          <RadioGroupItem value="default" id="r1" />
          <Label htmlFor="r1">Default</Label>
        </Box>
        <Box className="flex flex-row items-center gap-2">
          <RadioGroupItem value="comfortable" id="r2" />
          <Label htmlFor="r2">Comfortable</Label>
        </Box>
        <Box className="flex flex-row items-center gap-2">
          <RadioGroupItem value="compact" id="r3" />
          <Label htmlFor="r3">Compact</Label>
        </Box>
      </RadioGroup>
    )
  },
} satisfies Meta<typeof RadioGroup>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the radio group.
 */
export const Default: Story = {}

/**
 * RadioGroup with compound components (RadioGroupItem with children)
 */
export const Compound: Story = {
  render: (args) => {
    const [selectedValue, setSelectedValue] = useState('comfortable')
    return (
      <RadioGroup
        {...args}
        value={selectedValue}
        onValueChange={setSelectedValue}
        className="justify-start"
      >
        <RadioGroupItem value="default" id="r1">
          <RadioGroupItemControl />
          <RadioGroupItemLabel>Default</RadioGroupItemLabel>
        </RadioGroupItem>
        <RadioGroupItem value="comfortable" id="r2">
          <RadioGroupItemControl />
          <RadioGroupItemLabel>Comfortable</RadioGroupItemLabel>
        </RadioGroupItem>
        <RadioGroupItem value="compact" id="r3">
          <RadioGroupItemControl />
          <RadioGroupItemLabel>Compact</RadioGroupItemLabel>
        </RadioGroupItem>
      </RadioGroup>
    )
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}
