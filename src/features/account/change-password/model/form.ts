'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { useIntl } from 'react-intl'
import { z } from 'zod'

import { changePassword } from '@/entities/user'

import { validatePassword } from '@/shared/components/ui/password-input'
import { toast } from '@/shared/components/ui/toaster'
import { useHandleFormError } from '@/shared/services/error'

/**
 * An account made with Google has no password yet (`hasPassword` is false): it asks for the new
 * one only. The current password is checked by the API, so here it only has to be filled in.
 */
const createSchema = (hasPassword: boolean) =>
  z
    .object({
      currentPassword: z.string(),
      newPassword: z.string().max(50).superRefine(validatePassword),
      confirmPassword: z.string().min(1, 'Required'),
    })
    .superRefine(({ currentPassword, newPassword, confirmPassword }, ctx) => {
      if (hasPassword && !currentPassword) {
        ctx.addIssue({ path: ['currentPassword'], code: 'custom', message: 'Required' })
      }

      if (newPassword !== confirmPassword) {
        ctx.addIssue({
          path: ['confirmPassword'],
          code: 'custom',
          message: 'The passwords do not match',
        })
      }
    })

export type ChangePasswordFormValues = z.infer<ReturnType<typeof createSchema>>

const defaultValues: ChangePasswordFormValues = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
}

export interface UseChangePasswordFormProps {
  hasPassword: boolean
}

export const useChangePasswordForm = ({ hasPassword }: UseChangePasswordFormProps) => {
  const intl = useIntl()
  const router = useRouter()
  const { data: session } = useSession()
  const schema = useMemo(() => createSchema(hasPassword), [hasPassword])

  const form = useForm<ChangePasswordFormValues>({
    defaultValues,
    resolver: zodResolver(schema),
  })

  const handleFormError = useHandleFormError(form.setError)

  const change = useMutation({
    mutationFn: ({ currentPassword, newPassword, confirmPassword }: ChangePasswordFormValues) =>
      changePassword(session?.accessToken ?? '', {
        currentPassword: hasPassword ? currentPassword : undefined,
        newPassword,
        confirmPassword,
      }),
  })

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      await change.mutateAsync(values)

      form.reset(defaultValues)
      // So that `hasPassword` of an account that has just set one becomes true
      router.refresh()
      toast({
        variant: 'success',
        description: hasPassword
          ? intl.formatMessage({
              id: 'account.password.success',
              defaultMessage: 'Password has been updated successfully',
            })
          : intl.formatMessage({
              id: 'account.password.setSuccess',
              defaultMessage: 'Password has been set',
            }),
      })
    } catch (error) {
      handleFormError(error)
    }
  })

  return { form, isPending: change.isPending, handleSubmit }
}
