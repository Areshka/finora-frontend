'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { useHandleFormError } from '@/shared/services/error'

export const VerifyCodeFormSchema = z.object({
  verifyCode: z.string().length(6, 'Verification code must be 6 characters'),
})

export type VerifyCodeFormValues = z.infer<typeof VerifyCodeFormSchema>

const defaultValues: VerifyCodeFormValues = {
  verifyCode: '',
}

export interface UseVerifyCodeFormProps {
  onSuccess: (code: string) => Promise<void>
}

export const useVerifyCodeForm = ({ onSuccess }: UseVerifyCodeFormProps) => {
  const [isPending, startTransition] = useTransition()
  const form = useForm<VerifyCodeFormValues>({
    defaultValues,
    resolver: zodResolver(VerifyCodeFormSchema),
  })

  const handleFormError = useHandleFormError(form.setError)

  const handleSubmit = form.handleSubmit((values: VerifyCodeFormValues) => {
    startTransition(async () => {
      try {
        await onSuccess(values.verifyCode)
      } catch (error) {
        // The API calls the field `code`, the form `verifyCode`
        handleFormError(error, {
          onFormFieldError: (_field, message) => form.setError('verifyCode', { message }),
        })
      }
    })
  })

  return { form, isPending, handleSubmit }
}
