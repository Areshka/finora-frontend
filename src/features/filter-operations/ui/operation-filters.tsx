'use client'

import { Search } from 'lucide-react'
import { useId } from 'react'
import { useIntl } from 'react-intl'

import { FormattedMessage } from '@/shared/components/intl'
import type { Category } from '@/entities/category'
import { hasFilters, type OperationFilters as Values, SEARCH_LENGTH } from '@/entities/operation'

import { Icon } from '@/shared/components/primitives/icon'
import { Input } from '@/shared/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'

import { type FilterError, useFilters } from '../model/use-filters'

import { ClearFilters } from './clear-filters'

/** A list cannot hold an empty value, so "any category" has its own. */
const ANY = 'any'

interface OperationFiltersProps {
  month: string
  filters: Values
  categories: Pick<Category, 'id' | 'name'>[]
}

const ErrorText = ({ id, error }: { id: string; error?: FilterError }) =>
  error ? (
    <p id={id} role="alert" className="text-body5-normal text-destructive">
      {error === 'amount' ? (
        <FormattedMessage id="filters.amountInvalid" defaultMessage="Enter a number" />
      ) : (
        <FormattedMessage id="filters.amountOrder" defaultMessage="Less than the amount from" />
      )}
    </p>
  ) : null

/** Search by the description, the category and the bounds of the amount, within one month. */
export const OperationFilters = ({ month, filters, categories }: OperationFiltersProps) => {
  const intl = useIntl()
  const { draft, change, fromError, toError } = useFilters(month, filters)
  const fromId = useId()
  const toId = useId()

  const searchLabel = intl.formatMessage({
    id: 'filters.search',
    defaultMessage: 'Search in descriptions',
  })
  const fromLabel = intl.formatMessage({ id: 'filters.from', defaultMessage: 'Amount from' })
  const toLabel = intl.formatMessage({ id: 'filters.to', defaultMessage: 'Amount to' })

  return (
    <div role="search" className="flex flex-col gap-2">
      <Input
        type="search"
        value={draft.search}
        maxLength={SEARCH_LENGTH}
        onChange={(search) => change({ search })}
        startIcon={<Icon as={Search} className="h-4 w-4" />}
        aria-label={searchLabel}
        placeholder={searchLabel}
      />

      <div className="grid grid-cols-2 items-start gap-2 sm:grid-cols-4">
        <div className="col-span-2">
          <Select
            value={draft.category || ANY}
            onValueChange={(value) => change({ category: value === ANY ? '' : value }, 0)}
          >
            <SelectTrigger
              aria-label={intl.formatMessage({
                id: 'filters.category',
                defaultMessage: 'Category',
              })}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="max-h-[min(24rem,var(--radix-select-content-available-height))]">
              <SelectItem value={ANY}>
                <FormattedMessage id="filters.anyCategory" defaultMessage="All categories" />
              </SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <Input
            inputMode="decimal"
            autoComplete="off"
            value={draft.from}
            onChange={(from) => change({ from })}
            aria-label={fromLabel}
            placeholder={fromLabel}
            aria-invalid={!!fromError}
            aria-describedby={fromError ? fromId : undefined}
          />
          <ErrorText id={fromId} error={fromError} />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <Input
            inputMode="decimal"
            autoComplete="off"
            value={draft.to}
            onChange={(to) => change({ to })}
            aria-label={toLabel}
            placeholder={toLabel}
            aria-invalid={!!toError}
            aria-describedby={toError ? toId : undefined}
          />
          <ErrorText id={toId} error={toError} />
        </div>
      </div>

      {hasFilters(filters) ? (
        <div className="flex flex-row justify-end">
          <ClearFilters month={month} />
        </div>
      ) : null}
    </div>
  )
}
