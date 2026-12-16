'use client'

import { useRouter } from 'next/navigation'

import { MonthYearSelect } from '@/shared/components/common/month-year-select'
import { usePendingRegion } from '@/shared/components/common/pending-region'
import { localizePath } from '@/shared/services/intl/localize-path'
import { usePageLocale } from '@/shared/services/intl/use-page-locale'

interface MonthSwitcherProps {
  month: string
  /** The month as a heading, formatted on the server. */
  label: string
  /** The page whose month is switched; filters of the old month are dropped. */
  path: '/dashboard' | '/operations'
}

/** The month and the year, each in its own list. */
export const MonthSwitcher = ({ month, label, path }: MonthSwitcherProps) => {
  const router = useRouter()
  const locale = usePageLocale()
  const { startTransition } = usePendingRegion()

  const openMonth = (next: string) =>
    startTransition(() => router.replace(localizePath(`${path}?month=${next}`, locale)))

  return (
    <div>
      <h2 className="sr-only">{label}</h2>
      <MonthYearSelect value={month} onChange={openMonth} />
    </div>
  )
}
