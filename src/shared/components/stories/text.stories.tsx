import type { Meta, StoryObj } from '@storybook/react'

import { Box } from '@/shared/components/primitives/box'
import { Text } from '@/shared/components/ui/text'

const variants = [
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'body1',
  'body2',
  'body3',
  'body4',
  'body5',
  'body6',
] as const

const weights = ['normal', 'medium', 'semibold', 'bold'] as const

/**
 * Design-system typography primitive.
 */
const meta = {
  title: 'ui/Text',
  component: Text,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [...variants],
    },
    weight: {
      control: 'select',
      options: [...weights],
    },
    children: {
      control: 'text',
    },
  },
  args: {
    variant: 'body4',
    weight: 'normal',
    children: 'The quick brown fox jumps over the lazy dog.',
  },
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Text>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default body text.
 */
export const Default: Story = {}

/**
 * Heading variants.
 */
export const Headings: Story = {
  render: () => (
    <Box className="flex max-w-xl flex-col gap-3">
      {variants
        .filter((v) => v.startsWith('h'))
        .map((variant) => (
          <Text key={variant} variant={variant}>
            {variant}: The quick brown fox
          </Text>
        ))}
    </Box>
  ),
}

/**
 * Body variants.
 */
export const Body: Story = {
  render: () => (
    <Box className="flex max-w-xl flex-col gap-2">
      {variants
        .filter((v) => v.startsWith('body'))
        .map((variant) => (
          <Text key={variant} variant={variant}>
            {variant}: The quick brown fox jumps over the lazy dog.
          </Text>
        ))}
    </Box>
  ),
}

/**
 * Font weights on body4.
 */
export const Weights: Story = {
  render: () => (
    <Box className="flex max-w-xl flex-col gap-2">
      {weights.map((weight) => (
        <Text key={weight} variant="body4" weight={weight}>
          {weight}: The quick brown fox jumps over the lazy dog.
        </Text>
      ))}
    </Box>
  ),
}
