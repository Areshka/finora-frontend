import React, { ComponentProps, ForwardRefExoticComponent, FunctionComponent } from 'react'

import { cn } from '@/shared/lib/utils'

export type IconComponent = FunctionComponent<any> | ForwardRefExoticComponent<any>

export type IconProps<T extends IconComponent> = {
  as: T
  className?: string
} & Omit<ComponentProps<T>, 'className'>

export const Icon = ({
  ref,
  className,
  as,
  ...props
}: IconProps<IconComponent> & {
  ref?: React.Ref<React.ComponentRef<IconComponent>>
}) => {
  const IconComponent = as

  return React.createElement(IconComponent, {
    ref,
    className: cn(className),
    ...props,
  })
}

Icon.displayName = 'Icon'
