'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { useIntl } from 'react-intl'
import { z } from 'zod'

import {
  type Category,
  type CategoryIconKey,
  createCategory,
  updateCategory,
} from '@/entities/category'

import { toast } from '@/shared/components/ui/toaster'
import { useHandleFormError } from '@/shared/services/error'
import { localizePath } from '@/shared/services/intl/localize-path'
import { usePageLocale } from '@/shared/services/intl/use-page-locale'

interface CategoryValues {
  name: string
  /** Empty: the icon follows the name. */
  icon: string
  /** Empty: a new category gets the least used colour, a saved one keeps its own. */
  color: string
}

/** Saving the form: a new category, or the changes of the given one. */
export const useSaveCategory = (category?: Category) => {
  const intl = useIntl()
  const router = useRouter()
  const locale = usePageLocale()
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
        color: z.string(),
      }),
    [intl],
  )

  const form = useForm<CategoryValues>({
    defaultValues: {
      name: category?.name ?? '',
      icon: category?.icon ?? '',
      color: category ? String(category.color) : '',
    },
    resolver: zodResolver(schema),
  })
  const handleFormError = useHandleFormError(form.setError)

  const save = useMutation({
    mutationFn: async ({ name, icon, color }: CategoryValues) => {
      const token = session?.accessToken ?? ''
      const chosenIcon = (icon || null) as CategoryIconKey | null

      if (category) {
        await updateCategory(token, category.id, {
          name,
          icon: chosenIcon,
          color: color ? Number(color) : category.color,
        })
        return
      }

      await createCategory(token, name, chosenIcon ?? undefined, color ? Number(color) : undefined)
    },
  })

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      await save.mutateAsync(values)
      toast({
        variant: 'success',
        description: category
          ? intl.formatMessage({ id: 'categories.saved', defaultMessage: 'The category is saved' })
          : intl.formatMessage({ id: 'categories.added', defaultMessage: 'The category is added' }),
      })
      router.replace(localizePath('/categories', locale))
      router.refresh()
    } catch (error) {
      handleFormError(error)
    }
  })

  return { form, handleSubmit, isPending: save.isPending || save.isSuccess }
}
