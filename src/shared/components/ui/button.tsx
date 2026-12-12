'use client'

import { Box } from '@/shared/components/primitives/box'
import { ButtonBase, ButtonBaseProps } from '@/shared/components/primitives/button-base'
import { LinkBase, LinkBaseProps } from '@/shared/components/primitives/link-base'
import { TextBase, TextClassContext } from '@/shared/components/primitives/text-base'
import { Loader } from '@/shared/components/ui/loader'
import { cn } from '@/shared/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'

const buttonVariants = cva(
  'group inline-flex flex-row items-center justify-center whitespace-nowrap rounded-theme-md text-body5-medium ring-offset-background transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 relative',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-pressed',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive-hover active:bg-destructive-pressed',
        outline:
          'border border-input bg-background hover:bg-outline-hover active:bg-outline-pressed',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary-hover active:bg-secondary-pressed',
        ghost: 'hover:bg-outline-hover active:bg-outline-pressed',
      },
      size: {
        sm: 'h-10 px-3',
        md: 'h-11 px-4',
        lg: 'h-12 px-8',
        xl: 'h-14 px-8 text-body4-medium',
        icon: 'h-10 w-10',
        'icon-rounded': 'h-10 w-10 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

const buttonTextVariants = cva('text-body5-medium text-foreground', {
  variants: {
    variant: {
      primary: 'text-primary-foreground',
      destructive: 'text-destructive-foreground',
      outline: 'group-active:text-accent-foreground',
      secondary: 'text-secondary-foreground group-active:text-secondary-foreground',
      ghost: 'group-active:text-accent-foreground',
    },
    size: {
      md: '',
      sm: '',
      lg: '',
      xl: 'text-body4-medium',
      icon: '',
      'icon-rounded': '',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
})

export interface ButtonProps
  extends VariantProps<typeof buttonVariants>, Omit<ButtonBaseProps, 'href' | 'onClick'> {
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
  loading?: boolean
  children?: React.ReactNode
  asLink?: boolean
  href?: LinkBaseProps['href']
  onClick?: (e?: React.MouseEvent) => void
  testID?: string
  ref?: React.RefObject<React.ComponentRef<typeof ButtonBase>>
}

const Button = React.memo<ButtonProps>(
  ({
    className,
    variant,
    size,
    startIcon,
    endIcon,
    children,
    loading = false,
    disabled,
    asLink,
    testID,
    ref,
    ...props
  }) => {
    const startIconOrLoading = loading ? <Loader /> : startIcon

    const child = (
      <>
        {startIconOrLoading ? (
          <Box className="inline-flex me-2.5 rtl:[&>svg]:rotate-180">{startIconOrLoading}</Box>
        ) : null}
        {size?.startsWith('icon') ? (
          children
        ) : (
          <TextBase className="flex flex-row">{children}</TextBase>
        )}
        {endIcon ? (
          <Box className="inline-flex ms-2.5 rtl:[&>svg]:rotate-180">{endIcon}</Box>
        ) : null}
      </>
    )

    if (asLink && props.href) {
      const { href, onClick, ...linkProps } = props
      return (
        <TextClassContext.Provider
          value={buttonTextVariants({
            variant,
            size,
          })}
        >
          <LinkBase
            onClick={onClick as (e?: React.MouseEvent<HTMLAnchorElement>) => void}
            href={href}
            ref={ref as unknown as React.RefObject<React.ComponentRef<typeof LinkBase>>}
            className={cn(buttonVariants({ variant, size, className }), {
              'pointer-events-none opacity-50': disabled,
            })}
            testID={testID}
            {...linkProps}
          >
            {child}
          </LinkBase>
        </TextClassContext.Provider>
      )
    }

    const { href, onClick, ...pressableProps } = props

    return (
      <TextClassContext.Provider
        value={buttonTextVariants({
          variant,
          size,
        })}
      >
        <ButtonBase
          ref={ref}
          disabled={disabled || loading}
          className={cn(
            buttonVariants({ variant, size, className }),
            (disabled || loading) && 'opacity-50',
          )}
          onClick={onClick as (e?: React.MouseEvent<HTMLButtonElement>) => void}
          testID={testID}
          {...pressableProps}
        >
          {child}
        </ButtonBase>
      </TextClassContext.Provider>
    )
  },
)

Button.displayName = 'Button'

export { Button, buttonTextVariants, buttonVariants }
