'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { createGoogleAccount } from '@/entities/auth'

import { useHandleFormError } from '@/shared/services/error'

const GoogleSignUpFormSchema = z.object({
  terms: z
    .boolean()
    .refine((val) => val === true, { error: 'You must accept terms and conditions' }),
})

type GoogleSignUpFormValues = z.infer<typeof GoogleSignUpFormSchema>

export interface GoogleSignUpSuccessData {
  accessToken: string
  refreshToken: string
}

export interface UseGoogleSignUpFormProps {
  ticket: string
  onSuccess: (data: GoogleSignUpSuccessData) => Promise<void>
  onError: (error: unknown) => void
}

export const useGoogleSignUpForm = ({ ticket, onSuccess, onError }: UseGoogleSignUpFormProps) => {
  const form = useForm<GoogleSignUpFormValues>({
    defaultValues: { terms: false },
    resolver: zodResolver(GoogleSignUpFormSchema),
  })

  const isPending = form.formState.isSubmitting
  const handleFormError = useHandleFormError(form.setError)

  const handleSubmit = form.handleSubmit(async () => {
    try {
      // The schema accepts the form only with the box checked
      await onSuccess(await createGoogleAccount({ body: { ticket, terms: true } }))
    } catch (error) {
      onError(error)
      handleFormError(error)
    }
  })

  return { form, isPending, handleSubmit }
}
