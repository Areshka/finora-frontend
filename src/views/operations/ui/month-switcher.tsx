'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useIntl } from 'react-intl'

import { operationsPath, shiftMonth } from '@/entities/operation'

import { Icon } from '@/shared/components/primitives/icon'
import { Button } from '@/shared/components/ui/button'
import { localizePath } from '@/shared/services/intl/localize-path'
import { usePageLocale } from '@/shared/services/intl/use-page-locale'

import { useOperationsPending } from './operations-pending'

interface MonthSwitcherProps {
  month: string
  /** The month as a heading, formatted on the server. */
  label: string
}

export const MonthSwitcher = ({ month, label }: MonthSwitcherProps) => {
  const intl = useIntl()
  const router = useRouter()
  const locale = usePageLocale()
  const { startTransition } = useOperationsPending()

  const openMonth = (next: string) =>
    startTransition(() => router.replace(localizePath(operationsPath(next), locale)))

  return (
    <div className="flex flex-row items-center justify-between gap-2 rounded-theme-lg border bg-card p-1 shadow-xs sm:justify-start">
      <Button
        variant="ghost"
        size="icon"
        className="h-11 w-11"
        aria-label={intl.formatMessage({
          id: 'operations.previousMonth',
          defaultMessage: 'Previous month',
        })}
        onClick={() => openMonth(shiftMonth(month, -1))}
      >
        <Icon as={ChevronLeft} className="h-4 w-4 rtl:rotate-180" />
      </Button>
      <h2 className="min-w-40 px-2 text-center text-body4-semibold first-letter:uppercase">
        {label}
      </h2>
      <Button
        variant="ghost"
        size="icon"
        className="h-11 w-11"
        aria-label={intl.formatMessage({
          id: 'operations.nextMonth',
          defaultMessage: 'Next month',
        })}
        onClick={() => openMonth(shiftMonth(month, 1))}
      >
        <Icon as={ChevronRight} className="h-4 w-4 rtl:rotate-180" />
      </Button>
    </div>
  )
}
