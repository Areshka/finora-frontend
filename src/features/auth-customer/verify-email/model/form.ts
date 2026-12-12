'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { verifyEmail } from '@/entities/auth'

import { useHandleFormError } from '@/shared/services/error'
import { setAuthorization } from '@/shared/services/headers'

export const VerifyEmailFormSchema = z.object({
  verifyCode: z.string().length(6, 'Verification code must be 6 characters'),
})

export type VerifyEmailFormValues = z.infer<typeof VerifyEmailFormSchema>

const defaultValues: VerifyEmailFormValues = {
  verifyCode: '',
}

export interface VerifyEmailData {
  accessToken: string
  refreshToken: string
}

export interface UseVerifyEmailFormProps {
  accessToken: string
  onSuccess: (data: VerifyEmailData) => Promise<void>
}

export const useVerifyEmailForm = ({ accessToken, onSuccess }: UseVerifyEmailFormProps) => {
  const form = useForm<VerifyEmailFormValues>({
    defaultValues,
    resolver: zodResolver(VerifyEmailFormSchema),
  })

  const handleFormError = useHandleFormError(form.setError)
  const isPending = form.formState.isSubmitting

  const handleSubmit = form.handleSubmit(async (values: VerifyEmailFormValues) => {
    try {
      const data = await verifyEmail({
        body: { code: values.verifyCode },
        headers: setAuthorization(accessToken ?? ''),
      })

      await onSuccess(data)
    } catch (error) {
      // The API calls the field `code`, the form `verifyCode`
      handleFormError(error, {
        onFormFieldError: (_field, message) => form.setError('verifyCode', { message }),
      })
    }
  })

  return { form, isPending, handleSubmit }
}
