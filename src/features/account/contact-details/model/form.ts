'use client'

import { useIntl } from 'react-intl'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { UserModel, updateUser } from '@/entities/user'

import { toast } from '@/shared/components/ui/toaster'

import { useHandleFormError } from '@/shared/services/error'
import { setAuthorization } from '@/shared/services/headers'

export const ContactDetailsFormSchema = z.object({
  email: z.email('Invalid email address'),
  phoneNumber: z
    .string()
    .min(1, 'Phone number is required')
    .regex(/^\+[1-9]\d{1,14}$/, {
      error: 'Please enter a valid phone number',
    }),
})

export type ContactDetailsFormValues = z.infer<typeof ContactDetailsFormSchema>

export interface UseContactDetailsFormProps {
  user: UserModel
  accessToken: string
  onSuccess?: () => void
}

export const useContactDetailsForm = ({
  user,
  accessToken,
  onSuccess,
}: UseContactDetailsFormProps) => {
  const intl = useIntl()
  const { email, phoneNumber } = user ?? {}

  const form = useForm<ContactDetailsFormValues>({
    defaultValues: {
      email: email ?? '',
      phoneNumber: phoneNumber ?? '',
    },
    resolver: zodResolver(ContactDetailsFormSchema),
  })

  const isPending = form.formState.isSubmitting
  const handleFormError = useHandleFormError(form.setError)

  const handleSubmit = form.handleSubmit(async (values: ContactDetailsFormValues) => {
    try {
      await updateUser({
        body: values,
        headers: setAuthorization(accessToken ?? ''),
      })

      onSuccess?.()

      toast({
        variant: 'success',
        description: intl.formatMessage({
          id: 'account.contact.success',
          defaultMessage: 'Your contact details has been updated successfully',
        }),
      })
    } catch (error) {
      handleFormError(error)
    }
  })

  return { form, isPending, handleSubmit }
}
