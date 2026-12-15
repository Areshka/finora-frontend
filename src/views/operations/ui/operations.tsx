import { ArrowDownLeft, ArrowUpRight, Receipt } from 'lucide-react'

import { FormattedMessage } from '@/shared/components/intl'
import type { Category } from '@/entities/category'
import {
  formatAmount,
  formatOperationDate,
  formatOperationMeta,
  type OperationMonth,
  OperationSummary,
} from '@/entities/operation'

import { Icon } from '@/shared/components/primitives/icon'
import { Badge } from '@/shared/components/ui/badge'
import { Card } from '@/shared/components/ui/card'
import { Empty, EmptyDescription, EmptyMedia } from '@/shared/components/ui/empty'
import { Text } from '@/shared/components/ui/text'
import { cn } from '@/shared/lib/utils'
import { getServerIntl } from '@/shared/services/intl/intl.server'
import type { Locale } from '@/shared/services/intl/i18n.config'

import { MonthSwitcher } from './month-switcher'
import { OperationsList, OperationsPending } from './operations-pending'
import { OperationsPagination } from './operations-pagination'

interface OperationsProps {
  locale: Locale
  month: string
  page: number
  /** One page of the month, with the totals of the whole month. */
  operations: OperationMonth
  categories: Pick<Category, 'id' | 'name'>[]
}

/** The operations of one calendar month, with its income and expenses. */
export const Operations = async ({
  locale,
  month,
  page,
  operations,
  categories,
}: OperationsProps) => {
  const intl = await getServerIntl(locale)

  const names = new Map(categories.map(({ id, name }) => [id, name]))
  const totalPages = Math.max(1, Math.ceil(operations.total / operations.pageSize))

  return (
    <section className="container-md flex flex-col gap-6 py-6 md:py-10">
      <OperationsPending>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Text as="h1" variant="h4" weight="semibold">
            <FormattedMessage id="operations.title" defaultMessage="Operations" />
          </Text>

          <MonthSwitcher
            month={month}
            label={intl.formatDate(`${month}-01T00:00:00Z`, {
              month: 'long',
              year: 'numeric',
              timeZone: 'UTC',
            })}
          />
        </div>

        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            {
              key: 'income',
              icon: ArrowDownLeft,
              chip: 'border-success-border bg-success text-success-foreground',
              label: <FormattedMessage id="operations.income" defaultMessage="Income" />,
              total: operations.totals.income,
            },
            {
              key: 'expenses',
              icon: ArrowUpRight,
              chip: 'bg-muted text-foreground',
              label: <FormattedMessage id="operations.expenses" defaultMessage="Expenses" />,
              total: operations.totals.expenses,
            },
          ].map(({ key, icon, chip, label, total }) => (
            <Card
              key={key}
              className="flex flex-row items-center gap-4 p-4"
              data-testid={`total-${key}`}
            >
              <span
                aria-hidden
                className={cn(
                  'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-transparent',
                  chip,
                )}
              >
                <Icon as={icon} className="h-5 w-5" />
              </span>
              <div className="flex min-w-0 flex-col gap-0.5">
                <dt className="text-body5-medium text-muted-foreground">{label}</dt>
                <dd className="font-heading text-h5-semibold-mobile tabular-nums md:text-h5-semibold">
                  {formatAmount(intl, total)}
                </dd>
              </div>
            </Card>
          ))}
        </dl>

        {operations.data.length ? (
          <OperationsList>
            {operations.data.map((operation) => (
              <li key={operation.id} className="p-4">
                <OperationSummary
                  type={operation.type}
                  description={operation.description}
                  amount={formatAmount(intl, operation.amount)}
                  date={formatOperationDate(intl, operation)}
                  meta={formatOperationMeta(operation)}
                >
                  {operation.categoryId ? (
                    <Badge variant="accent">{names.get(operation.categoryId)}</Badge>
                  ) : null}
                </OperationSummary>
              </li>
            ))}
          </OperationsList>
        ) : (
          <Empty className="border bg-card">
            <EmptyMedia variant="icon">
              <Icon as={Receipt} />
            </EmptyMedia>
            <EmptyDescription>
              <FormattedMessage
                id="operations.empty"
                defaultMessage="There are no operations in this month"
              />
            </EmptyDescription>
          </Empty>
        )}

        {totalPages > 1 ? (
          <div className="flex flex-col items-center gap-3">
            <p className="text-body5-normal text-muted-foreground" data-testid="page-of">
              <FormattedMessage
                id="operations.pageOf"
                defaultMessage="Page {page} of {totalPages}"
                values={{ page, totalPages }}
              />
            </p>
            <OperationsPagination page={page} totalPages={totalPages} />
          </div>
        ) : null}
      </OperationsPending>
    </section>
  )
}
