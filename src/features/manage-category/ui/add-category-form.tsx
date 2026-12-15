'use client'

import { useState } from 'react'
import { useIntl } from 'react-intl'

import { FormattedMessage } from '@/shared/components/intl'

import { Button } from '@/shared/components/ui/button'
import {
  Form,
  FormContainer,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmitTrigger,
} from '@/shared/components/ui/form'
import { Input } from '@/shared/components/ui/input'
import { ToggleGroup, ToggleGroupItem } from '@/shared/components/ui/toggle-group'
import { Icon } from '@/shared/components/primitives/icon'

import { CATEGORY_ICON_KEYS, CATEGORY_ICONS } from '@/entities/category'

import { iconLabels } from '../lib/icon-labels'
import { useAddCategory } from '../model/add-category'

/** One row on a computer; the rest is behind "Show more". */
const FIRST_ICONS = 14

export const AddCategoryForm = () => {
  const intl = useIntl()
  const { form, handleSubmit, isPending } = useAddCategory()
  const [isExpanded, setIsExpanded] = useState(false)

  // The chosen icon stays in view even when it is among the hidden ones
  const shown = (chosen: string) => {
    if (isExpanded) return CATEGORY_ICON_KEYS

    const first = CATEGORY_ICON_KEYS.slice(0, FIRST_ICONS)
    const hidden = CATEGORY_ICON_KEYS.find((key) => key === chosen && !first.includes(key))

    return hidden ? [...first, hidden] : first
  }

  return (
    <Form {...form}>
      <FormContainer onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="min-w-0 flex-1">
                <FormLabel>
                  <FormattedMessage id="categories.newName" defaultMessage="New category" />
                </FormLabel>
                <FormControl aria-labelledby={undefined}>
                  <Input
                    {...field}
                    autoComplete="off"
                    placeholder={intl.formatMessage({
                      id: 'categories.namePlaceholder',
                      defaultMessage: 'Name of the category',
                    })}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormSubmitTrigger>
            <Button className="h-12 sm:mt-5.5" loading={isPending} disabled={isPending}>
              <FormattedMessage id="categories.add" defaultMessage="Add" />
            </Button>
          </FormSubmitTrigger>
        </div>

        <FormField
          control={form.control}
          name="icon"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                <FormattedMessage
                  id="categories.icon"
                  defaultMessage="Icon (if not chosen, it follows the name)"
                />
              </FormLabel>
              <ToggleGroup
                type="single"
                variant="outline"
                value={field.value}
                onValueChange={field.onChange}
                className="flex-wrap justify-start"
              >
                {shown(field.value).map((key) => (
                  <ToggleGroupItem
                    key={key}
                    value={key}
                    aria-label={intl.formatMessage(iconLabels[key])}
                    className="h-10 w-10 p-0"
                  >
                    <Icon as={CATEGORY_ICONS[key]} className="h-4 w-4" />
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="self-start"
                aria-expanded={isExpanded}
                onClick={() => setIsExpanded((current) => !current)}
              >
                {isExpanded ? (
                  <FormattedMessage id="categories.iconsLess" defaultMessage="Show less" />
                ) : (
                  <FormattedMessage id="categories.iconsMore" defaultMessage="Show more" />
                )}
              </Button>
            </FormItem>
          )}
        />
      </FormContainer>
    </Form>
  )
}
