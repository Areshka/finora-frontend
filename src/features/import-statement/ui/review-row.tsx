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
import { Button } from '@/shared/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'
import { cn } from '@/shared/lib/utils'

import type { PreviewedOperation } from '../api/api'
import { isMissingCategory, needsAnswer } from '../model/use-import-statement'

interface ReviewRowProps {
  row: number
  operation: PreviewedOperation
  categories: Category[]
  categoryId?: string
  /** The answer about a possible match: true is "the same operation", false is "different". */
  answer?: boolean
  isMarked: boolean
  onChooseCategory: (row: number, categoryId: string) => void
  onAnswer: (row: number, isSame: boolean) => void
}

export const ReviewRow = memo(
  ({
    row,
    operation,
    categories,
    categoryId,
    answer,
    isMarked,
    onChooseCategory,
    onAnswer,
  }: ReviewRowProps) => {
    const intl = useIntl()
    const label = intl.formatMessage({ id: 'import.category', defaultMessage: 'Category' })
    const errorId = `category-error-${row}`
    const answerId = `match-error-${row}`
    const { possibleMatch } = operation
    const isSame = answer === true
    const isCategoryMissing = isMarked && isMissingCategory(operation, categoryId, answer)
    const isAnswerMissing = isMarked && needsAnswer(operation, answer)

    return (
      <li
        className={cn(
          'flex flex-col rounded-theme-lg border bg-card p-4 shadow-xs',
          operation.imported && 'border-dashed bg-muted/50 shadow-none',
          isMarked && (isCategoryMissing || isAnswerMissing) && 'border-destructive',
          isSame && 'border-dashed bg-muted/50 shadow-none',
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

          {possibleMatch && !operation.imported ? (
            <div
              role="group"
              aria-labelledby={`match-${row}`}
              className="flex w-full flex-col gap-2 rounded-theme-md border border-warning-border bg-warning p-3"
              data-testid="possible-match"
            >
              <p id={`match-${row}`} className="text-body5-medium">
                <FormattedMessage
                  id="import.matchQuestion"
                  defaultMessage="This may be the manual operation you added: {description}, {date}, {amount}. Is it the same operation?"
                  values={{
                    description: possibleMatch.description,
                    date: formatOperationDate(intl, possibleMatch),
                    amount: formatAmount(intl, possibleMatch.amount),
                  }}
                />
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  id={`match-yes-${row}`}
                  type="button"
                  size="sm"
                  variant={answer === true ? 'primary' : 'outline'}
                  aria-pressed={answer === true}
                  onClick={() => onAnswer(row, true)}
                >
                  <FormattedMessage id="import.matchYes" defaultMessage="Yes" />
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={answer === false ? 'primary' : 'outline'}
                  aria-pressed={answer === false}
                  onClick={() => onAnswer(row, false)}
                >
                  <FormattedMessage id="import.matchNo" defaultMessage="No" />
                </Button>
              </div>
              {answer === true ? (
                <p className="text-body5-normal text-muted-foreground">
                  <FormattedMessage
                    id="import.matchKept"
                    defaultMessage="This row is not saved: the manual operation stays"
                  />
                </p>
              ) : null}
              {isAnswerMissing ? (
                <p id={answerId} role="alert" className="text-body5-normal text-destructive">
                  <FormattedMessage
                    id="import.matchRequired"
                    defaultMessage="Answer this question to save"
                  />
                </p>
              ) : null}
            </div>
          ) : null}

          {operation.type === 'expense' && !operation.imported && !isSame ? (
            <div className="flex w-full flex-col gap-1 sm:max-w-xs">
              <Select
                value={categoryId ?? ''}
                onValueChange={(value: string) => onChooseCategory(row, value)}
                aria-invalid={isCategoryMissing}
              >
                <SelectTrigger
                  id={`category-${row}`}
                  size="sm"
                  aria-label={label}
                  aria-describedby={isCategoryMissing ? errorId : undefined}
                  className={cn(
                    'h-11 text-body5-medium sm:h-10',
                    // Still waiting for a category: an open field, not an error yet
                    !categoryId && !isCategoryMissing && 'border-warning-border bg-warning',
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
              {isCategoryMissing ? (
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
