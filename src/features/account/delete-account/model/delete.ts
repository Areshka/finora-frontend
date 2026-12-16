'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { signOut, useSession } from 'next-auth/react'
import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { useIntl } from 'react-intl'
import { z } from 'zod'

import { deleteAccount } from '@/entities/user'

import { useHandleFormError } from '@/shared/services/error'

/** Case and spaces do not matter. */
const normalize = (value: string, locale: string) =>
  value.replace(/\s/g, '').toLocaleUpperCase(locale)

const DeleteAccountFormSchema = z.object({
  confirmation: z.string(),
  currentPassword: z.string(),
})

export type DeleteAccountFormValues = z.infer<typeof DeleteAccountFormSchema>

const defaultValues: DeleteAccountFormValues = { confirmation: '', currentPassword: '' }

export interface UseDeleteAccountProps {
  hasPassword: boolean
}

export const useDeleteAccount = ({ hasPassword }: UseDeleteAccountProps) => {
  const intl = useIntl()
  const { data: session } = useSession()

  // ВИДАЛИТИ in Ukrainian, DELETE in English
  const word = intl.formatMessage({ id: 'account.delete.word', defaultMessage: 'DELETE' })

  const schema = useMemo(
    () =>
      DeleteAccountFormSchema.superRefine(({ currentPassword }, ctx) => {
        if (hasPassword && !currentPassword) {
          ctx.addIssue({ path: ['currentPassword'], code: 'custom', message: 'Required' })
        }
      }),
    [hasPassword],
  )

  const form = useForm<DeleteAccountFormValues>({
    defaultValues,
    resolver: zodResolver(schema),
  })

  const handleFormError = useHandleFormError(form.setError)

  const remove = useMutation({
    mutationFn: ({ currentPassword }: DeleteAccountFormValues) =>
      deleteAccount(session?.accessToken ?? '', hasPassword ? currentPassword : undefined),
  })

  const confirmation = form.watch('confirmation')
  const isConfirmed = normalize(confirmation, intl.locale) === normalize(word, intl.locale)

  const handleSubmit = form.handleSubmit(async (values) => {
    if (!isConfirmed) return

    try {
      await remove.mutateAsync(values)

      // No `router.refresh()`: the page has no session any more and would answer 401
      await signOut({ callbackUrl: '/' })
    } catch (error) {
      handleFormError(error)
    }
  })

  return {
    form,
    word,
    isConfirmed,
    isPending: remove.isPending || remove.isSuccess,
    handleSubmit,
  }
}
