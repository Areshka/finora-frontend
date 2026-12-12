'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { validatePassword } from '@/shared/components/ui/password-input'
import { useHandleFormError } from '@/shared/services/error'

export const ResetPasswordFormSchema = z
  .object({
    newPassword: z.string().max(50).superRefine(validatePassword),
    confirmPassword: z.string().min(1, 'Required'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    error: 'The passwords do not match',
    path: ['confirmPassword'],
  })

export type ResetPasswordFormValues = z.infer<typeof ResetPasswordFormSchema>

const defaultValues: ResetPasswordFormValues = {
  newPassword: '',
  confirmPassword: '',
}

export interface UseResetPasswordFormProps {
  onSuccess: (values: ResetPasswordFormValues) => Promise<void>
}

export const useResetPasswordForm = ({ onSuccess }: UseResetPasswordFormProps) => {
  const [isTransiting, startTransition] = useTransition()

  const form = useForm<ResetPasswordFormValues>({
    defaultValues,
    resolver: zodResolver(ResetPasswordFormSchema),
  })

  const isPending = form.formState.isSubmitting || isTransiting
  const handleFormError = useHandleFormError(form.setError)

  const handleSubmit = form.handleSubmit(async (values: ResetPasswordFormValues) => {
    startTransition(async () => {
      try {
        await onSuccess(values)
      } catch (error) {
        handleFormError(error)
      }
    })
  })

  return { form, isPending, handleSubmit }
}
