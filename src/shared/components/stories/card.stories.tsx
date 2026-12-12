import type { Meta, StoryObj } from '@storybook/react'
import { BellRing } from 'lucide-react'

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui/card'
import { Box } from '@/shared/components/primitives/box'
import { ButtonBase } from '@/shared/components/primitives/button-base'
import { TextBase } from '@/shared/components/primitives/text-base'
import { Icon } from '@/shared/components/primitives/icon'

const notifications = [
  {
    title: 'Your call has been confirmed.',
    description: '1 hour ago',
  },
  {
    title: 'You have a new message!',
    description: '1 hour ago',
  },
  {
    title: 'Your subscription is expiring soon!',
    description: '2 hours ago',
  },
]

/**
 * Displays a card with header, content, and footer.
 */
const meta = {
  title: 'ui/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {},
  args: {
    className: 'w-96',
  },
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7517-3336&m=dev',
    },
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>You have 3 unread messages.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {notifications.map((notification, index) => (
          <Box key={index} className="flex items-center gap-4">
            <Icon as={BellRing} size={24} />
            <Box>
              <TextBase>{notification.title}</TextBase>
              <TextBase className="text-foreground/50">{notification.description}</TextBase>
            </Box>
          </Box>
        ))}
      </CardContent>
      <CardFooter>
        <ButtonBase className="hover:underline">
          <TextBase>Close</TextBase>
        </ButtonBase>
      </CardFooter>
    </Card>
  ),
} satisfies Meta<typeof Card>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the card.
 */
export const Default: Story = {}
