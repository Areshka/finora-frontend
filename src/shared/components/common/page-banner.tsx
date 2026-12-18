import type { ReactNode } from 'react'

import { Text } from '@/shared/components/ui/text'
import { cn } from '@/shared/lib/utils'

interface PageBannerProps {
  /** The page heading. */
  title: ReactNode
  description?: ReactNode
  /** One of the illustrations, drawn on the right. */
  illustration?: ReactNode
  /** A main action of the page, such as a button, under the text. */
  action?: ReactNode
  /** The heading level; `h1` unless the page already has one above the banner. */
  as?: 'h1' | 'h2'
  className?: string
}

/** A bright header of a page: a deep green gradient, soft colour glows and an illustration. */
export const PageBanner = ({ title, description, illustration, action, as = 'h1', className }: PageBannerProps) => (
  <header
    className={cn(
      'relative isolate overflow-hidden rounded-theme-lg bg-linear-to-br from-brand via-brand-surface to-brand-track',
      'min-h-28 p-5 text-brand-foreground shadow-md md:min-h-44 md:p-8',
      className,
    )}
  >
    <span
      aria-hidden
      className="pointer-events-none absolute -end-10 -top-16 -z-10 size-56 rounded-full bg-brand-highlight/30 blur-3xl"
    />
    <span
      aria-hidden
      className="pointer-events-none absolute -bottom-20 start-1/3 -z-10 size-48 rounded-full bg-brand-warm/20 blur-3xl"
    />
    <span
      aria-hidden
      className="pointer-events-none absolute -start-12 top-0 -z-10 size-40 rounded-full bg-brand-cool/20 blur-3xl"
    />

    <div className="flex flex-row items-center justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-2">
        <Text as={as} variant="h4" weight="bold" className="wrap-anywhere text-balance">
          {title}
        </Text>
        {description ? (
          <div className="max-w-[48ch] text-body4-normal wrap-anywhere text-brand-muted">
            {description}
          </div>
        ) : null}
        {action ? <div className="mt-2 flex flex-row flex-wrap gap-3">{action}</div> : null}
      </div>
      {illustration ? (
        <div className="hidden w-32 shrink-0 sm:block md:w-32" aria-hidden>
          {illustration}
        </div>
      ) : null}
    </div>
  </header>
)
