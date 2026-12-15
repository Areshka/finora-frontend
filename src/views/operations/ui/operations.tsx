import { FormattedMessage } from '@/shared/components/intl'
import type { Category } from '@/entities/category'
import {
  formatAmount,
  formatOperationDetails,
  type OperationMonth,
  OperationSummary,
} from '@/entities/operation'

import { Badge } from '@/shared/components/ui/badge'
import { Card } from '@/shared/components/ui/card'
import { Empty, EmptyDescription } from '@/shared/components/ui/empty'
import { Text } from '@/shared/components/ui/text'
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
    <section className="container-xl flex flex-col gap-6 py-6 md:py-10">
      <Text as="h1" variant="h4" weight="semibold">
        <FormattedMessage id="operations.title" defaultMessage="Operations" />
      </Text>

      <OperationsPending>
        <MonthSwitcher
          month={month}
          label={intl.formatDate(`${month}-01T00:00:00Z`, {
            month: 'long',
            year: 'numeric',
            timeZone: 'UTC',
          })}
        />

        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            {
              key: 'income',
              label: <FormattedMessage id="operations.income" defaultMessage="Income" />,
              total: operations.totals.income,
            },
            {
              key: 'expenses',
              label: <FormattedMessage id="operations.expenses" defaultMessage="Expenses" />,
              total: operations.totals.expenses,
            },
          ].map(({ key, label, total }) => (
            <Card key={key} className="flex flex-col gap-1 p-4" data-testid={`total-${key}`}>
              <dt className="text-body5-normal text-muted-foreground">{label}</dt>
              <dd className="text-body2-semibold">{formatAmount(intl, total)}</dd>
            </Card>
          ))}
        </dl>

        {operations.data.length ? (
          <OperationsList>
            {operations.data.map((operation) => (
              <li key={operation.id} className="flex flex-col gap-2 rounded-theme-lg border p-3">
                <OperationSummary
                  type={operation.type}
                  description={operation.description}
                  amount={formatAmount(intl, operation.amount)}
                  details={formatOperationDetails(intl, operation)}
                />
                {operation.categoryId ? (
                  <Badge variant="secondary" className="self-start">
                    {names.get(operation.categoryId)}
                  </Badge>
                ) : null}
              </li>
            ))}
          </OperationsList>
        ) : (
          <Empty className="border">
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
