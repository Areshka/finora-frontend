import type { Meta, StoryObj } from '@storybook/react'

import { Box } from '@/shared/components/primitives/box'
import { TextBase } from '@/shared/components/primitives/text-base'
import { Checkbox, CheckboxControl, CheckboxLabel } from '@/shared/components/ui/checkbox'
import { Link } from '@/shared/components/ui/link'
import { useState } from 'react'

/**
 * A control that allows the user to toggle between checked and not checked.
 */
const meta: Meta<typeof Checkbox> = {
  title: 'ui/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  argTypes: {},
  args: {
    id: 'terms',
    disabled: false,
  },
  render: (args) => {
    const [checked, setChecked] = useState(false)
    return (
      <Box className="flex flex-row items-center gap-2">
        <Checkbox {...args} checked={checked} onCheckedChange={setChecked}>
          <CheckboxControl />
          <CheckboxLabel>Accept terms and conditions</CheckboxLabel>
        </Checkbox>
      </Box>
    )
  },
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7515-3920&m=dev',
    },
  },
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the checkbox.
 */
export const Default: Story = {}

/**
 * Use the `disabled` prop to disable the checkbox.
 */
export const Disabled: Story = {
  args: {
    id: 'disabled-terms',
    disabled: true,
  },
}

export const WithLabel: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(false)
    return (
      <Box className="flex flex-row items-center gap-2">
        <Checkbox {...args} checked={checked} onCheckedChange={setChecked}>
          <CheckboxControl />
          <CheckboxLabel>Accept terms and conditions</CheckboxLabel>
        </Checkbox>
      </Box>
    )
  },
}

export const WithLabelAsChild: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(false)
    return (
      <Box className="flex flex-row items-center gap-2">
        <Checkbox {...args} checked={checked} onCheckedChange={setChecked}>
          <CheckboxControl />
          <CheckboxLabel asChild className="flex flex-row items-center gap-1">
            <Box className="flex flex-row">
              <TextBase>Accept terms and conditions</TextBase>
              <Link href="/terms-and-conditions">Read more</Link>
            </Box>
          </CheckboxLabel>
        </Checkbox>
      </Box>
    )
  },
}

export const WithLabelDisabled: Story = {
  args: {
    disabled: true,
    id: 'disabled-label',
  },
  render: (args) => {
    const [checked, setChecked] = useState(false)
    return (
      <Box className="flex flex-row items-center gap-2">
        <Checkbox {...args} checked={checked} onCheckedChange={setChecked}>
          <CheckboxControl />
          <CheckboxLabel>Accept terms and conditions</CheckboxLabel>
        </Checkbox>
      </Box>
    )
  },
}
