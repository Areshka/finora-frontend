'use client'

import { usePathname } from 'next/navigation'

import { Link, LinkProps } from '@/shared/components/ui/link'
import { cn } from '@/shared/lib/utils'
import { delocalizePath } from '@/shared/services/intl/localize-path'

interface NavLinkProps extends Omit<LinkProps, 'href'> {
  href: LinkProps['href']
  isExact?: boolean
}

export const NavLink = ({ children, isExact, className, ...props }: NavLinkProps) => {
  const pathname = delocalizePath(usePathname())
  const hrefString = typeof props.href === 'string' ? props.href : (props.href.pathname ?? '')
  const isActive = isExact ? pathname === hrefString : pathname.startsWith(hrefString)

  const combinedClassName = cn(className, isActive ? 'text-foreground focus:text-foreground' : '')

  const { variant, weight, ...restProps } = props

  if ('asChild' in props && props.asChild) {
    return (
      <Link {...restProps} asChild={true} className={combinedClassName}>
        {children}
      </Link>
    )
  }

  return (
    <Link
      {...restProps}
      asChild={false}
      variant={variant}
      weight={weight}
      className={combinedClassName}
    >
      {children}
    </Link>
  )
}
