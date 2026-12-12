import { cn } from '@/shared/lib/utils'
import * as React from 'react'

export interface ButtonBaseProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'onClick'
> {
  children?: React.ReactNode
  className?: string
  onPress?: () => void
  onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  testID?: string
}

const ButtonBase = ({
  ref,
  className,
  children,
  onPress,
  onClick,
  disabled,
  type = 'button',
  testID,
  ...props
}: ButtonBaseProps & {
  ref?: React.RefObject<HTMLButtonElement>
}) => {
  const handleClick = React.useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (onPress) onPress()
      if (onClick) onClick(e)
    },
    [onPress, onClick],
  )

  return (
    <button
      ref={ref}
      type={type}
      onClick={handleClick}
      disabled={disabled}
      data-testid={testID}
      className={cn(className)}

      {...props}
    >
      {children}
    </button>
  )
}

ButtonBase.displayName = 'ButtonBase'

export { ButtonBase }
