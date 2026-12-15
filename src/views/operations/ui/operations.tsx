import { ArrowDownLeft, ArrowUpRight, Receipt, Scale } from 'lucide-react'

import { FormattedMessage } from '@/shared/components/intl'
import { type Category, getCategoryIcon, getCategoryTone } from '@/entities/category'
import {
  formatAmount,
  formatOperationDate,
  formatOperationMeta,
  type OperationMonth,
  OperationSummary,
} from '@/entities/operation'

import { AddOperation, ManageOperationProvider, OperationMenu } from '@/features/manage-operation'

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
  categories: Pick<Category, 'id' | 'name' | 'icon'>[]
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

  const found = new Map(categories.map((category) => [category.id, category]))
  // The difference in kopiykas, so no fraction is lost; the API may send expenses with or without a minus
  const balance =
    Math.round(Number(operations.totals.income) * 100) -
    Math.abs(Math.round(Number(operations.totals.expenses) * 100))
  const balanceAmount = intl
    .formatNumber(balance / 100, {
      style: 'currency',
      currency: 'UAH',
      signDisplay: 'exceptZero',
    })
    .replace('-', '\u2212')
  const balanceTone =
    balance > 0 ? 'text-success-foreground' : balance < 0 ? 'text-destructive' : undefined
  const totalPages = Math.max(1, Math.ceil(operations.total / operations.pageSize))

  return (
    <section className="container-md flex flex-col gap-6 py-6 md:py-10">
      <ManageOperationProvider categories={categories} month={month}>
        <OperationsPending>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Text as="h1" variant="h4" weight="semibold">
              <FormattedMessage id="operations.title" defaultMessage="Operations" />
            </Text>

            <AddOperation />
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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
                chip: 'border-success-border bg-green-100 text-success-foreground',
                card: 'border-success-border bg-success',
                label: <FormattedMessage id="operations.income" defaultMessage="Income" />,
                total: operations.totals.income,
              },
              {
                key: 'expenses',
                icon: ArrowUpRight,
                chip: 'border-red-100 bg-red-100 text-red-600 dark:border-red-900 dark:bg-red-900 dark:text-red-200',
                card: 'border-red-100 bg-red-50 dark:border-red-900 dark:bg-red-950',
                label: <FormattedMessage id="operations.expenses" defaultMessage="Expenses" />,
                total: operations.totals.expenses,
              },
            ].map(({ key, icon, chip, card, label, total }) => (
              <Card
                key={key}
                className={cn('flex flex-row items-center gap-4 p-4', card)}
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
            <Card
              className={cn(
                'flex flex-row items-center gap-4 p-4 sm:col-span-2',
                balance > 0 && 'border-success-border bg-success',
                balance < 0 && 'border-red-100 bg-red-50 dark:border-red-900 dark:bg-red-950',
              )}
              data-testid="total-balance"
            >
              <span
                aria-hidden
                className={cn(
                  'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-transparent bg-muted text-foreground',
                  balance > 0 && 'bg-green-100 text-success-foreground',
                  balance < 0 && 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-200',
                )}
              >
                <Icon as={Scale} className="h-5 w-5" />
              </span>
              <div className="flex min-w-0 flex-col gap-0.5">
                <dt className="text-body5-medium text-muted-foreground">
                  <FormattedMessage id="operations.balance" defaultMessage="Difference" />
                </dt>
                <dd
                  className={cn(
                    'font-heading text-h5-semibold-mobile tabular-nums md:text-h5-semibold',
                    balanceTone,
                  )}
                >
                  {balanceAmount}
                </dd>
              </div>
            </Card>
          </dl>

          {operations.data.length ? (
            <OperationsList>
              {operations.data.map((operation) => {
                const category = operation.categoryId ? found.get(operation.categoryId) : undefined

                return (
                  <li key={operation.id} className="flex flex-row items-start gap-1 p-4">
                    <div className="min-w-0 flex-1">
                      <OperationSummary
                        type={operation.type}
                        description={operation.description}
                        amount={formatAmount(intl, operation.amount)}
                        date={formatOperationDate(intl, operation)}
                        meta={formatOperationMeta(operation)}
                      >
                        {category ? (
                          <Badge
                            variant="accent"
                            className={getCategoryTone(category.id)}
                            startIcon={<Icon as={getCategoryIcon(category)} className="h-3 w-3" />}
                          >
                            {category.name}
                          </Badge>
                        ) : null}
                      </OperationSummary>
                    </div>
                    <OperationMenu operation={operation} />
                  </li>
                )
              })}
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
      </ManageOperationProvider>
    </section>
  )
}
