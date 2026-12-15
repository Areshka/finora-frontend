'use client'

import { CalendarIcon } from 'lucide-react'
import { enUS, uk } from 'date-fns/locale'
import { type ComponentProps, useState } from 'react'
import { useIntl } from 'react-intl'

import { Icon } from '@/shared/components/primitives/icon'
import { Button } from '@/shared/components/ui/button'
import { Calendar } from '@/shared/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/components/ui/popover'

interface DatePickerProps extends Omit<
  ComponentProps<typeof Button>,
  'value' | 'onChange' | 'min' | 'max'
> {
  /** A day as `YYYY-MM-DD`, or empty. */
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  min: string
  max: string
}

const parse = (value: string) => {
  const [year, month, day] = value.split('-').map(Number)

  return year && month && day ? new Date(year, month - 1, day) : undefined
}

const format = (date: Date) =>
  [
    String(date.getFullYear()).padStart(4, '0'),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')

/** A day chosen in the shared calendar, kept as `YYYY-MM-DD` like the form wants it. */
export const DatePicker = ({ value, onChange, min, max, ...props }: DatePickerProps) => {
  const intl = useIntl()
  const [isOpen, setIsOpen] = useState(false)
  const selected = parse(value)
  const start = parse(min)
  const end = parse(max)

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          {...props}
          type="button"
          variant="outline"
          endIcon={<Icon as={CalendarIcon} className="size-4 text-muted-foreground" aria-hidden />}
          size="md"
          className="w-full justify-between font-normal"
        >
          {selected ? intl.formatDate(selected, { dateStyle: 'medium' }) : ''}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="z-120 w-auto p-0" align="start">
        <Calendar
          mode="single"
          required
          selected={selected}
          defaultMonth={selected}
          startMonth={start}
          endMonth={end}
          disabled={(day) => format(day) < min || format(day) > max}
          captionLayout="dropdown"
          formatters={{
            formatMonthDropdown: (date) => intl.formatDate(date, { month: 'short' }),
          }}
          locale={intl.locale.startsWith('uk') ? uk : enUS}
          onSelect={(date) => {
            onChange(format(date))
            setIsOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}
