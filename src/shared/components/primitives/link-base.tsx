'use client'

import { cn } from '@/shared/lib/utils'
import Link, { LinkProps } from 'next/link'
import React from 'react'

import { localizePath } from '@/shared/services/intl/localize-path'
import { usePageLocale } from '@/shared/services/intl/use-page-locale'

// Base props that are common for both platforms
interface BaseLinkProps {
  children?: React.ReactNode
  className?: string
  disabled?: boolean
}

// Platform-specific props for Next.js Link
interface NextLinkSpecificProps {
  href: LinkProps['href']
  replace?: boolean
  prefetch?: boolean
  scroll?: boolean
  shallow?: boolean
  locale?: string | false
}

// Combine base props with Next.js specific props and HTML anchor props
export interface LinkBaseProps extends BaseLinkProps, NextLinkSpecificProps {
  onClick?: (e?: React.MouseEvent<HTMLAnchorElement>) => void
  style?: React.CSSProperties
  testID?: string
  target?: React.HTMLAttributeAnchorTarget
  rel?: string
  id?: string
  ariaLabel?: string
  ariaDescribedBy?: string
  ariaCurrent?: React.AriaAttributes['aria-current']
  role?: string
  tabIndex?: number
  ref?: React.RefObject<HTMLAnchorElement>
}

export const LinkBase = ({
  ref,
  children,
  className,
  disabled = false,
  href,
  replace,
  prefetch,
  scroll,
  shallow,
  locale,
  onClick,
  style,
  testID,
  target,
  rel,
  id,
  ariaLabel,
  ariaDescribedBy,
  ariaCurrent,
  role,
  tabIndex,
}: LinkBaseProps) => {
  const pageLocale = usePageLocale()
  const baseStyles = cn(
    // Base styles for consistent appearance across platforms
    'inline-flex flex-row items-center justify-center',
    // Disabled state
    disabled && 'opacity-50 pointer-events-none',
    className,
  )

  // Check if href is external URL
  const isExternal = typeof href === 'string' && /^(https?:\/\/|mailto:)/.test(href)

  if (disabled) {
    return (
      <div
        className={baseStyles}
        style={style}
        data-testid={testID}
        id={id}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        role={role}
        tabIndex={tabIndex}
      >
        {children}
      </div>
    )
  }

  // For external links, use regular anchor tag
  if (isExternal) {
    return (
      <a
        ref={ref}
        href={href}
        target={target ?? '_blank'}
        rel={rel ?? 'noopener noreferrer'}
        className={baseStyles}
        style={style}
        data-testid={testID}
        id={id}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        aria-current={ariaCurrent}
        role={role}
        tabIndex={tabIndex}
        onClick={onClick}
      >
        {children}
      </a>
    )
  }

  // For internal links, use Next.js Link
  return (
    <Link
      ref={ref}
      href={
        typeof href === 'string'
          ? localizePath(href, pageLocale)
          : { ...href, pathname: href.pathname && localizePath(href.pathname, pageLocale) }
      }
      replace={replace}
      prefetch={prefetch}
      scroll={scroll}
      shallow={shallow}
      locale={locale}
      className={baseStyles}
      style={style}
      data-testid={testID}
      id={id}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      aria-current={ariaCurrent}
      role={role}
      tabIndex={tabIndex}
      onClick={onClick}
      target={target}
      rel={rel}
    >
      {children}
    </Link>
  )
}

LinkBase.displayName = 'LinkBase'
