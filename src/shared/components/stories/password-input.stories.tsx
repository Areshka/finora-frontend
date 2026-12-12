import { zodResolver } from '@hookform/resolvers/zod'
import { action } from 'storybook/actions'
import type { Meta, StoryObj } from '@storybook/react'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import {
  Form,
  FormContainer,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmitTrigger,
} from '@/shared/components/ui/form'

import { Button } from '@/shared/components/ui/button'
import { PasswordInput } from '@/shared/components/ui/password-input'

/**
 * A specialized input component for password entry that includes visibility toggle,
 * strength indicator, and requirements validation.
 */
const meta = {
  title: 'ui/PasswordInput',
  component: PasswordInput,
  tags: ['autodocs'],
  argTypes: {},
  args: {},
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7512-7087&m=dev',
    },
  },
} satisfies Meta<typeof PasswordInput>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the password input field with strength indicator and requirements list.
 */
export const Default: Story = {}

/**
 * The small form of the password input field with strength indicator and requirements list.
 */
export const Small: Story = {
  args: {
    size: 'sm',
  },
}

/**
 * Use the `disabled` prop to make the password input non-interactive and appears faded.
 */
export const Disabled: Story = {
  args: { disabled: true },
}

/**
 * Shows the password input in an error state.
 */
export const Error: Story = {
  args: {
    'aria-invalid': true,
  },
}

const formSchema = z.object({
  password: z
    .string()
    .regex(/[0-9]/, 'Password must contain at least 1 number')
    .regex(/[a-z]/, 'Password must contain at least 1 lowercase letter')
    .regex(/[A-Z]/, 'Password must contain at least 1 uppercase letter')
    .min(8, 'Password must be at least 8 characters')
    .min(1, {
      message: 'Phone number is required.',
    }),
})

const PasswordForm = (args: Story['args']) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: '',
    },
  })
  const onSubmit = (values: z.infer<typeof formSchema>) => {
    action('onSubmit')(values)
  }

  return (
    <Form {...args} {...form}>
      <FormContainer onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col w-full gap-8">
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password input</FormLabel>
              <FormControl>
                <PasswordInput {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormSubmitTrigger>
          <Button>Submit</Button>
        </FormSubmitTrigger>
      </FormContainer>
    </Form>
  )
}

/**
 * Using a `PasswordInput` in a form.
 */
export const WithForm: Story = {
  render: () => <PasswordForm />,
}
