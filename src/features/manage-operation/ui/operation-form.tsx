'use client'

import { useIntl } from 'react-intl'

import { FormattedMessage } from '@/shared/components/intl'
import type { Operation } from '@/entities/operation'

import { MonthYearSelect } from '@/shared/components/common/month-year-select'
import { Button } from '@/shared/components/ui/button'
import { Checkbox } from '@/shared/components/ui/checkbox'
import {
  Form,
  FormContainer,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmitTrigger,
} from '@/shared/components/ui/form'
import { DatePicker } from '@/shared/components/ui/date-picker'
import { Input } from '@/shared/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'
import { Textarea } from '@/shared/components/ui/textarea'

import {
  DESCRIPTION_LENGTH,
  MAX_DATE,
  MIN_DATE,
  type OperationFormType,
  useOperationForm,
} from '../model/form'
import { useManageOperation } from '../model/manage-operation-context'

interface OperationFormProps {
  /** An existing operation to change; none adds a new one. */
  operation?: Operation
  onDone: () => void
}

/** A list cannot hold an empty value, so a refund without a category has its own. */
const NO_CATEGORY = 'none'

const TYPES: { type: Exclude<OperationFormType, 'transfer'>; testId: string }[] = [
  { type: 'expense', testId: 'type-expense' },
  { type: 'income', testId: 'type-income' },
]

export const OperationForm = ({ operation, onDone }: OperationFormProps) => {
  const intl = useIntl()
  const { categories, onSaved } = useManageOperation()
  const { form, handleSubmit, isPending } = useOperationForm({
    operation,
    onSaved: (month) => {
      onSaved(month)
      onDone()
    },
  })

  const type = form.watch('type')
  const isTransfer = type === 'transfer'
  const isRefund = form.watch('isRefund')
  const date = form.watch('date')
  const isLongDescription = (operation?.description.length ?? 0) > DESCRIPTION_LENGTH

  return (
    <Form {...form}>
      <FormContainer onSubmit={handleSubmit} className="flex flex-col gap-4">
        {isTransfer ? (
          <p className="text-body5-normal text-muted-foreground">
            <FormattedMessage
              id="operationForm.transferHint"
              defaultMessage="A transfer between own cards: its type cannot be changed"
            />
          </p>
        ) : (
          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <FormattedMessage id="operationForm.type" defaultMessage="Type" />
                </FormLabel>
                <div
                  role="group"
                  aria-label={intl.formatMessage({
                    id: 'operationForm.type',
                    defaultMessage: 'Type',
                  })}
                  className="grid grid-cols-2 gap-2"
                >
                  {TYPES.map((option) => (
                    <Button
                      key={option.type}
                      type="button"
                      variant={field.value === option.type ? 'primary' : 'outline'}
                      aria-pressed={field.value === option.type}
                      testID={option.testId}
                      onClick={() => field.onChange(option.type)}
                    >
                      {option.type === 'expense' ? (
                        <FormattedMessage id="operationForm.expense" defaultMessage="Expense" />
                      ) : (
                        <FormattedMessage id="operationForm.income" defaultMessage="Income" />
                      )}
                    </Button>
                  ))}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="date"
          render={({ field }) => (
            <FormItem>
              <FormLabel required>
                <FormattedMessage id="operationForm.date" defaultMessage="Date" />
              </FormLabel>
              <FormControl aria-labelledby={undefined}>
                <DatePicker
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  min={MIN_DATE}
                  max={MAX_DATE}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel required>
                <FormattedMessage id="operationForm.amount" defaultMessage="Amount, UAH" />
              </FormLabel>
              <FormControl aria-labelledby={undefined}>
                <Input {...field} inputMode="decimal" autoComplete="off" placeholder="0.00" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {type === 'income' ? (
          <FormField
            control={form.control}
            name="isRefund"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center gap-3">
                <FormControl aria-labelledby={undefined}>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={(checked) => field.onChange(checked === true)}
                  />
                </FormControl>
                <FormLabel>
                  <FormattedMessage
                    id="operationForm.refund"
                    defaultMessage="This is a refund: money given back"
                  />
                </FormLabel>
              </FormItem>
            )}
          />
        ) : null}

        {type === 'income' && !isRefund ? (
          <FormField
            control={form.control}
            name="incomeMonth"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <FormattedMessage id="operationForm.countIn" defaultMessage="Count in month" />
                </FormLabel>
                <MonthYearSelect
                  value={field.value || date.slice(0, 7)}
                  onChange={(month) => field.onChange(month === date.slice(0, 7) ? '' : month)}
                />
                <FormMessage />
              </FormItem>
            )}
          />
        ) : null}

        {type === 'income' && isRefund ? (
          <FormField
            control={form.control}
            name="categoryId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  <FormattedMessage id="operationForm.category" defaultMessage="Category" />
                </FormLabel>
                <Select
                  value={field.value || NO_CATEGORY}
                  onValueChange={(value) => field.onChange(value === NO_CATEGORY ? '' : value)}
                >
                  <FormControl aria-labelledby={undefined}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="max-h-[min(24rem,var(--radix-select-content-available-height))]">
                    <SelectItem value={NO_CATEGORY}>
                      <FormattedMessage
                        id="operationForm.noCategory"
                        defaultMessage="Without a category"
                      />
                    </SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        ) : null}

        {type === 'expense' ? (
          <FormField
            control={form.control}
            name="categoryId"
            render={({ field }) => (
              <FormItem>
                <FormLabel required>
                  <FormattedMessage id="operationForm.category" defaultMessage="Category" />
                </FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl aria-labelledby={undefined}>
                    <SelectTrigger>
                      <SelectValue
                        placeholder={intl.formatMessage({
                          id: 'import.chooseCategory',
                          defaultMessage: 'Choose a category',
                        })}
                      />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="max-h-[min(24rem,var(--radix-select-content-available-height))]">
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        ) : null}

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                <FormattedMessage id="operationForm.description" defaultMessage="Description" />
              </FormLabel>
              <FormControl aria-labelledby={undefined}>
                <Textarea
                  {...field}
                  rows={2}
                  // A longer description of a statement may stay, so nothing cuts it
                  maxLength={isLongDescription ? undefined : DESCRIPTION_LENGTH}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button type="button" variant="outline" onClick={onDone} disabled={isPending}>
            <FormattedMessage id="common.cancel" defaultMessage="Cancel" />
          </Button>
          <FormSubmitTrigger>
            <Button loading={isPending} disabled={isPending}>
              <FormattedMessage id="operationForm.save" defaultMessage="Save" />
            </Button>
          </FormSubmitTrigger>
        </div>
      </FormContainer>
    </Form>
  )
}
