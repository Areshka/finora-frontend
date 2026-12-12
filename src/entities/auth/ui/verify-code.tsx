'use client'

import { useIntl } from 'react-intl'
import { REGEXP_ONLY_DIGITS_AND_CHARS } from 'input-otp'
import { ReactNode } from 'react'
import { UseFormReturn } from 'react-hook-form'

import { Button } from '@/shared/components/ui/button'
import {
  Form,
  FormContainer,
  FormControl,
  FormSubmitTrigger,
  FormField,
  FormItem,
  FormMessage,
} from '@/shared/components/ui/form'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/shared/components/ui/input-otp'
import { Text } from '@/shared/components/ui/text'
import { cn } from '@/shared/lib/utils'
import { Box } from '@/shared/components/primitives/box'

interface OTPFormProps {
  form: UseFormReturn<{ verifyCode: string }>
  isPending: boolean
  isInnerAction?: boolean
  additionalAction: ReactNode
  className?: string
  handleSubmit: () => void
}

const OTPInputSlot = ({ index }: { index: number }) => (
  <FormControl>
    <InputOTPSlot index={index} />
  </FormControl>
)

const OTPInputGroup = () => (
  <InputOTPGroup>
    {Array.from({ length: 6 }, (_, i) => (
      <OTPInputSlot key={i} index={i} />
    ))}
  </InputOTPGroup>
)

export const VerifyCode = ({
  form,
  isPending,
  isInnerAction = false,
  additionalAction,
  className,
  handleSubmit,
}: OTPFormProps) => {
  const intl = useIntl()
  return (
    <Form {...form}>
      <FormContainer onSubmit={handleSubmit} className={cn('flex flex-col gap-8', className)}>
        <Box className="px-5 py-4 bg-muted rounded-lg flex flex-col gap-5 w-full">
          <Box className="flex flex-col items-center gap-3">
            <Text variant="h5" weight="semibold">
              {intl.formatMessage({ id: 'auth.code.enter', defaultMessage: 'Enter Code' })}
            </Text>
            <FormField
              control={form.control}
              name="verifyCode"
              render={({ field }) => (
                <FormItem>
                  <InputOTP {...field} maxLength={6} pattern={REGEXP_ONLY_DIGITS_AND_CHARS}>
                    <OTPInputGroup />
                  </InputOTP>
                  <FormMessage />
                </FormItem>
              )}
            />
          </Box>

          {isInnerAction ? (
            <FormSubmitTrigger>
              <Button variant="secondary" size="md" disabled={isPending} loading={isPending}>
                {intl.formatMessage({ id: 'auth.code.verify', defaultMessage: 'Verify' })}
              </Button>
            </FormSubmitTrigger>
          ) : null}
        </Box>

        {additionalAction}

        {!isInnerAction ? (
          <FormSubmitTrigger>
            <Button variant="secondary" size="lg" disabled={isPending} loading={isPending}>
              {intl.formatMessage({ id: 'auth.code.verify', defaultMessage: 'Verify' })}
            </Button>
          </FormSubmitTrigger>
        ) : null}
      </FormContainer>
    </Form>
  )
}
