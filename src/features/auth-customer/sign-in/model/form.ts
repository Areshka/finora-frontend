'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { login } from '@/entities/auth'

import { validatePassword } from '@/shared/components/ui/password-input'
import { useHandleFormError } from '@/shared/services/error'

export const SignInFormSchema = z.object({
  email: z.email({
    error: (issue) =>
      issue.input === undefined ? 'Required' : 'Please enter a valid email address',
  }),
  password: z.string().min(1, 'Required').max(50).superRefine(validatePassword),
})

export type SignInFormValues = z.infer<typeof SignInFormSchema>

const defaultValues: SignInFormValues = {
  email: '',
  password: '',
}

export interface SignInSuccessData {
  email: string
  accessToken: string
  refreshToken: string
}

export interface UseSignInFormProps {
  onSuccess: (data: { email: string; accessToken: string; refreshToken: string }) => Promise<void>
}

export const useSignInForm = ({ onSuccess }: UseSignInFormProps) => {
  const form = useForm<SignInFormValues>({
    defaultValues,
    resolver: zodResolver(SignInFormSchema),
  })

  const isPending = form.formState.isSubmitting
  const handleFormError = useHandleFormError(form.setError)

  const handleSubmit = form.handleSubmit(async (values: SignInFormValues) => {
    try {
      const data = await login({
        body: values,
      })

      await onSuccess({
        email: values.email,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
      })
    } catch (error) {
      handleFormError(error)
    }
  })

  return { form, isPending, handleSubmit }
}
