import { ArrowDownLeft, ArrowLeftRight, ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'

import { FormattedMessage } from '@/shared/components/intl'
import { Icon } from '@/shared/components/primitives/icon'
import { Badge } from '@/shared/components/ui/badge'
import { cn } from '@/shared/lib/utils'

import type { Operation } from '../api/api'

interface OperationSummaryProps extends Pick<Operation, 'type' | 'description'> {
  /** The amount, already formatted for the language of the screen. */
  amount: string
  /** The day and the time, already formatted. */
  date: string
  /** The card and the bank's word, already formatted as one line. */
  meta?: string
  /** What goes under the details: a category, a status or a control. */
  children?: ReactNode
}

const KIND = {
  income: {
    icon: ArrowDownLeft,
    chip: 'border-success-border bg-green-100 text-success-foreground',
  },
  expense: {
    icon: ArrowUpRight,
    chip: 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-200',
  },
  transfer: { icon: ArrowLeftRight, chip: 'border-info-border bg-info text-info-foreground' },
} as const

/**
 * What an operation is: the description and the amount, then when, which card and the bank's word.
 * The kind shows as an icon and as the sign of the amount, never as a colour alone.
 */
export const OperationSummary = ({
  type,
  description,
  amount,
  date,
  meta,
  children,
}: OperationSummaryProps) => {
  const when = (
    <>
      <span className="text-foreground">{date}</span>
      {meta ? (
        <>
          <span aria-hidden> · </span>
          {meta}
        </>
      ) : null}
    </>
  )

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex min-w-0 flex-row items-start gap-3">
        <span
          aria-hidden
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-transparent',
            KIND[type].chip,
          )}
        >
          <Icon as={KIND[type].icon} className="h-5 w-5" />
        </span>

        <div
          className={cn(
            'flex min-w-0 flex-1 flex-col gap-0.5',
            !description && 'min-h-10 justify-center',
          )}
        >
          <div className="flex flex-row items-start justify-between gap-3">
            {/* A manual operation may have no description: the date then takes its place */}
            {description ? (
              <p className="min-w-0 wrap-anywhere text-body4-medium text-foreground">
                {description}
              </p>
            ) : (
              <p className="min-w-0 wrap-anywhere text-body5-normal text-muted-foreground">
                {when}
              </p>
            )}
            <p
              className={cn(
                'shrink-0 whitespace-nowrap text-right text-body4-semibold tabular-nums',
                type === 'income' && 'text-success-foreground',
                type === 'transfer' && 'text-muted-foreground',
              )}
            >
              {type === 'income' ? '+' : null}
              {amount.replace(/^-/, '\u2212')}
            </p>
          </div>

          {description ? (
            <p className="wrap-anywhere text-body5-normal text-muted-foreground">{when}</p>
          ) : null}
        </div>
      </div>

      {type === 'transfer' || children ? (
        // Under the icon too on a phone, so a control can use the whole width
        <div className="flex flex-col items-start gap-2 sm:pl-[3.25rem]">
          {type === 'transfer' ? (
            <Badge variant="outline">
              <FormattedMessage
                id="operation.transfer"
                defaultMessage="Transfer between own cards"
              />
            </Badge>
          ) : null}
          {children}
        </div>
      ) : null}
    </div>
  )
}
