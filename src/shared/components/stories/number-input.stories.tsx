import { zodResolver } from '@hookform/resolvers/zod'
import type { Meta, StoryObj } from '@storybook/react'
import { useForm } from 'react-hook-form'
import { action } from 'storybook/actions'
import { z } from 'zod'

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
import { NumberInput, NumberInputCounter } from '@/shared/components/ui/number-input'
import { useState } from 'react'
import { Button } from '../ui/button'

const meta = {
  title: 'ui/NumberInput',
  component: NumberInput,
  tags: ['autodocs'],
} as Meta<typeof NumberInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    placeholder: 'Enter a number',
  },
  render: (args) => {
    const [value, setValue] = useState(args.defaultValue as number | null)
    return <NumberInput {...args} value={value} onChange={setValue} />
  },
}

export const Small: Story = {
  args: {
    placeholder: 'Enter a number',
    size: 'sm',
  },
  render: (args) => {
    const [value, setValue] = useState(args.defaultValue as number | null)
    return <NumberInput {...args} value={value} onChange={setValue} />
  },
}

export const WithMinMax: Story = {
  args: {
    placeholder: 'Enter a number (0-100)',
    minValue: 0,
    maxValue: 100,
    defaultValue: 50,
  },
  render: (args) => {
    const [value, setValue] = useState(args.defaultValue as number | null)
    return <NumberInput {...args} value={value} onChange={setValue} />
  },
}

export const WithDecimals: Story = {
  args: {
    placeholder: 'Enter decimal number',
    formatOptions: {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    },
    defaultValue: 50.25,
  },
  render: (args) => {
    const [value, setValue] = useState(args.defaultValue as number | null)
    return <NumberInput {...args} value={value} onChange={setValue} />
  },
}

export const WithPrefix: Story = {
  args: {
    placeholder: 'Enter amount',
    formatOptions: {
      style: 'currency',
      currency: 'USD',
    },
    defaultValue: 99.99,
  },
  render: (args) => {
    const [value, setValue] = useState(args.defaultValue as number | null)
    return <NumberInput {...args} value={value} onChange={setValue} />
  },
}

export const WithSuffix: Story = {
  args: {
    placeholder: 'Enter percentage',
    formatOptions: {
      style: 'percent',
    },
    minValue: 0,
    maxValue: 1,
    defaultValue: 0.75,
    step: 0.01,
  },
  render: (args) => {
    const [value, setValue] = useState(args.defaultValue as number | null)
    return <NumberInput {...args} value={value} onChange={setValue} />
  },
}

export const WithThousandSeparator: Story = {
  args: {
    placeholder: 'Enter large number',
    formatOptions: {
      useGrouping: true,
    },
    defaultValue: 1000000,
  },
  render: (args) => {
    const [value, setValue] = useState(args.defaultValue as number | null)
    return <NumberInput {...args} value={value} onChange={setValue} />
  },
}

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled input',
    defaultValue: 42,
    isDisabled: true,
  },
  render: (args) => {
    const [value, setValue] = useState(args.defaultValue as number | null)
    return <NumberInput {...args} value={value} onChange={setValue} />
  },
}

// NumberInputCounter stories
export const WithCounter: Story = {
  args: {
    placeholder: 'Enter a number',
    defaultValue: 5,
    minValue: 0,
    maxValue: 10,
  },
  render: (args) => {
    const [value, setValue] = useState(args.defaultValue as number | null)
    return <NumberInputCounter {...args} value={value} onChange={setValue} />
  },
}

export const CounterWithDecimals: Story = {
  args: {
    placeholder: 'Enter decimal number',
    defaultValue: 2.5,
    formatOptions: {
      maximumFractionDigits: 1,
      minimumFractionDigits: 1,
    },
    step: 0.1,
    minValue: 0,
    maxValue: 5,
  },
  render: (args) => {
    const [value, setValue] = useState(args.defaultValue as number | null)
    return <NumberInputCounter {...args} value={value} onChange={setValue} />
  },
}

// Form examples
const formSchema = z.object({
  quantity: z.number().min(0.01, {
    message: 'Required',
  }),
})

const NumberForm = (args: Story['args']) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      quantity: undefined,
    },
  })

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    action('onSubmit')(values)
  }

  return (
    <Form {...form}>
      <FormContainer onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col w-full gap-8">
        <FormField
          control={form.control}
          name="quantity"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Quantity</FormLabel>
              <FormControl>
                <NumberInput placeholder="Quantity" {...args} {...field} />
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
 * Example with form integration
 */
export const WithForm: Story = {
  render: (args) => <NumberForm {...args} />,
}

// Form example with counter
const CounterForm = (args: Story['args']) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      quantity: 1,
    },
  })

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    action('onSubmit')(values)
  }

  return (
    <Form {...form}>
      <FormContainer onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col w-full gap-8">
        <FormField
          control={form.control}
          name="quantity"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <NumberInputCounter
                  placeholder="Quantity"
                  minValue={0}
                  maxValue={10}
                  {...args}
                  {...field}
                />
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
 * Example with counter in a form
 */
export const WithCounterForm: Story = {
  render: (args) => <CounterForm {...args} />,
}
