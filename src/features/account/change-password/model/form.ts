'use client'

import { useIntl } from 'react-intl'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { changePassword } from '@/entities/user'

import { validatePassword } from '@/shared/components/ui/password-input'
import { toast } from '@/shared/components/ui/toaster'
import { useHandleFormError } from '@/shared/services/error'
import { setAuthorization } from '@/shared/services/headers'

export const ChangePasswordFormSchema = z
  .object({
    currentPassword: z.string().min(1, 'Required').max(50).superRefine(validatePassword),
    newPassword: z.string().min(1, 'Required').max(50).superRefine(validatePassword),
    confirmPassword: z.string().min(1, 'Required'),
  })
  .superRefine(({ newPassword, confirmPassword }, ctx) => {
    if (newPassword !== confirmPassword) {
      ctx.addIssue({
        path: ['newPasswordConfirmation'],
        code: 'custom',
        message: 'The passwords do not match',
      })
    }
  })

export type ChangePasswordFormValues = z.infer<typeof ChangePasswordFormSchema>

const defaultValues = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
}

export interface UseChangePasswordFormProps {
  accessToken: string
  onSuccess?: () => void
}

export const useChangePasswordForm = ({ accessToken, onSuccess }: UseChangePasswordFormProps) => {
  const intl = useIntl()
  const [isTransiting] = useTransition()

  const form = useForm<ChangePasswordFormValues>({
    defaultValues,
    resolver: zodResolver(ChangePasswordFormSchema),
  })

  const isPending = form.formState.isSubmitting || isTransiting
  const handleFormError = useHandleFormError(form.setError)

  const handleSubmit = form.handleSubmit(async (values: ChangePasswordFormValues) => {
    try {
      await changePassword({
        body: values,
        headers: setAuthorization(accessToken ?? ''),
      })

      form.reset(defaultValues)

      onSuccess?.()

      toast({
        variant: 'success',
        description: intl.formatMessage({
          id: 'account.password.success',
          defaultMessage: 'Password has been updated successfully',
        }),
      })
    } catch (error) {
      handleFormError(error)
    }
  })

  return { form, isPending, handleSubmit }
}
