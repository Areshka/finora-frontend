import { LinkBase, type LinkBaseProps } from '@/shared/components/primitives/link-base'
import { TextClassContext } from '@/shared/components/primitives/text-base'
import { Text, TextProps } from '@/shared/components/ui/text'
import { cn } from '@/shared/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'
import React from 'react'

export const linkStyles = cva(
  'inline-flex flex-row transition-colors hover:underline focus:underline',
  {
    variants: {
      disabled: {
        true: 'opacity-50 pointer-events-none',
      },
      color: {
        primary: 'text-primary hover:text-primary-hover focus:text-primary ',
        destructive: 'text-destructive hover:text-destructive focus:text-destructive',
        foreground: 'text-foreground hover:text-foreground focus:text-foreground',
        'primary-foreground':
          'text-primary-foreground hover:text-primary-foreground focus:text-primary-foreground',
        secondary: 'text-secondary hover:text-secondary focus:text-secondary',
        tertiary: 'text-tertiary hover:text-tertiary focus:text-tertiary',
      },
    },
    defaultVariants: {
      color: 'primary',
    },
  },
)

interface BaseLinkProps
  extends Omit<LinkBaseProps, 'disabled'>, Omit<VariantProps<typeof linkStyles>, 'disabled'> {
  disabled?: boolean
}

interface LinkAsChildProps extends BaseLinkProps {
  asChild: true
  variant?: never
  weight?: never
}

interface LinkWithTextProps extends BaseLinkProps {
  asChild?: false
  variant?: TextProps['variant']
  weight?: TextProps['weight']
}

export type LinkProps = LinkAsChildProps | LinkWithTextProps

export const Link: React.FC<LinkProps> = ({
  color,
  disabled,
  className,
  children,
  ...restProps
}) => {
  const styles = cn(linkStyles({ disabled, color }), className)

  if ('asChild' in restProps && restProps.asChild) {
    return (
      <LinkBase className={styles} disabled={disabled} {...restProps}>
        {children}
      </LinkBase>
    )
  }

  const { variant = 'body4', weight = 'semibold' } = restProps as LinkWithTextProps

  return (
    <TextClassContext.Provider value={styles}>
      <LinkBase className={styles} disabled={disabled} {...restProps}>
        <Text as="span" variant={variant} weight={weight}>
          {children}
        </Text>
      </LinkBase>
    </TextClassContext.Provider>
  )
}
