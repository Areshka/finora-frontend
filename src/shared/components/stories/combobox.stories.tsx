import { zodResolver } from '@hookform/resolvers/zod'
import type { Meta, StoryObj } from '@storybook/react'
import { Globe } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { action } from 'storybook/actions'
import { z } from 'zod'

import { Icon } from '@/shared/components/primitives/icon'
import { Combobox } from '@/shared/components/ui/combobox'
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
import { ButtonBase } from '../primitives/button-base'

const options = [
  { value: 'next', label: 'Next.js' },
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'angular', label: 'Angular' },
]

const meta: Meta<typeof Combobox> = {
  title: 'ui/Combobox',
  component: Combobox,
  tags: ['autodocs', 'stable'],
  argTypes: {},
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/O5D29qa1ElalOA8LPYBGhS/Design-System-Codica?node-id=7524-2720&m=dev',
    },
  },
  render: (args) => (
    <Combobox
      {...args}
      options={options}
      triggerClassName="w-96"
      icon={<Icon as={Globe} className="h-4 w-4" />}
    />
  ),
} satisfies Meta<typeof Combobox>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Small: Story = {
  args: {
    size: 'sm',
  },
}

export const WithDefaultValue: Story = {
  args: {
    defaultValue: 'react',
  },
}

export const CustomPlaceholder: Story = {
  args: {
    placeholder: 'Select framework...',
    emptyText: 'No framework found.',
  },
}

const formSchema = z.object({
  framework: z.string().min(1, {
    message: 'Please select a framework',
  }),
})

const ComboboxForm = (args: Story['args']) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      framework: '',
    },
  })

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    action('onSubmit')(values)
  }

  return (
    <Form {...form}>
      <FormContainer onSubmit={form.handleSubmit(onSubmit)} className="gap-8">
        <FormField
          control={form.control}
          name="framework"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Framework</FormLabel>
              <FormControl>
                <Combobox
                  {...args}
                  options={options}
                  triggerClassName="w-96"
                  value={field.value}
                  onValueChange={field.onChange}
                  icon={<Icon as={Globe} className="h-4 w-4" />}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormSubmitTrigger>
          <ButtonBase className="rounded bg-primary px-4 py-2 text-primary-foreground">
            Submit
          </ButtonBase>
        </FormSubmitTrigger>
      </FormContainer>
    </Form>
  )
}

export const WithForm: Story = {
  render: (args) => <ComboboxForm {...args} />,
}
