'use client'

import * as LabelPrimitive from '@radix-ui/react-label'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

import { cn } from '@/shared/lib/utils'

export interface LabelProps
  extends
    React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>,
    VariantProps<typeof labelVariants> {
  ref?: React.ComponentRef<typeof LabelPrimitive.Root>
  disabled?: boolean
}

const labelVariants = cva(
  'text-body5-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
)

const Label = ({
  ref,
  className,
  disabled,
  ...props
}: LabelProps & {
  ref?: React.RefObject<React.ComponentRef<typeof LabelPrimitive.Root>>
}) => (
  <LabelPrimitive.Root
    ref={ref}
    aria-disabled={disabled}
    className={cn(labelVariants(), className)}

    {...props}
  />
)
Label.displayName = LabelPrimitive.Root.displayName

export { Label }
