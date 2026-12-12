import type { Meta, StoryObj } from '@storybook/react'

import { Slider } from '@/shared/components/ui/slider'

/**
 * An input where the user selects a value from within a given range.
 */
const meta = {
  title: 'ui/Slider',
  component: Slider,
  tags: ['autodocs'],
  argTypes: {},
  args: {
    defaultValue: [33],
    max: 100,
    step: 1,
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7531-6200&m=dev',
    },
  },
} satisfies Meta<typeof Slider>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the slider.
 */
export const Default: Story = {}

/**
 * Use the `inverted` prop to have the slider fill from right to left.
 */
export const Inverted: Story = {
  args: {
    inverted: true,
  },
}

/**
 * Use the `disabled` prop to disable the slider.
 */
export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

/**
 * Use the `range` prop to enable range selection.
 */
export const Range: Story = {
  args: {
    defaultValue: [33, 55],
    max: 100,
    step: 1,
  },
}
