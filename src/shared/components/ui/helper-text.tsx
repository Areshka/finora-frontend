import React from 'react'

import { cn } from '@/shared/lib/utils'

export interface HelperTextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode
}

export const HelperText = ({
  ref,
  className,
  children,
  ...props
}: HelperTextProps & {
  ref?: React.RefObject<HTMLParagraphElement>
}) => {
  return (
    <p
      ref={ref}
      className={cn('text-body5-normal text-muted-foreground', className)}

      {...props}
    >
      {children}
    </p>
  )
}

HelperText.displayName = 'HelperText'
