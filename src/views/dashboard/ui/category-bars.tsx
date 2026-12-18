import { Undo2 } from 'lucide-react'
import type { IntlShape } from '@formatjs/intl'

import { FormattedMessage } from '@/shared/components/intl'
import { type Category, getCategoryColor, getCategoryIcon } from '@/entities/category'
import type { Dashboard } from '@/entities/dashboard'
import { formatAmount } from '@/entities/operation'

import { Icon } from '@/shared/components/primitives/icon'
import { cn } from '@/shared/lib/utils'

interface CategoryBarsProps {
  intl: IntlShape
  sums: Dashboard['categories']
  categories: Pick<Category, 'id' | 'name' | 'icon' | 'color'>[]
  /** The sum of what is above zero: the whole the shares are told of. */
  whole: number
}

/**
 * Expenses by category, largest first: the name, the amount as text and a bar against the
 * largest one. A sum at or below zero has no bar.
 */
export const CategoryBars = ({ intl, sums, categories, whole }: CategoryBarsProps) => {
  const found = new Map(categories.map((category) => [category.id, category]))
  const largest = Math.max(0, ...sums.map(({ amount }) => Number(amount)))

  return (
    <ul className="flex flex-col divide-y overflow-hidden rounded-theme-lg border bg-card shadow-xs">
      {sums.map(({ categoryId, amount }) => {
        const category = categoryId ? found.get(categoryId) : undefined
        const share = largest > 0 ? (Math.max(0, Number(amount)) / largest) * 100 : 0
        const color = getCategoryColor(category)

        return (
          <li key={categoryId ?? 'none'} className="flex flex-col gap-2 p-4" data-testid="category">
            <div className="flex flex-row items-center gap-3">
              <span
                aria-hidden
                className={cn(
                  'flex h-9 w-9 shrink-0 items-center justify-center rounded-full',
                  color.soft,
                  color.text,
                )}
              >
                <Icon as={category ? getCategoryIcon(category) : Undo2} className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1 wrap-anywhere text-body4-medium">
                {category?.name ?? (
                  <FormattedMessage
                    id="dashboard.refundsNoCategory"
                    defaultMessage="Refunds without a category"
                  />
                )}
              </span>
              <span className="flex shrink-0 flex-col items-end whitespace-nowrap tabular-nums">
                <span className="text-body4-semibold">
                  {formatAmount(intl, amount).replace('-', '\u2212')}
                </span>
                {share > 0 ? (
                  <span className="text-body5-medium text-muted-foreground">
                    {intl.formatNumber(Number(amount) / whole, {
                      style: 'percent',
                      maximumFractionDigits: 1,
                    })}
                  </span>
                ) : null}
              </span>
            </div>
            {share > 0 ? (
              <svg aria-hidden className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <rect width={`${share}%`} height="100%" className={color.fill} />
              </svg>
            ) : null}
          </li>
        )
      })}
    </ul>
  )
}
