'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { useHandleFormError } from '@/shared/services/error'

export const ForgotPasswordFormSchema = z.object({
  email: z.email({
    error: 'Please enter a valid email address.',
  }),
})

export type ForgotPasswordFormValues = z.infer<typeof ForgotPasswordFormSchema>

const defaultValues: ForgotPasswordFormValues = {
  email: '',
}

export interface UseForgotPasswordFormProps {
  onSuccess: (email: string) => Promise<void>
}

export const useForgotPasswordForm = ({ onSuccess }: UseForgotPasswordFormProps) => {
  const [isTransiting, startTransition] = useTransition()
  const form = useForm<ForgotPasswordFormValues>({
    defaultValues,
    resolver: zodResolver(ForgotPasswordFormSchema),
  })

  const isPending = form.formState.isSubmitting || isTransiting
  const handleFormError = useHandleFormError(form.setError)

  const handleSubmit = form.handleSubmit(async (values: ForgotPasswordFormValues) => {
    startTransition(async () => {
      try {
        await onSuccess(values.email)
      } catch (error) {
        handleFormError(error)
      }
    })
  })

  return { form, isPending, handleSubmit }
}
