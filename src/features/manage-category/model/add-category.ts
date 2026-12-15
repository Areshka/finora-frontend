'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { useIntl } from 'react-intl'
import { z } from 'zod'

import { type CategoryIconKey, createCategory } from '@/entities/category'

import { toast } from '@/shared/components/ui/toaster'
import { useHandleFormError } from '@/shared/services/error'

interface AddCategoryValues {
  name: string
  /** Empty: the icon follows the name. */
  icon: string
}

export const useAddCategory = () => {
  const intl = useIntl()
  const router = useRouter()
  const { data: session } = useSession()

  const schema = useMemo(
    () =>
      z.object({
        name: z
          .string()
          .trim()
          .min(
            1,
            intl.formatMessage({
              id: 'categories.nameRequired',
              defaultMessage: 'Enter a name',
            }),
          )
          .max(
            100,
            intl.formatMessage({
              id: 'categories.nameLong',
              defaultMessage: 'Use 100 characters or fewer',
            }),
          ),
        icon: z.string(),
      }),
    [intl],
  )

  const form = useForm<AddCategoryValues>({
    defaultValues: { name: '', icon: '' },
    resolver: zodResolver(schema),
  })
  const handleFormError = useHandleFormError(form.setError)

  const create = useMutation({
    mutationFn: ({ name, icon }: AddCategoryValues) =>
      createCategory(
        session?.accessToken ?? '',
        name,
        (icon || undefined) as CategoryIconKey | undefined,
      ),
  })

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      await create.mutateAsync(values)
      form.reset()
      router.refresh()
      toast({
        variant: 'success',
        description: intl.formatMessage({
          id: 'categories.added',
          defaultMessage: 'The category is added',
        }),
      })
    } catch (error) {
      handleFormError(error)
    }
  })

  return { form, handleSubmit, isPending: create.isPending }
}
