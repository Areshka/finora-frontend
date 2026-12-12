import { ElementType, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/utils'

export interface BoxProps<T extends ElementType = 'div'> {
  as?: T
  children?: ReactNode
  className?: string
}

type PolymorphicBoxProps<T extends ElementType> = BoxProps<T> &
  Omit<HTMLAttributes<T>, keyof BoxProps<T>>

export const Box = ({
  ref,
  as,
  children,
  className,
  ...props
}: PolymorphicBoxProps<ElementType> & {
  ref?: React.RefObject<HTMLElement>
}) => {
  const Component = as ?? 'div'

  return (
    <Component ref={ref} className={cn('flex flex-col', className)} {...props}>
      {children}
    </Component>
  )
}

Box.displayName = 'Box'
