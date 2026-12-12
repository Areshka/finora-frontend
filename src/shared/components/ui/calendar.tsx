'use client'

import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import * as React from 'react'
import { DayButton, DayPicker, getDefaultClassNames } from 'react-day-picker'

import { Icon } from '@/shared/components/primitives/icon'
import { buttonVariants } from '@/shared/components/ui/button'
import { cn } from '@/shared/lib/utils'

export type CalendarProps = React.ComponentProps<typeof DayPicker> & {
  testID?: string
}

const CalendarDayButton = ({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) => {
  const defaultClassNames = getDefaultClassNames()
  const ref = React.useRef<HTMLButtonElement>(null)

  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <button
      ref={ref}
      type="button"
      data-day={day.date.toLocaleDateString()}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
          ? true
          : undefined
      }
      data-range-start={modifiers.range_start ? true : undefined}
      data-range-end={modifiers.range_end ? true : undefined}
      data-range-middle={modifiers.range_middle ? true : undefined}
      className={cn(
        buttonVariants({ variant: 'ghost' }),
        'flex aspect-square size-auto h-9 w-9 min-w-(--cell-size) flex-col gap-1 p-0 leading-none font-normal aria-selected:opacity-100 group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-[3px] group-data-[focused=true]/day:ring-ring/50 data-[range-end=true]:rounded-theme-md data-[range-end=true]:rounded-e-theme-md data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:rounded-theme-md data-[range-start=true]:rounded-s-theme-md data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground [&>span]:text-xs [&>span]:opacity-70',
        defaultClassNames.day_button,
        className,
      )}
      {...props}
    />
  )
}

const Calendar = ({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = 'label',
  formatters,
  components,
  testID,
  ...props
}: CalendarProps & {}) => {
  const defaultClassNames = getDefaultClassNames()

  // DayPicker props are a discriminated union on `mode`/`required`; spreading
  // rebuilt props needs an assertion (same pattern as shadcn + day-picker v9+).
  const dayPickerProps = {
    showOutsideDays,
    captionLayout,
    className: cn(
      'group/calendar bg-background p-3 [--cell-size:--spacing(9)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent',
      String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
      String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
      className,
    ),
    formatters: {
      formatMonthDropdown: (date: Date) => date.toLocaleString('default', { month: 'short' }),
      ...formatters,
    },
    classNames: {
      root: cn('w-fit', defaultClassNames.root),
      months: cn('relative flex flex-col gap-4 sm:flex-row', defaultClassNames.months),
      month: cn('flex w-full flex-col gap-4', defaultClassNames.month),
      nav: cn(
        'absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1',
        defaultClassNames.nav,
      ),
      button_previous: cn(
        buttonVariants({ variant: 'outline' }),
        'h-6 w-6 bg-transparent p-1 text-muted-foreground select-none aria-disabled:opacity-50',
        defaultClassNames.button_previous,
      ),
      button_next: cn(
        buttonVariants({ variant: 'outline' }),
        'h-6 w-6 bg-transparent p-1 text-muted-foreground select-none aria-disabled:opacity-50',
        defaultClassNames.button_next,
      ),
      month_caption: cn(
        'flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)',
        defaultClassNames.month_caption,
      ),
      dropdowns: cn(
        'flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-body5-medium',
        defaultClassNames.dropdowns,
      ),
      dropdown_root: cn(
        'relative rounded-theme-md border border-input shadow-xs has-focus:border-ring has-focus:ring-[3px] has-focus:ring-ring/50',
        defaultClassNames.dropdown_root,
      ),
      dropdown: cn('absolute inset-0 bg-popover opacity-0', defaultClassNames.dropdown),
      caption_label: cn(
        'text-body5-medium select-none',
        captionLayout === 'label'
          ? ''
          : 'flex h-8 items-center gap-1 rounded-theme-md pe-1 ps-2 [&>svg]:size-3.5 [&>svg]:text-muted-foreground',
        defaultClassNames.caption_label,
      ),
      month_grid: cn('w-full border-collapse', defaultClassNames.month_grid),
      weekdays: cn('flex', defaultClassNames.weekdays),
      weekday: cn(
        'flex-1 rounded-theme-md text-[0.8rem] font-normal text-muted-foreground select-none',
        defaultClassNames.weekday,
      ),
      week: cn('mt-1 flex w-full', defaultClassNames.week),
      week_number_header: cn('w-(--cell-size) select-none', defaultClassNames.week_number_header),
      week_number: cn(
        'text-[0.8rem] text-muted-foreground select-none',
        defaultClassNames.week_number,
      ),
      day: cn(
        'group/day relative aspect-square h-full w-full p-0 text-center text-body5-normal select-none [&:last-child[data-selected=true]_button]:rounded-e-theme-md',
        props.showWeekNumber
          ? '[&:nth-child(2)[data-selected=true]_button]:rounded-s-theme-md'
          : '[&:first-child[data-selected=true]_button]:rounded-s-theme-md',
        defaultClassNames.day,
      ),
      range_start: cn('rounded-s-theme-md bg-accent', defaultClassNames.range_start),
      range_middle: cn('rounded-none', defaultClassNames.range_middle),
      range_end: cn('rounded-e-theme-md bg-accent', defaultClassNames.range_end),
      today: cn(
        'rounded-theme-md bg-accent text-accent-foreground data-[selected=true]:rounded-none',
        defaultClassNames.today,
      ),
      outside: cn(
        'text-muted-foreground opacity-50 aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30',
        defaultClassNames.outside,
      ),
      disabled: cn('text-muted-foreground opacity-50', defaultClassNames.disabled),
      hidden: cn('invisible', defaultClassNames.hidden),
      ...classNames,
    },
    components: {
      Chevron: ({
        className: chevronClassName,
        orientation,
        ...chevronProps
      }: React.ComponentProps<'svg'> & { orientation?: 'left' | 'right' | 'up' | 'down' }) => {
        if (orientation === 'left') {
          return (
            <Icon
              as={ChevronLeft}
              className={cn('h-4 w-4', chevronClassName)}
              data-testid={testID ? `${testID}-prev` : undefined}
              {...chevronProps}
            />
          )
        }

        if (orientation === 'right') {
          return (
            <Icon
              as={ChevronRight}
              className={cn('h-4 w-4', chevronClassName)}
              data-testid={testID ? `${testID}-next` : undefined}
              {...chevronProps}
            />
          )
        }

        return (
          <Icon as={ChevronDown} className={cn('h-4 w-4', chevronClassName)} {...chevronProps} />
        )
      },
      DayButton: CalendarDayButton,
      WeekNumber: ({ children, ...weekNumberProps }: React.ComponentProps<'td'>) => (
        <td {...weekNumberProps}>
          <div className="flex size-(--cell-size) items-center justify-center text-center">
            {children}
          </div>
        </td>
      ),
      ...components,
    },
    ...props,
  } as CalendarProps

  return (
    <div data-testid={testID}>
      <DayPicker {...dayPickerProps} />
    </div>
  )
}
Calendar.displayName = 'Calendar'

export { Calendar, CalendarDayButton }
