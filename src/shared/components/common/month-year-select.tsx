'use client'

import { useIntl } from 'react-intl'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'

const FIRST_YEAR = 2000
const LAST_YEAR = 2100

const YEARS = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, index) => FIRST_YEAR + index)

interface MonthYearSelectProps {
  /** `YYYY-MM`. */
  value: string
  onChange: (value: string) => void
}

/** A month and a year from 2000 to 2100, as two lists. */
export const MonthYearSelect = ({ value, onChange }: MonthYearSelectProps) => {
  const intl = useIntl()
  const [year = '', month = ''] = value.split('-')

  const monthName = (number: number) => {
    const name = intl.formatDate(Date.UTC(2000, number - 1, 1), { month: 'long', timeZone: 'UTC' })

    return name.charAt(0).toUpperCase() + name.slice(1)
  }

  return (
    <div className="flex flex-row gap-2">
      <Select value={month} onValueChange={(next) => onChange(`${year}-${next}`)}>
        <SelectTrigger
          aria-label={intl.formatMessage({ id: 'operations.monthSelect', defaultMessage: 'Month' })}
          className="w-40"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="z-120">
          {Array.from({ length: 12 }, (_, index) => (
            <SelectItem key={index} value={String(index + 1).padStart(2, '0')}>
              {monthName(index + 1)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={year} onValueChange={(next) => onChange(`${next}-${month}`)}>
        <SelectTrigger
          aria-label={intl.formatMessage({ id: 'operations.yearSelect', defaultMessage: 'Year' })}
          className="w-28"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="z-120">
          {YEARS.map((option) => (
            <SelectItem key={option} value={String(option)}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
