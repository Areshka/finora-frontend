import type { Meta, StoryObj } from '@storybook/react'

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/components/ui/dialog'
import { TextBase } from '../primitives/text-base'
import { Button } from '../ui/button'

/**
 * A window overlaid on either the primary window or another dialog window,
 * rendering the content underneath inert.
 */
const meta = {
  title: 'ui/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  argTypes: {},
  parameters: {
    design: {
      layout: 'centered',
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7517-3572&m=dev',
    },
  },
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger>
        <TextBase>Open</TextBase>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete your account and remove your
            data from our servers.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2">
          <Button variant="outline">Cancel</Button>
          <DialogClose asChild>
            <Button>Continue</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
} satisfies Meta<typeof Dialog>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the dialog.
 */
export const Default: Story = {
  args: {},
}
