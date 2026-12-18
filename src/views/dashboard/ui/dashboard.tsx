import { ArrowDownLeft, ArrowUpRight, Receipt, Scale } from 'lucide-react'

import { FormattedMessage } from '@/shared/components/intl'
import { type Category, getCategoryColor } from '@/entities/category'
import type { Dashboard as MonthSums } from '@/entities/dashboard'
import { formatAmount, operationsPath } from '@/entities/operation'

import { MonthSwitcher } from '@/features/switch-month'

import { PendingContent, PendingRegion } from '@/shared/components/common/pending-region'
import { PieIllustration } from '@/shared/components/common/illustrations'
import { PageBanner } from '@/shared/components/common/page-banner'
import { Icon } from '@/shared/components/primitives/icon'
import { Card } from '@/shared/components/ui/card'
import { Empty, EmptyDescription, EmptyMedia } from '@/shared/components/ui/empty'
import { LinkBase } from '@/shared/components/primitives/link-base'
import { linkStyles } from '@/shared/components/ui/link'
import { Text } from '@/shared/components/ui/text'
import { cn } from '@/shared/lib/utils'
import { getServerIntl } from '@/shared/services/intl/intl.server'
import type { Locale } from '@/shared/services/intl/i18n.config'

import { CategoryBars } from './category-bars'
import { CategoryDonut } from './category-donut'

interface DashboardProps {
  locale: Locale
  month: string
  dashboard: MonthSums
  categories: Pick<Category, 'id' | 'name' | 'icon' | 'color'>[]
}

