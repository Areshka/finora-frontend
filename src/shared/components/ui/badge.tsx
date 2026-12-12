import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

import { TextBase } from '@/shared/components/primitives/text-base'
import { cn } from '@/shared/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 gap-1 text-body6-medium transition-colors focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground hover:bg-primary/80',
        secondary:
          'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary-hover',
        destructive:
          'border-transparent bg-destructive text-destructive-foreground hover:bg-destructive-hover',
        outline: 'text-foreground',
        accent: 'bg-accent rounded-theme-md text-body5-medium text-foreground',
        success:
          'border border-success-border bg-success rounded-theme-md text-success-foreground hover:bg-success-hover',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
}

const Badge = ({ className, variant, children, startIcon, endIcon, ...props }: BadgeProps) => (
  <div className={cn(badgeVariants({ variant }), className)} {...props}>
    {startIcon ? <span className="flex items-center">{startIcon}</span> : null}
    <TextBase>{children}</TextBase>
    {endIcon ? <span className="flex items-center">{endIcon}</span> : null}
  </div>
)

export { Badge, badgeVariants }
