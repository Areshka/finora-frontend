'use client'

import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

import { Box, BoxProps } from '@/shared/components/primitives/box'
import { TextBase, TextBaseProps, TextClassContext } from '@/shared/components/primitives/text-base'
import { cn } from '@/shared/lib/utils'

const alertVariants = cva('relative w-full rounded-theme-lg border p-4', {
  variants: {
    variant: {
      default: 'bg-background text-foreground',
      destructive: 'border-destructive text-destructive dark:border-destructive',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const alertTextVariants = cva('', {
  variants: {
    variant: {
      default: 'text-foreground',
      destructive: 'text-destructive',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const AlertIconContext = React.createContext(false)

export interface AlertProps extends BoxProps, VariantProps<typeof alertVariants> {
  icon?: React.ReactNode
}

const Alert = ({
  ref,
  className,
  variant,
  icon,
  children,
  ...props
}: AlertProps & {
  ref?: React.RefObject<React.ComponentRef<typeof Box>>
}) => (
  <AlertIconContext.Provider value={Boolean(icon)}>
    <TextClassContext.Provider value={alertTextVariants({ variant })}>
      <Box ref={ref} role="alert" className={cn(alertVariants({ variant }), className)} {...props}>
        {icon ? <Box className="absolute inset-s-4 top-4">{icon}</Box> : null}
        {children}
      </Box>
    </TextClassContext.Provider>
  </AlertIconContext.Provider>
)
Alert.displayName = 'Alert'

export type AlertTitleProps = TextBaseProps

const AlertTitle = ({
  ref,
  className,
  ...props
}: AlertTitleProps & {
  ref?: React.RefObject<React.ComponentRef<typeof TextBase>>
}) => {
  const hasIcon = React.useContext(AlertIconContext)

  return (
    <TextBase
      ref={ref}
      className={cn(
        'mb-1 text-body4-medium leading-normal tracking-tight',
        hasIcon && 'ps-7',
        className,
      )}
      {...props}
    />
  )
}
AlertTitle.displayName = 'AlertTitle'

export type AlertDescriptionProps = TextBaseProps

const AlertDescription = ({
  ref,
  className,
  ...props
}: AlertDescriptionProps & {
  ref?: React.RefObject<React.ComponentRef<typeof TextBase>>
}) => {
  const hasIcon = React.useContext(AlertIconContext)

  return (
    <TextBase
      ref={ref}
      className={cn('text-body5-normal leading-relaxed', hasIcon && 'ps-7', className)}
      {...props}
    />
  )
}
AlertDescription.displayName = 'AlertDescription'

export { Alert, AlertDescription, AlertTitle }