/** The totals of one calendar month, its expenses by category and the month before it. */
export const Dashboard = async ({ locale, month, dashboard, categories }: DashboardProps) => {
  const intl = await getServerIntl(locale)

  const amount = (value: string) => formatAmount(intl, value).replace('-', '\u2212')
  const signed = (value: string) =>
    intl
      .formatNumber(Number(value), {
        style: 'currency',
        currency: 'UAH',
        signDisplay: 'exceptZero',
      })
      .replace('-', '\u2212')
  const balance = Number(dashboard.balance)

  const found = new Map(categories.map((category) => [category.id, category]))
  const spent = dashboard.categories.filter((sum) => Number(sum.amount) > 0)
  const whole = spent.reduce((total, sum) => total + Number(sum.amount), 0)
  const slices = spent.map((sum) => {
    const share = (Number(sum.amount) / whole) * 100
    const percent = intl.formatNumber(share / 100, { style: 'percent', maximumFractionDigits: 1 })

    return {
      key: sum.categoryId ?? 'none',
      share,
      title: `${found.get(sum.categoryId ?? '')?.name ?? ''}: ${amount(sum.amount)}, ${percent}`,
      className: getCategoryColor(found.get(sum.categoryId ?? '')).stroke,
    }
  })

  const totals = [
    {
      key: 'income',
      icon: ArrowDownLeft,
      label: <FormattedMessage id="operations.income" defaultMessage="Income" />,
      value: amount(dashboard.income),
      card: 'border-success-border bg-linear-to-br from-green-100 to-success dark:from-green-900',
      chip: 'bg-green-300 text-white shadow-sm dark:bg-green-200 dark:text-green-500',
    },
    {
      key: 'expenses',
      icon: ArrowUpRight,
      label: <FormattedMessage id="operations.expenses" defaultMessage="Expenses" />,
      value: amount(dashboard.expenses),
      card: 'border-red-100 bg-linear-to-br from-red-100 to-red-50 dark:border-red-900 dark:from-red-900 dark:to-red-950',
      chip: 'bg-red-500 text-white shadow-sm dark:bg-red-200 dark:text-red-900',
    },
    {
      key: 'balance',
      icon: Scale,
      label: <FormattedMessage id="dashboard.balance" defaultMessage="Free balance" />,
      value: signed(dashboard.balance),
      tone: balance > 0 ? 'text-success-foreground' : balance < 0 ? 'text-destructive' : undefined,
      card: 'border-azure-200 bg-linear-to-br from-azure-100 to-azure-50 dark:border-azure-900 dark:from-azure-900 dark:to-azure-950',
      chip: 'bg-azure-600 text-white shadow-sm dark:bg-azure-300 dark:text-azure-950',
    },
  ]

  const details = [
    dashboard.incomeUsedPercent === null
      ? null
      : {
          key: 'used',
          label: <FormattedMessage id="dashboard.used" defaultMessage="Income used" />,
          value: intl.formatNumber(dashboard.incomeUsedPercent / 100, { style: 'percent' }),
        },
    dashboard.dailyLimit === null
      ? null
      : {
          key: 'daily',
          label: <FormattedMessage id="dashboard.dailyLimit" defaultMessage="Daily limit" />,
          value: amount(dashboard.dailyLimit),
        },
    {
      key: 'previous',
      label: (
        <FormattedMessage id="dashboard.previous" defaultMessage="Expenses of the month before" />
      ),
      value: amount(dashboard.previous.expenses),
    },
    {
      key: 'difference',
      label: (
        <FormattedMessage id="dashboard.difference" defaultMessage="Change against that month" />
      ),
      value: signed(dashboard.previous.difference),
    },
  ].filter((detail) => detail !== null)

  return (
    <section className="container-md flex flex-col gap-6 py-6 md:py-10">
      <PendingRegion>
        <PageBanner
          title={<FormattedMessage id="dashboard.title" defaultMessage="Dashboard" />}
          description={
            <FormattedMessage
              id="dashboard.subtitle"
              defaultMessage="Income, expenses and what is left this month"
            />
          }
          illustration={<PieIllustration className="h-auto w-full" />}
        />

        <div className="flex flex-col sm:flex-row">
          <MonthSwitcher
            path="/dashboard"
            month={month}
            label={intl.formatDate(`${month}-01T00:00:00Z`, {
              month: 'long',
              year: 'numeric',
              timeZone: 'UTC',
            })}
          />
        </div>

        <PendingContent className="flex flex-col gap-6">
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {totals.map(({ key, icon, label, value, tone, card, chip }) => (
              <Card
                key={key}
                className={cn('flex flex-col gap-2 p-4', card)}
                data-testid={`total-${key}`}
              >
                <dt className="flex flex-row items-center gap-2 text-body5-medium text-muted-foreground">
                  <span
                    aria-hidden
                    className={cn('flex size-8 items-center justify-center rounded-full', chip)}
                  >
                    <Icon as={icon} className="h-4 w-4" />
                  </span>
                  {label}
                </dt>
                <dd
                  className={cn(
                    'wrap-anywhere font-heading text-h5-semibold-mobile tabular-nums md:text-h5-semibold',
                    tone,
                  )}
                >
                  {value}
                </dd>
              </Card>
            ))}
          </dl>

          <Card className="p-4">
            <dl className="grid grid-cols-2 gap-4">
              {details.map(({ key, label, value }) => (
                <div key={key} className="flex min-w-0 flex-col gap-0.5" data-testid={key}>
                  <dt className="text-body5-medium text-muted-foreground">{label}</dt>
                  <dd className="wrap-anywhere text-body3-medium tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </Card>

          {dashboard.operationCount ? (
            dashboard.categories.length ? (
              <div className="flex flex-col gap-3">
                <Text as="h2" variant="h5" weight="semibold">
                  <FormattedMessage
                    id="dashboard.byCategory"
                    defaultMessage="Expenses by category"
                  />
                </Text>
                {slices.length ? (
                  <Card className="p-4">
                    <CategoryDonut
                      slices={slices}
                      label={
                        <FormattedMessage id="operations.expenses" defaultMessage="Expenses" />
                      }
                      value={amount(dashboard.expenses)}
                    />
                  </Card>
                ) : null}
                <CategoryBars
                  intl={intl}
                  sums={dashboard.categories}
                  categories={categories}
                  whole={whole}
                />
              </div>
            ) : null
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
              <div className="flex flex-row flex-wrap justify-center gap-4">
                {/* `Link` of the design system cannot be rendered by a server component */}
                <LinkBase href="/import" className={linkStyles()}>
                  <FormattedMessage id="dashboard.import" defaultMessage="Import a statement" />
                </LinkBase>
                <LinkBase href={operationsPath(month) as '/'} className={linkStyles()}>
                  <FormattedMessage id="operations.add" defaultMessage="Add an operation" />
                </LinkBase>
              </div>
            </Empty>
          )}
        </PendingContent>
      </PendingRegion>
    </section>
  )
}
