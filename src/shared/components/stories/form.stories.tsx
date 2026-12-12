import { zodResolver } from '@hookform/resolvers/zod'
import type { Meta, StoryObj } from '@storybook/react'
import { useForm } from 'react-hook-form'
import { action } from 'storybook/actions'
import * as z from 'zod'

import { Box } from '@/shared/components/primitives/box'
import { Button } from '@/shared/components/ui/button'
import { Checkbox, CheckboxControl, CheckboxLabel } from '@/shared/components/ui/checkbox'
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
import { Input } from '@/shared/components/ui/input'
import { NumberInput } from '@/shared/components/ui/number-input'
import { PasswordInput } from '@/shared/components/ui/password-input'
import {
  RadioGroup,
  RadioGroupItem,
  RadioGroupItemControl,
  RadioGroupItemLabel,
} from '@/shared/components/ui/radio-group'
import { ScrollArea } from '@/shared/components/ui/scroll-area'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'
import { Switch, SwitchControl, SwitchLabel } from '@/shared/components/ui/switch'
import { Textarea } from '@/shared/components/ui/textarea'

/**
 * Building forms with React Hook Form and Zod.
 */
const meta: Meta<typeof Form> = {
  title: 'ui/Form',
  component: Form,
  tags: ['autodocs'],
  argTypes: {},
  render: (args) => <FullForm {...args} />,
} satisfies Meta<typeof Form>

export default meta

type Story = StoryObj<typeof meta>

const formSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z
    .string()
    .regex(/[0-9]/, 'Password must contain at least 1 number')
    .regex(/[a-z]/, 'Password must contain at least 1 lowercase letter')
    .regex(/[A-Z]/, 'Password must contain at least 1 uppercase letter')
    .min(8, 'Password must be at least 8 characters')
    .min(1, {
      message: 'Phone number is required.',
    }),
  message: z.string().min(1, 'Message is required'),
  accept: z.boolean().refine((value) => value === true, { message: 'You must accept terms' }),
  airplaneMode: z
    .boolean()
    .refine((value) => value === true, { message: 'Please enable airplane mode' }),
  framework: z.enum(['react', 'angular', 'vue']),
  quantity: z.number({ error: 'Quantity is required' }),
  fruit: z
    .string()
    .min(1, 'Fruit selection is required')
    .nullable()
    .superRefine((value, ctx) => {
      if (value === null) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Fruit selection is required',
        })
      }
    }),
})

const FullForm = (args: Story['args']) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: '',
      password: '',
      message: '',
      accept: false,
      airplaneMode: false,
      framework: undefined,
      quantity: undefined,
      fruit: '',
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
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="Enter your username" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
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
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Your Message</FormLabel>
              <FormControl>
                <Textarea placeholder="Enter your message" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="fruit"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fruit</FormLabel>
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger ref={field.ref}>
                    <SelectValue placeholder="Select a fruit" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="apple">Apple</SelectItem>
                    <SelectItem value="banana">Banana</SelectItem>
                    <SelectItem value="blueberry">Blueberry</SelectItem>
                    <SelectItem value="grapes">Grapes</SelectItem>
                    <SelectItem value="pineapple">Pineapple</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="accept"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Checkbox checked={field.value} onCheckedChange={field.onChange}>
                  <CheckboxControl ref={field.ref} />
                  <CheckboxLabel>Accept terms and conditions</CheckboxLabel>
                </Checkbox>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="airplaneMode"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Switch {...args} checked={field.value} onCheckedChange={field.onChange}>
                  <SwitchControl ref={field.ref} />
                  <SwitchLabel>Airplane Mode</SwitchLabel>
                </Switch>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="framework"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <RadioGroup
                  {...args}
                  ref={field.ref}
                  value={field.value}
                  onValueChange={field.onChange}
                  className="justify-start"
                >
                  <Box className="flex flex-row items-center gap-2">
                    <RadioGroupItem value="react" id="r1">
                      <RadioGroupItemControl />
                      <RadioGroupItemLabel>React</RadioGroupItemLabel>
                    </RadioGroupItem>
                  </Box>
                  <Box className="flex flex-row items-center gap-2">
                    <RadioGroupItem value="angular" id="r2">
                      <RadioGroupItemControl />
                      <RadioGroupItemLabel>Angular</RadioGroupItemLabel>
                    </RadioGroupItem>
                  </Box>
                  <Box className="flex flex-row items-center gap-2">
                    <RadioGroupItem value="vue" id="r3">
                      <RadioGroupItemControl />
                      <RadioGroupItemLabel>Vue</RadioGroupItemLabel>
                    </RadioGroupItem>
                  </Box>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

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
 * The default form of the form.
 */
export const Default: Story = {
  render: (args) => (
    <ScrollArea>
      <FullForm {...args} />
    </ScrollArea>
  ),
}
