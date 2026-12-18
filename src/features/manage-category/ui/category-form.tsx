'use client'

import { useState } from 'react'
import { useWatch } from 'react-hook-form'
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
import { cn } from '@/shared/lib/utils'

import {
  type Category,
  CATEGORY_COLOR_NUMBERS,
  CATEGORY_ICON_KEYS,
  CATEGORY_ICONS,
  getCategoryColor,
  getCategoryIcon,
} from '@/entities/category'

import { iconLabels } from '../lib/icon-labels'
import { useSaveCategory } from '../model/save-category'

/** One row on a computer; the rest is behind "Show more". */
const FIRST_ICONS = 14

interface CategoryFormProps {
  /** The category being changed; without it a new one is added. */
  category?: Category
}

export const CategoryForm = ({ category }: CategoryFormProps) => {
  const intl = useIntl()
  const { form, handleSubmit, isPending } = useSaveCategory(category)
  const [isExpanded, setIsExpanded] = useState(false)
  const [name, icon, color] = useWatch({ control: form.control, name: ['name', 'icon', 'color'] })
  const preview = getCategoryColor(color ? { color: Number(color) } : undefined)

  // The chosen icon stays in view even when it is among the hidden ones
  const shown = (chosen: string) => {
    if (isExpanded) return CATEGORY_ICON_KEYS

    const first = CATEGORY_ICON_KEYS.slice(0, FIRST_ICONS)
    const hidden = CATEGORY_ICON_KEYS.find((key) => key === chosen && !first.includes(key))

    return hidden ? [...first, hidden] : first
  }

  return (
    <Form {...form}>
      <FormContainer onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="flex flex-row items-start gap-3">
          <span
            aria-hidden
            className={cn(
              'mt-5.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full',
              preview.soft,
              preview.text,
            )}
          >
            <Icon
              as={getCategoryIcon({ name, icon: (icon || null) as Category['icon'] })}
              className="h-5 w-5"
            />
          </span>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="min-w-0 flex-1">
                <FormLabel>
                  <FormattedMessage id="categories.name" defaultMessage="Name" />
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

        <FormField
          control={form.control}
          name="color"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                {category ? (
                  <FormattedMessage id="categories.colorSaved" defaultMessage="Colour" />
                ) : (
                  <FormattedMessage
                    id="categories.color"
                    defaultMessage="Colour (if not chosen, it is given for you)"
                  />
                )}
              </FormLabel>
              <ToggleGroup
                type="single"
                variant="outline"
                value={field.value}
                onValueChange={field.onChange}
                className="flex-wrap justify-start"
              >
                {CATEGORY_COLOR_NUMBERS.map((color) => (
                  <ToggleGroupItem
                    key={color}
                    value={String(color)}
                    aria-label={intl.formatMessage(
                      { id: 'categories.colorOption', defaultMessage: 'Colour {number}' },
                      { number: color },
                    )}
                    className="h-10 w-10 p-0 data-[state=on]:border-2 data-[state=on]:border-foreground"
                  >
                    <span
                      className={cn('h-5 w-5 rounded-full', getCategoryColor({ color }).solid)}
                    />
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </FormItem>
          )}
        />

        <FormSubmitTrigger>
          <Button className="h-12" loading={isPending} disabled={isPending}>
            {category ? (
              <FormattedMessage id="common.save" defaultMessage="Save" />
            ) : (
              <FormattedMessage id="categories.add" defaultMessage="Add" />
            )}
          </Button>
        </FormSubmitTrigger>
      </FormContainer>
    </Form>
  )
}
