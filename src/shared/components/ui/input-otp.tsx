'use client'

import { OTPInput, OTPInputProps, OTPInputContext } from 'input-otp'
import { Dot } from 'lucide-react'
import * as React from 'react'

import { Icon } from '@/shared/components/primitives/icon'
import { cn } from '@/shared/lib/utils'

interface InputOTPAriaContextValue {
  ariaInvalid?: boolean
}

const InputOTPAriaContext = React.createContext<InputOTPAriaContextValue>({})

type InputOTPProps = React.ComponentPropsWithoutRef<typeof OTPInput> & {
  'aria-invalid'?: boolean | 'true' | 'false'
  ref?: React.Ref<React.ComponentRef<typeof OTPInput>>
  testID?: string
  className?: string
  containerClassName?: string
}

const InputOTP = ({
  ref,
  className,
  containerClassName,
  testID,
  'aria-invalid': ariaInvalid,
  ...props
}: InputOTPProps) => {
  const contextValue = React.useMemo(
    () => ({
      ariaInvalid: ariaInvalid === true || ariaInvalid === 'true',
    }),
    [ariaInvalid],
  )

  return (
    <InputOTPAriaContext.Provider value={contextValue}>
      <OTPInput
        ref={ref}
        data-testid={testID}
        containerClassName={cn(
          'flex items-center gap-2 has-disabled:opacity-50',
          containerClassName,
        )}
        className={cn('disabled:cursor-not-allowed', className)}

        {...props}
      />
    </InputOTPAriaContext.Provider>
  )
}
InputOTP.displayName = 'InputOTP'

const InputOTPGroup = ({
  ref,
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'> & {
  ref?: React.RefObject<React.ComponentRef<'div'>>
}) => <div ref={ref} className={cn('flex gap-1.5 items-center', className)} {...props} />
InputOTPGroup.displayName = 'InputOTPGroup'

const InputOTPSlot = ({
  ref,
  index,
  className,
  testID,
  ...props
}: React.ComponentPropsWithoutRef<'div'> & {
  index: number
  testID?: string
  ref?: React.RefObject<React.ComponentRef<'div'>>
}) => {
  const { ariaInvalid } = React.useContext(InputOTPAriaContext)
  const otpInputContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive = false } = otpInputContext.slots[index] || {}
  const isInvalid =
    ariaInvalid || props['aria-invalid'] === true || props['aria-invalid'] === 'true'

  return (
    <div
      ref={ref}
      aria-invalid={isInvalid}
      data-testid={testID}
      className={cn(
        'relative flex h-12 w-12 md:h-14 md:w-14 items-center justify-center bg-white border-2 border-input text-h5-bold md:text-h5-bold transition-all rounded-theme-lg aria-invalid:text-error-foreground aria-invalid:border-destructive',
        isActive &&
          'z-10 ring-2 border-primary ring-purple-200 ring-offset-background aria-invalid:ring-red-200',
        char && 'border-success-foreground text-success-foreground',
        char && isActive && 'ring-success-foreground/20',
        className,
      )}

      {...props}
    >
      {char}
      {hasFakeCaret ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-caret-blink bg-foreground duration-1000" />
        </div>
      ) : null}
    </div>
  )
}
InputOTPSlot.displayName = 'InputOTPSlot'

const InputOTPSeparator = ({
  ref,
  ...props
}: React.ComponentPropsWithoutRef<'div'> & {
  ref?: React.RefObject<React.ComponentRef<'div'>>
}) => (
  <div ref={ref} role="separator" {...props}>
    <Icon as={Dot} />
  </div>
)
InputOTPSeparator.displayName = 'InputOTPSeparator'

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot }
