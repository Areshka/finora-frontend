import type { Meta, StoryObj } from '@storybook/react'

import { Box } from '@/shared/components/primitives/box'
import { Switch, SwitchControl, SwitchLabel } from '@/shared/components/ui/switch'
import { useState } from 'react'

/**
 * A control that allows the user to toggle between checked and not checked.
 */
const meta = {
  title: 'ui/Switch',
  component: Switch,
  tags: ['autodocs'],
  argTypes: {},
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7515-3949&m=dev',
    },
  },
  args: {
    id: 'default-switch',
    disabled: false,
    checked: false,
    onCheckedChange: () => {},
  },
  render: (args) => {
    const [checked, setChecked] = useState(false)
    return (
      <Box className="flex flex-row items-center gap-2">
        <Switch {...args} checked={checked} onCheckedChange={setChecked}>
          <SwitchControl />
          <SwitchLabel>Airplane Mode</SwitchLabel>
        </Switch>
      </Box>
    )
  },
} satisfies Meta<typeof Switch>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the switch.
 */
export const Default: Story = {
  args: {
    id: 'default-switch',
  },
}

/**
 * Use the `disabled` prop to disable the switch.
 */
export const Disabled: Story = {
  args: {
    id: 'disabled-switch',
    disabled: true,
  },
}
