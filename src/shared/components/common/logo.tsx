import { ChartPie } from 'lucide-react'

import { Icon } from '@/shared/components/primitives/icon'
import { LinkBase } from '@/shared/components/primitives/link-base'
import { Text } from '@/shared/components/ui/text'
import { cn } from '@/shared/lib/utils'

/** The brand mark of the app: a green tile with a pie chart, and the name next to it. */
export const Logo = ({
  isDark = true,
  showWordmark = true,
  className,
  ariaLabel = 'Finora',
}: {
  isDark?: boolean
  showWordmark?: boolean
  className?: string
  ariaLabel?: string
}) => {
  return (
    <LinkBase
      href="/"
      className={cn(
        'group/logo inline-flex flex-row items-center gap-2.5 rounded-theme-md hover:no-underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background',
        className,
      )}
      ariaLabel={ariaLabel}
    >
      <span
        className={cn(
          'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-theme-lg shadow-xs transition-transform group-hover/logo:scale-105',
          isDark ? 'bg-primary text-primary-foreground' : 'bg-white text-black',
        )}
      >
        <Icon as={ChartPie} className="h-5 w-5" aria-hidden="true" />
      </span>

      {showWordmark ? (
        <Text
          as="span"
          variant="body2"
          weight="bold"
          className={cn('font-heading tracking-tight', isDark ? 'text-foreground' : 'text-white')}
        >
          Finora
        </Text>
      ) : null}
    </LinkBase>
  )
}
