'use client'

import { memo } from 'react'
import { useIntl } from 'react-intl'

import { FormattedMessage } from '@/shared/components/intl'
import type { Category } from '@/entities/category'
import { formatAmount, formatOperationDetails, OperationSummary } from '@/entities/operation'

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
          'flex flex-col gap-2 rounded-theme-lg border p-3',
          isMarked && 'border-destructive',
          operation.imported && 'opacity-60',
        )}
      >
        <OperationSummary
          type={operation.type}
          description={operation.description}
          amount={formatAmount(intl, operation.amount)}
          details={formatOperationDetails(intl, operation)}
        />

        {operation.imported ? (
          <Badge variant="secondary" className="self-start">
            <FormattedMessage id="import.alreadyImported" defaultMessage="Already imported" />
          </Badge>
        ) : null}

        {operation.type === 'expense' && !operation.imported ? (
          <div className="flex flex-col gap-1 sm:max-w-xs">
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
      </li>
    )
  },
)
ReviewRow.displayName = 'ReviewRow'
