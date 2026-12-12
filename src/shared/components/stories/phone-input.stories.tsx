import { zodResolver } from '@hookform/resolvers/zod'
import type { Meta, StoryObj } from '@storybook/react'
import { useForm } from 'react-hook-form'
import { action } from 'storybook/actions'
import * as z from 'zod'

import {
  Form,
  FormContainer,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmitTrigger,
} from '@/shared/components/ui/form'

import { PhoneInput } from '@/shared/components/ui/phone-input'
import { Button } from '../ui/button'

/**
 * A phone number input component with country selection and formatting.
 */
const meta = {
  title: 'ui/PhoneInput',
  component: PhoneInput,
  tags: ['autodocs', 'stable'],
  argTypes: {},
  args: {
    id: 'input-46',
    international: true,
    placeholder: 'Enter phone number',

    onChange: (value: unknown) => console.log('value', value),
  },
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof PhoneInput>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the phone number input with country selector.
 */
export const Default: Story = {}

export const Small: Story = {
  args: {
    size: 'sm',
  },
}

/**
 * Shows the phone number input in a disabled state, preventing user interaction.
 */
export const Disabled: Story = {
  args: { disabled: true },
}

/**
 * Displays the phone number input with a validation error state.
 */
export const Error: Story = {
  args: {
    'aria-invalid': true,
  },
}

/**
 * Displays the phone number input with the country selector hidden.
 */
export const HideCountrySelector: Story = {
  args: {
    isHideSelectCountry: true,
  },
}

const formSchema = z.object({
  phone: z.string().min(1, {
    message: 'Phone number is required.',
  }),
})

const PhoneForm = (args: Story['args']) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      phone: '',
    },
  })
  const onSubmit = (values: z.infer<typeof formSchema>) => {
    action('onSubmit')(values)
  }

  return (
    <Form {...args} {...form}>
      <FormContainer onSubmit={form.handleSubmit(onSubmit)} className="gap-8">
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone number</FormLabel>
              <FormControl>
                <PhoneInput
                  id="input-46"
                  international
                  placeholder="Enter phone number"
                  {...field}
                />
              </FormControl>
              <FormDescription>Helper text.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormSubmitTrigger>
          <Button className="rounded-theme-sm bg-primary px-4 py-2 text-primary-foreground">
            Submit
          </Button>
        </FormSubmitTrigger>
      </FormContainer>
    </Form>
  )
}

/**
 * Using a `PhoneNumberInput` in a form.
 */
export const WithForm: Story = {
  render: () => <PhoneForm />,
}
