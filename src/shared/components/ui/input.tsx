import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

import { cn } from '@/shared/lib/utils'

const iconVariants = cva('absolute top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none', {
  variants: {
    position: {
      start: 'left-3',
      end: 'right-3',
    },
  },
})

interface InputIconProps extends VariantProps<typeof iconVariants> {
  children: React.ReactNode
}

const InputIcon = ({ position, children }: InputIconProps) => (
  <div className={iconVariants({ position })}>{children}</div>
)

const inputVariants = cva(
  'flex w-full rounded-theme-md border border-input bg-background px-3 py-2 text-body5-normal ring-offset-background file:border-0 file:bg-transparent file:text-body5-medium placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:text-destructive aria-invalid:focus-visible:ring-destructive',
  {
    variants: {
      size: {
        md: 'h-12',
        sm: 'h-10',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
)

export interface InputProps
  extends
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'>,
    VariantProps<typeof inputVariants> {
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
  testID?: string
  onChange?: (text: string) => void
  onChangeEvent?: React.ChangeEventHandler<HTMLInputElement>
  ref?: React.Ref<HTMLInputElement>
}

const Input = React.memo<InputProps>(
  ({
    className,
    type,
    size,
    startIcon,
    endIcon,
    testID,
    onChange,
    onChangeEvent,
    ref,
    ...props
  }) => {
    return (
      <div className="relative flex w-full items-center">
        {startIcon ? <InputIcon position="start">{startIcon}</InputIcon> : null}
        <input
          type={type}
          data-testid={testID}
          className={cn(inputVariants({ size }), startIcon && 'ps-8', endIcon && 'pe-8', className)}
          ref={ref}
          onChange={(e) => {
            if (onChange) onChange(e.target.value)
            if (onChangeEvent) onChangeEvent(e)
          }}

          {...props}
        />
        {endIcon ? <InputIcon position="end">{endIcon}</InputIcon> : null}
      </div>
    )
  },
)
Input.displayName = 'Input'

export { Input }
