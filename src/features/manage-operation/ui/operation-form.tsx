'use client'

import { useIntl } from 'react-intl'

import { FormattedMessage } from '@/shared/components/intl'
import type { Operation } from '@/entities/operation'

import { Button } from '@/shared/components/ui/button'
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

import { MIN_DATE, MAX_DATE, type OperationFormType, useOperationForm } from '../model/form'
import { useManageOperation } from '../model/manage-operation-context'

interface OperationFormProps {
  /** An existing operation to change; none adds a new one. */
  operation?: Operation
  onDone: () => void
}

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
                <Textarea {...field} rows={2} maxLength={500} />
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
