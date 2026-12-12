import type { Meta, StoryObj } from '@storybook/react'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/components/ui/tabs'
import { action } from 'storybook/actions'
import { TextBase } from '@/shared/components/primitives/text-base'

/**
 * A set of layered sections of content—known as tab panels—that are displayed
 * one at a time.
 */
const meta = {
  title: 'ui/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  argTypes: {},
  args: {
    value: 'account',
    onValueChange: action('onValueChange'),
    className: 'w-96',
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList className="flex flex-row gap-2">
        <TabsTrigger className="flex-1" value="account">
          <TextBase>Account</TextBase>
        </TabsTrigger>
        <TabsTrigger className="flex-1" value="password">
          <TextBase>Password</TextBase>
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <TextBase>Make changes to your account here.</TextBase>
      </TabsContent>
      <TabsContent value="password">
        <TextBase>Change your password here.</TextBase>
      </TabsContent>
    </Tabs>
  ),
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the tabs.
 */
export const Default: Story = {}
