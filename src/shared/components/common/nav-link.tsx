'use client'

import { usePathname } from 'next/navigation'

import { Link, LinkProps } from '@/shared/components/ui/link'
import { cn } from '@/shared/lib/utils'
import { delocalizePath } from '@/shared/services/intl/localize-path'

type NavLinkProps = Omit<LinkProps, 'href'> & {
  href: LinkProps['href']
  isExact?: boolean
  /** Added while the link points at the page on screen; the link also gets `aria-current="page"` */
  activeClassName?: string
}

export const NavLink = ({
  children,
  isExact,
  className,
  activeClassName = 'text-foreground focus:text-foreground',
  ...props
}: NavLinkProps) => {
  const pathname = delocalizePath(usePathname())
  const hrefString = typeof props.href === 'string' ? props.href : (props.href.pathname ?? '')
  // A whole path segment has to match: "/import" is not the page "/imports"
  const isActive = isExact
    ? pathname === hrefString
    : pathname === hrefString || pathname.startsWith(`${hrefString.replace(/\/$/, '')}/`)

  const combinedClassName = cn(className, isActive ? activeClassName : '')
  const ariaCurrent = isActive ? 'page' : undefined

  const { variant, weight, ...restProps } = props

  if ('asChild' in props && props.asChild) {
    return (
      <Link {...restProps} asChild={true} className={combinedClassName} ariaCurrent={ariaCurrent}>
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
      ariaCurrent={ariaCurrent}
    >
      {children}
    </Link>
  )
}
