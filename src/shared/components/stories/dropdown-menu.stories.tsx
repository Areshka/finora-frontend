import type { Meta, StoryObj } from '@storybook/react'
import { Mail, Plus, PlusCircle, Search, UserPlus } from 'lucide-react'
import React from 'react'

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu'
import { TextBase } from '@/shared/components/primitives/text-base'
import { Icon } from '@/shared/components/primitives/icon'

/**
 * Displays a menu to the user — such as a set of actions or functions —
 * triggered by a button.
 */
const meta = {
  title: 'ui/DropdownMenu',
  component: DropdownMenu,
  tags: ['autodocs'],
  argTypes: {},
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger>
        <TextBase>Open</TextBase>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-44">
        <DropdownMenuLabel>
          <TextBase>My Account</TextBase>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <TextBase>Profile</TextBase>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <TextBase>Billing</TextBase>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <TextBase>Team</TextBase>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <TextBase>Subscription</TextBase>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7525-2780&m=dev',
    },
  },
} satisfies Meta<typeof DropdownMenu>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the dropdown menu.
 */
export const Default: Story = {
  args: {},
}

/**
 * A dropdown menu with shortcuts.
 */
export const WithShortcuts: Story = {
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger>
        <TextBase>Open</TextBase>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-44">
        <DropdownMenuLabel>
          <TextBase>Controls</TextBase>
        </DropdownMenuLabel>
        <DropdownMenuItem>
          <TextBase>Back</TextBase>
          <DropdownMenuShortcut>⌘[</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          <TextBase>Forward</TextBase>
          <DropdownMenuShortcut>⌘]</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}

/**
 * A dropdown menu with submenus.
 */
export const WithSubmenus: Story = {
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger>
        <TextBase>Open</TextBase>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-44">
        <DropdownMenuItem>
          <Icon as={Search} size={16} className="me-2" />
          <TextBase>Search</TextBase>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <Icon as={Plus} size={16} className="me-2" />
            <TextBase>New Team</TextBase>
            <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <Icon as={UserPlus} size={16} className="me-2" />
              <TextBase>Invite users</TextBase>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>
                <Icon as={Mail} size={16} className="me-2" />
                <TextBase>Email</TextBase>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Icon as={PlusCircle} size={16} className="me-2" />
                <TextBase>More...</TextBase>
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}

/**
 * A dropdown menu with radio items.
 */
export const WithRadioItems: Story = {
  render: (args) => {
    const [status, setStatus] = React.useState('warning')
    return (
      <DropdownMenu {...args}>
        <DropdownMenuTrigger>
          <TextBase>Open</TextBase>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-44">
          <DropdownMenuLabel inset>
            <TextBase>Status</TextBase>
          </DropdownMenuLabel>
          <DropdownMenuRadioGroup value={status} onValueChange={setStatus}>
            <DropdownMenuRadioItem value="info">
              <TextBase>Info</TextBase>
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="warning">
              <TextBase>Warning</TextBase>
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="error">
              <TextBase>Error</TextBase>
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  },
}

/**
 * A dropdown menu with checkboxes.
 */
export const WithCheckboxes: Story = {
  render: (args) => {
    const [autosave, setAutosave] = React.useState(true)
    const [showComments, setShowComments] = React.useState(false)
    return (
      <DropdownMenu {...args}>
        <DropdownMenuTrigger>
          <TextBase>Open</TextBase>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-44">
          <DropdownMenuCheckboxItem checked={autosave} onCheckedChange={setAutosave}>
            <TextBase>Autosave</TextBase>
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem checked={showComments} onCheckedChange={setShowComments}>
            <TextBase>Show Comments</TextBase>
          </DropdownMenuCheckboxItem>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  },
}
