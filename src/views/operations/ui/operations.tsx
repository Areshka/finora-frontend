import { ArrowDownLeft, ArrowUpRight, Receipt, Scale } from 'lucide-react'

import { FormattedMessage } from '@/shared/components/intl'
import { type Category, getCategoryIcon, getCategoryColor } from '@/entities/category'
import {
  formatAmount,
  formatOperationDate,
  formatOperationMeta,
  hasFilters,
  type OperationFilters,
  type OperationMonth,
  OperationSummary,
} from '@/entities/operation'

import { ClearFilters, OperationFilters as Filters } from '@/features/filter-operations'
import { AddOperation, ManageOperationProvider, OperationMenu } from '@/features/manage-operation'
import { MonthSwitcher } from '@/features/switch-month'

import { CoinsIllustration } from '@/shared/components/common/illustrations'
import { PageBanner } from '@/shared/components/common/page-banner'
import { PendingContent, PendingRegion } from '@/shared/components/common/pending-region'
import { Icon } from '@/shared/components/primitives/icon'
import { Badge } from '@/shared/components/ui/badge'
import { Card } from '@/shared/components/ui/card'
import { Empty, EmptyDescription, EmptyMedia } from '@/shared/components/ui/empty'
import { cn } from '@/shared/lib/utils'
import { getServerIntl } from '@/shared/services/intl/intl.server'
import type { Locale } from '@/shared/services/intl/i18n.config'

import { OperationsPagination } from './operations-pagination'

interface OperationsProps {
  locale: Locale
  month: string
  page: number
  filters: OperationFilters
  /** One page of the month, with the totals of the whole month. */
  operations: OperationMonth
  categories: Pick<Category, 'id' | 'name' | 'icon' | 'color'>[]
}

/** The operations of one calendar month, with its income and expenses. */
export const Operations = async ({
  locale,
  month,
  page,
  filters,
  operations,
  categories,
}: OperationsProps) => {
  const intl = await getServerIntl(locale)

  const found = new Map(categories.map((category) => [category.id, category]))
  // The difference in kopiykas, so no fraction is lost; expenses are below zero after large refunds
  const balance =
    Math.round(Number(operations.totals.income) * 100) -
    Math.round(Number(operations.totals.expenses) * 100)
  const isFiltered = hasFilters(filters)
  const monthName = (value: string) =>
    intl.formatDate(`${value}-01T00:00:00Z`, { month: 'long', year: 'numeric', timeZone: 'UTC' })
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
        <PendingRegion>
          <PageBanner
            title={<FormattedMessage id="operations.title" defaultMessage="Operations" />}
            description={
              <FormattedMessage
                id="operations.subtitle"
                defaultMessage="Everything you earned and spent in the month, with search and filters"
              />
            }
            illustration={<CoinsIllustration className="h-auto w-full" />}
            action={<AddOperation />}
          />

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <MonthSwitcher
              path="/operations"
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
                card: 'border-success-border bg-linear-to-br from-green-100 to-success dark:from-green-900',
                label: <FormattedMessage id="operations.income" defaultMessage="Income" />,
                total: operations.totals.income,
              },
              {
                key: 'expenses',
                icon: ArrowUpRight,
                chip: 'border-red-100 bg-red-100 text-red-600 dark:border-red-900 dark:bg-red-900 dark:text-red-200',
                card: 'border-red-100 bg-linear-to-br from-red-100 to-red-50 dark:border-red-900 dark:from-red-900 dark:to-red-950',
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
                    {formatAmount(intl, total).replace('-', '\u2212')}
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

          <Filters month={month} filters={filters} categories={categories} />

          {isFiltered ? (
            <p className="text-body5-normal text-muted-foreground" data-testid="found">
              <FormattedMessage
                id="operations.found"
                defaultMessage="Found: {total}"
                values={{ total: operations.total }}
              />
            </p>
          ) : null}

          {operations.data.length ? (
            <PendingContent
              as="ul"
              className="flex flex-col divide-y overflow-hidden rounded-theme-lg border bg-card shadow-xs"
            >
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
                        {operation.isRefund ? (
                          <Badge variant="outline">
                            <FormattedMessage id="operation.refund" defaultMessage="Refund" />
                          </Badge>
                        ) : null}
                        {operation.incomeMonth ? (
                          <Badge variant="outline">
                            <FormattedMessage
                              id="operation.countedIn"
                              defaultMessage="Counted in {month}"
                              values={{ month: monthName(operation.incomeMonth) }}
                            />
                          </Badge>
                        ) : null}
                        {category ? (
                          <Badge
                            variant="accent"
                            className={cn(
                              'border-transparent text-foreground',
                              getCategoryColor(category).soft,
                            )}
                            startIcon={
                              <Icon
                                as={getCategoryIcon(category)}
                                className={cn('h-3 w-3', getCategoryColor(category).text)}
                              />
                            }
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
            </PendingContent>
          ) : (
            <Empty className="border bg-card">
              <EmptyMedia variant="icon">
                <Icon as={Receipt} />
              </EmptyMedia>
              <EmptyDescription>
                {isFiltered ? (
                  <FormattedMessage
                    id="operations.nothingFound"
                    defaultMessage="No operation fits these conditions"
                  />
                ) : (
                  <FormattedMessage
                    id="operations.empty"
                    defaultMessage="There are no operations in this month"
                  />
                )}
              </EmptyDescription>
              {isFiltered ? <ClearFilters month={month} /> : null}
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
        </PendingRegion>
      </ManageOperationProvider>
    </section>
  )
}
