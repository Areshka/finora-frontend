'use client'

import { Check } from 'lucide-react'
import { memo } from 'react'
import { useIntl } from 'react-intl'

import { FormattedMessage } from '@/shared/components/intl'
import type { Category } from '@/entities/category'
import {
  formatAmount,
  formatOperationDate,
  formatOperationMeta,
  OperationSummary,
} from '@/entities/operation'

import { Icon } from '@/shared/components/primitives/icon'
import { Badge } from '@/shared/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'
import { cn } from '@/shared/lib/utils'

import type { PreviewedOperation } from '../api/api'

interface ReviewRowProps {
  row: number
  operation: PreviewedOperation
  categories: Category[]
  categoryId?: string
  isMarked: boolean
  onChooseCategory: (row: number, categoryId: string) => void
}

export const ReviewRow = memo(
  ({ row, operation, categories, categoryId, isMarked, onChooseCategory }: ReviewRowProps) => {
    const intl = useIntl()
    const label = intl.formatMessage({ id: 'import.category', defaultMessage: 'Category' })
    const errorId = `category-error-${row}`

    return (
      <li
        className={cn(
          'flex flex-col rounded-theme-lg border bg-card p-4 shadow-xs',
          operation.imported && 'border-dashed bg-muted/50 shadow-none',
          isMarked && 'border-destructive',
        )}
      >
        <OperationSummary
          type={operation.type}
          description={operation.description}
          amount={formatAmount(intl, operation.amount)}
          date={formatOperationDate(intl, operation)}
          meta={formatOperationMeta(operation)}
        >
          {operation.imported ? (
            <Badge variant="outline" startIcon={<Icon as={Check} className="h-3 w-3" />}>
              <FormattedMessage id="import.alreadyImported" defaultMessage="Already imported" />
            </Badge>
          ) : null}

          {operation.type === 'expense' && !operation.imported ? (
            <div className="flex w-full flex-col gap-1 sm:max-w-xs">
              <Select
                value={categoryId ?? ''}
                onValueChange={(value: string) => onChooseCategory(row, value)}
                aria-invalid={isMarked}
              >
                <SelectTrigger
                  id={`category-${row}`}
                  size="sm"
                  aria-label={label}
                  aria-describedby={isMarked ? errorId : undefined}
                  className={cn(
                    'h-11 text-body5-medium sm:h-10',
                    // Still waiting for a category: an open field, not an error yet
                    !categoryId && !isMarked && 'border-warning-border bg-warning',
                    categoryId && 'bg-muted/50',
                  )}
                >
                  <SelectValue
                    placeholder={intl.formatMessage({
                      id: 'import.chooseCategory',
                      defaultMessage: 'Choose a category',
                    })}
                  />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {isMarked ? (
                <p id={errorId} className="text-body5-normal text-destructive">
                  <FormattedMessage
                    id="import.categoryRequired"
                    defaultMessage="This expense needs a category"
                  />
                </p>
              ) : null}
            </div>
          ) : null}
        </OperationSummary>
      </li>
    )
  },
)
ReviewRow.displayName = 'ReviewRow'
