'use client'

import { useIntl } from 'react-intl'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { UserModel, updateUser } from '@/entities/user'

import { toast } from '@/shared/components/ui/toaster'

import { stringLength } from '@/shared/schemas/validations'
import { useHandleFormError } from '@/shared/services/error'
import { setAuthorization } from '@/shared/services/headers'

export const PersonalDetailsFormSchema = z.object({
  firstName: z.string().min(1, 'First name is required').superRefine(stringLength(200, 0)),
  lastName: z.string().min(1, 'Last name is required').superRefine(stringLength(200, 0)),
})

export type PersonalDetailsFormValues = z.infer<typeof PersonalDetailsFormSchema>

export interface UsePersonalDetailsFormProps {
  user: UserModel
  accessToken: string
  onSuccess?: () => void
}

export const usePersonalDetailsForm = ({
  user,
  accessToken,
  onSuccess,
}: UsePersonalDetailsFormProps) => {
  const intl = useIntl()
  const [isTransiting] = useTransition()

  const { firstName, lastName } = user ?? {}

  const form = useForm<PersonalDetailsFormValues>({
    defaultValues: {
      firstName: firstName ?? '',
      lastName: lastName ?? '',
    },
    resolver: zodResolver(PersonalDetailsFormSchema),
  })

  const isPending = form.formState.isSubmitting || isTransiting
  const handleFormError = useHandleFormError(form.setError)

  const handleSubmit = form.handleSubmit(async (values: PersonalDetailsFormValues) => {
    try {
      await updateUser({ body: values, headers: setAuthorization(accessToken ?? '') })

      onSuccess?.()

      toast({
        variant: 'success',
        description: intl.formatMessage({
          id: 'account.personal.success',
          defaultMessage: 'Your personal details has been updated successfully',
        }),
      })
    } catch (error) {
      handleFormError(error)
    }
  })

  return { form, isPending, handleSubmit }
}
