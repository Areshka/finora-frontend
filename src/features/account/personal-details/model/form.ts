'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'
import { useIntl } from 'react-intl'
import { z } from 'zod'

import { type User, updateUser } from '@/entities/user'

import { toast } from '@/shared/components/ui/toaster'
import { useHandleFormError } from '@/shared/services/error'

const NAME_MAX = 100

const nameSchema = z
  .string()
  .refine((value) => value.trim().length <= NAME_MAX, 'Should be 100 characters or less')

// Both names are optional: an empty one clears the stored value
export const PersonalDetailsFormSchema = z.object({
  firstName: nameSchema,
  lastName: nameSchema,
})

export type PersonalDetailsFormValues = z.infer<typeof PersonalDetailsFormSchema>

const mapFormValuesToRequestBody = ({ firstName, lastName }: PersonalDetailsFormValues) => ({
  firstName: firstName.trim() || null,
  lastName: lastName.trim() || null,
})

export interface UsePersonalDetailsFormProps {
  user: User
}

export const usePersonalDetailsForm = ({ user }: UsePersonalDetailsFormProps) => {
  const intl = useIntl()
  const router = useRouter()
  const { data: session } = useSession()

  const form = useForm<PersonalDetailsFormValues>({
    defaultValues: {
      firstName: user.firstName ?? '',
      lastName: user.lastName ?? '',
    },
    resolver: zodResolver(PersonalDetailsFormSchema),
  })

  const handleFormError = useHandleFormError(form.setError)

  const save = useMutation({
    mutationFn: (values: PersonalDetailsFormValues) =>
      updateUser(session?.accessToken ?? '', mapFormValuesToRequestBody(values)),
  })

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      await save.mutateAsync(values)

      form.reset({ firstName: values.firstName.trim(), lastName: values.lastName.trim() })
      router.refresh()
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

  return { form, isPending: save.isPending, handleSubmit }
}
