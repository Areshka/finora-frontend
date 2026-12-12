'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { isValidPhoneNumber } from 'react-phone-number-input'
import { z } from 'zod'

import { type CreateAccountApi, createAccount } from '@/entities/auth'

import { validatePassword } from '@/shared/components/ui/password-input'
import { useHandleFormError } from '@/shared/services/error'

export const SignUpFormSchema = z
  .object({
    email: z.email({
      error: (issue) =>
        issue.input === undefined ? 'Required' : 'Please enter a valid email address',
    }),
    phoneNumber: z
      .string({ error: 'Required' })
      .min(1, 'Required')
      .regex(/^\+[1-9]\d{1,14}$/, {
        error: 'Please enter a valid phone number',
      })
      .refine(isValidPhoneNumber, { error: 'Invalid phone number' }),
    password: z.string().max(50).superRefine(validatePassword),
    confirmPassword: z.string().min(1, 'Required'),
    terms: z
      .boolean()
      .refine((val) => val === true, { error: 'You must accept terms and conditions' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: 'The passwords do not match',
    path: ['confirmPassword'],
  })

export type SignUpFormValues = z.infer<typeof SignUpFormSchema>

const defaultValues: SignUpFormValues = {
  email: '',
  phoneNumber: '',
  password: '',
  confirmPassword: '',
  terms: false,
}

const mapFormValuesToRequestBody = (values: SignUpFormValues): CreateAccountApi['body'] => {
  const { email, password, confirmPassword, phoneNumber } = values

  return {
    email,
    phoneNumber,
    password,
    confirmPassword,
  }
}

export interface SignUpSuccessData {
  accessToken: string
  refreshToken: string
}

export interface UseSignUpFormProps {
  onSuccess: (data: SignUpSuccessData) => Promise<void>
}

export const useSignUpForm = ({ onSuccess }: UseSignUpFormProps) => {
  const form = useForm<SignUpFormValues>({
    defaultValues,
    resolver: zodResolver(SignUpFormSchema),
  })

  const isPending = form.formState.isSubmitting
  const handleFormError = useHandleFormError(form.setError)

  const handleSubmit = form.handleSubmit(async (values: SignUpFormValues) => {
    try {
      const body = mapFormValuesToRequestBody(values)
      const data = await createAccount({
        body,
      })

      await onSuccess({
        accessToken: data.accessToken ?? '',
        refreshToken: data.refreshToken ?? '',
      })
    } catch (error) {
      handleFormError(error)
    }
  })

  return { form, isPending, handleSubmit }
}
