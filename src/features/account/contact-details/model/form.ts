'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'
import { isValidPhoneNumber } from 'react-phone-number-input'
import { useIntl } from 'react-intl'
import { z } from 'zod'

import { type User, updateUser } from '@/entities/user'

import { toast } from '@/shared/components/ui/toaster'
import { useHandleFormError } from '@/shared/services/error'

// The email is shown, never edited or sent; only the phone is in the form.
// The phone is optional: an empty field clears it
export const ContactDetailsFormSchema = z.object({
  phoneNumber: z
    .string()
    .refine((value) => !value || /^\+[1-9]\d{1,14}$/.test(value), {
      error: 'Please enter a valid phone number',
      abort: true,
    })
    .refine((value) => !value || isValidPhoneNumber(value), { error: 'Invalid phone number' }),
})

export type ContactDetailsFormValues = z.infer<typeof ContactDetailsFormSchema>

export interface UseContactDetailsFormProps {
  user: User
}

export const useContactDetailsForm = ({ user }: UseContactDetailsFormProps) => {
  const intl = useIntl()
  const router = useRouter()
  const { data: session } = useSession()

  const form = useForm<ContactDetailsFormValues>({
    defaultValues: { phoneNumber: user.phoneNumber ?? '' },
    resolver: zodResolver(ContactDetailsFormSchema),
  })

  const handleFormError = useHandleFormError(form.setError)

  const save = useMutation({
    mutationFn: ({ phoneNumber }: ContactDetailsFormValues) =>
      updateUser(session?.accessToken ?? '', { phoneNumber: phoneNumber || null }),
  })

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      await save.mutateAsync(values)

      form.reset(values)
      router.refresh()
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

  return { form, isPending: save.isPending, handleSubmit }
}
