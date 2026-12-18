'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { useIntl } from 'react-intl'
import { z } from 'zod'

import {
  createOperation,
  kyivToday,
  type Operation,
  type OperationInput,
  updateOperation,
} from '@/entities/operation'

import { toast } from '@/shared/components/ui/toaster'
import { useHandleFormError } from '@/shared/services/error'

export type OperationFormType = 'expense' | 'income' | 'transfer'

export interface OperationFormValues {
  type: OperationFormType
  date: string
  amount: string
  /** Empty when the operation has no category. */
  categoryId: string
  description: string
  /** For an income: money given back. */
  isRefund: boolean
  /** The month an income is moved to, `YYYY-MM`; empty is the month of its date. */
  incomeMonth: string
}

export const MIN_DATE = '2000-01-01'
export const MAX_DATE = '2100-12-31'
export const DESCRIPTION_LENGTH = 500
const AMOUNT = /^\d{1,12}([.,]\d{1,2})?$/

/** The form of a new operation, or of an existing one: the amount without its sign. */
export const toFormValues = (operation?: Operation): OperationFormValues =>
  operation
    ? {
        type: operation.type,
        date: operation.occurredAt.slice(0, 10),
        amount: operation.amount.replace(/^-/, ''),
        categoryId: operation.categoryId ?? '',
        description: operation.description,
        isRefund: operation.isRefund,
        incomeMonth: operation.incomeMonth ?? '',
      }
    : {
        type: 'expense',
        date: kyivToday(),
        amount: '',
        categoryId: '',
        description: '',
        isRefund: false,
        incomeMonth: '',
      }

/** The month the operation is counted in: the one it was moved to, or that of its date. */
export const countedMonth = ({ type, date, isRefund, incomeMonth }: OperationFormValues) =>
  (type === 'income' && !isRefund && incomeMonth) || date.slice(0, 7)

/**
 * The body the API wants: a dot in the amount, a category for an expense or a refund, a month
 * for an income moved away from its own. A description left as it was is sent as it was: a
 * statement may have written a longer one than a person can type.
 */
export const toRequestBody = (values: OperationFormValues, saved?: string) => {
  const { type, date, amount, categoryId, description, isRefund } = values
  const isMoneyBack = type === 'income' && isRefund
  const month = countedMonth(values)

  return {
    type,
    date,
    amount: amount.replace(',', '.'),
    categoryId: type === 'expense' || isMoneyBack ? categoryId || null : null,
    description: description === saved ? description : description.trim(),
    isRefund: isMoneyBack,
    incomeMonth: month === date.slice(0, 7) ? null : month,
  }
}

interface UseOperationForm {
  /** An existing operation to change; none adds a new one. */
  operation?: Operation
  /** Called once saved, with the month the operation is counted in. */
  onSaved: (month: string) => void
}

export const useOperationForm = ({ operation, onSaved }: UseOperationForm) => {
  const intl = useIntl()
  const { data: session } = useSession()
  const accessToken = session?.accessToken ?? ''

  const schema = useMemo(() => {
    const required = intl.formatMessage({
      id: 'operationForm.required',
      defaultMessage: 'This field is required',
    })

    return z
      .object({
        type: z.enum(['expense', 'income', 'transfer']),
        date: z
          .string()
          .regex(/^\d{4}-\d{2}-\d{2}$/, required)
          .refine((value) => value >= MIN_DATE && value <= MAX_DATE, {
            error: intl.formatMessage({
              id: 'operationForm.dateRange',
              defaultMessage: 'Choose a date from 2000 to 2100',
            }),
          }),
        amount: z
          .string()
          .trim()
          .min(1, required)
          .refine((value) => AMOUNT.test(value) && Number(value.replace(',', '.')) > 0, {
            error: intl.formatMessage({
              id: 'operationForm.amountInvalid',
              defaultMessage: 'Enter an amount above zero, with up to two decimals',
            }),
          }),
        categoryId: z.string(),
        description: z.string().refine(
          (value) => value.length <= DESCRIPTION_LENGTH || value === operation?.description,
          intl.formatMessage({
            id: 'operationForm.descriptionLong',
            defaultMessage: 'Use 500 characters or fewer',
          }),
        ),
        isRefund: z.boolean(),
        incomeMonth: z.string(),
      })
      .superRefine(({ type, categoryId }, ctx) => {
        if (type === 'expense' && !categoryId) {
          ctx.addIssue({ code: 'custom', path: ['categoryId'], message: required })
        }
      })
  }, [intl, operation])

  const form = useForm<OperationFormValues>({
    defaultValues: toFormValues(operation),
    resolver: zodResolver(schema),
  })
  const handleFormError = useHandleFormError(form.setError)

  const save = useMutation({
    mutationFn: (values: OperationFormValues) => {
      const body = toRequestBody(values, operation?.description)

      // A change replaces every value, so the transfer keeps its type and no category
      return operation
        ? updateOperation(accessToken, operation.id, body)
        : createOperation(accessToken, body as OperationInput)
    },
  })

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      await save.mutateAsync(values)
      toast({
        variant: 'success',
        description: operation
          ? intl.formatMessage({
              id: 'operationForm.updated',
              defaultMessage: 'The operation is updated',
            })
          : intl.formatMessage({
              id: 'operationForm.added',
              defaultMessage: 'The operation is added',
            }),
      })
      onSaved(countedMonth(values))
    } catch (error) {
      handleFormError(error)
    }
  })

  return { form, handleSubmit, isPending: save.isPending }
}
