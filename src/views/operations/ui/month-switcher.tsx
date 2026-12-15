'use client'

import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useIntl } from 'react-intl'

import { operationsPath, shiftMonth } from '@/entities/operation'

import { Icon } from '@/shared/components/primitives/icon'
import { Button } from '@/shared/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/components/ui/popover'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'
import { localizePath } from '@/shared/services/intl/localize-path'
import { usePageLocale } from '@/shared/services/intl/use-page-locale'

import { useOperationsPending } from './operations-pending'

const FIRST_YEAR = 2000
const LAST_YEAR = 2100

const YEARS = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, index) => FIRST_YEAR + index)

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

  const [isPickerOpen, setIsPickerOpen] = useState(false)
  const [year = '', monthNumber = ''] = month.split('-')

  const openMonth = (next: string) =>
    startTransition(() => router.replace(localizePath(operationsPath(next), locale)))

  const pickMonth = (nextYear: string, nextMonth: string) => {
    setIsPickerOpen(false)
    if (`${nextYear}-${nextMonth}` !== month) openMonth(`${nextYear}-${nextMonth}`)
  }

  const monthName = (number: number) => {
    const name = intl.formatDate(Date.UTC(2000, number - 1, 1), { month: 'long', timeZone: 'UTC' })

    return name.charAt(0).toUpperCase() + name.slice(1)
  }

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
      <h2
        aria-label={label}
        className="min-w-40 text-center text-body4-semibold first-letter:uppercase"
      >
        <Popover open={isPickerOpen} onOpenChange={setIsPickerOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              className="h-11 w-full px-2 text-body4-semibold first-letter:uppercase"
              endIcon={<Icon as={ChevronDown} className="h-4 w-4 text-muted-foreground" />}
              aria-label={intl.formatMessage({
                id: 'operations.chooseMonth',
                defaultMessage: 'Choose a month',
              })}
            >
              {label}
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            className="flex w-auto flex-row gap-2 p-3 data-[state=closed]:hidden"
          >
            <Select value={monthNumber} onValueChange={(next) => pickMonth(year, next)}>
              <SelectTrigger
                aria-label={intl.formatMessage({
                  id: 'operations.monthSelect',
                  defaultMessage: 'Month',
                })}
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
            <Select value={year} onValueChange={(next) => pickMonth(next, monthNumber)}>
              <SelectTrigger
                aria-label={intl.formatMessage({
                  id: 'operations.yearSelect',
                  defaultMessage: 'Year',
                })}
                className="w-28"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="z-120">
                {YEARS.map((value) => (
                  <SelectItem key={value} value={String(value)}>
                    {value}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </PopoverContent>
        </Popover>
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
