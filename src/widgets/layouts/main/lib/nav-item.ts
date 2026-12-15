import { cn } from '@/shared/lib/utils'

const focus =
  'focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background'

/** A page link in the header and in the phone menu; the page on screen gets `navItemActive` */
export const navItem = (className?: string) =>
  cn(
    'inline-flex flex-row items-center justify-start gap-3 rounded-theme-md px-3 text-muted-foreground transition-colors hover:bg-outline-hover hover:text-foreground hover:no-underline focus:no-underline focus:text-foreground',
    focus,
    className,
  )

export const navItemActive =
  'bg-accent text-accent-foreground hover:bg-accent hover:text-accent-foreground focus:text-accent-foreground'

/** The person's own links (account) */
export const accountItem = (className?: string) =>
  cn(
    'inline-flex flex-row items-center justify-start gap-2 text-foreground transition-colors hover:no-underline focus:no-underline',
    focus,
    className,
  )
