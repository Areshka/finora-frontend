'use client'

import { Check } from 'lucide-react'
import * as React from 'react'

import { Icon } from '@/shared/components/primitives/icon'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from '@/shared/components/ui/command'
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
  selectVariants,
} from '@/shared/components/ui/select'
import { cn } from '@/shared/lib/utils'
import { VariantProps } from 'class-variance-authority'

interface ComboboxProps {
  options: {
    value: string
    label: string
  }[]
  defaultValue?: string
  value?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  emptyText?: string
  className?: string
  triggerClassName?: string
  icon?: React.ReactNode
  'aria-invalid'?: boolean | 'true' | 'false'
  size?: VariantProps<typeof selectVariants>['size']
}

export const Combobox = ({
  options,
  defaultValue,
  value: externalValue,
  onValueChange,
  placeholder = 'Select option...',
  emptyText = 'No results found.',
  className,
  triggerClassName,
  icon,
  'aria-invalid': ariaInvalid,
  size,
}: ComboboxProps) => {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState(defaultValue ?? '')
  const [searchQuery, setSearchQuery] = React.useState('')

  const isControlled = externalValue !== undefined
  const currentValue = isControlled ? externalValue : value

  const handleValueChange = React.useCallback(
    (newValue: string) => {
      // Ignore spurious "" from Radix Select's hidden input inside <form>
      if (!newValue) return

      if (!isControlled) {
        setValue(newValue)
      }
      onValueChange?.(newValue)
    },
    [isControlled, onValueChange],
  )

  const filteredOptions = React.useMemo(() => {
    if (!searchQuery) return options

    return options.filter(
      (option) =>
        option.label.toLowerCase() === searchQuery.toLowerCase() ||
        option.label.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }, [options, searchQuery])

  const selectedLabel = React.useMemo(() => {
    if (!currentValue) return undefined

    const found = options.find(
      (option) => option.value.toLowerCase() === currentValue.toLowerCase(),
    )
    return found?.label
  }, [options, currentValue])

  return (
    <Select
      open={open}
      onOpenChange={setOpen}
      value={currentValue || undefined}
      onValueChange={handleValueChange}
    >
      <SelectTrigger size={size} aria-invalid={ariaInvalid} className={triggerClassName}>
        <div className="flex items-center gap-1.5">
          {icon}
          <SelectValue placeholder={placeholder}>{selectedLabel}</SelectValue>
        </div>
      </SelectTrigger>
      <SelectContent className={cn('p-0 max-h-[50vh] overflow-y-auto', className)}>
        <Command className="h-full">
          <CommandInput
            placeholder={placeholder}
            onValueChange={setSearchQuery}
            value={searchQuery}
          />
          <CommandEmpty>{emptyText}</CommandEmpty>
          <CommandGroup>
            {filteredOptions.map((option) => (
              <CommandItem
                key={option.value}
                value={option.value}
                onSelect={() => {
                  handleValueChange(option.value)
                  setSearchQuery('')
                  setOpen(false)
                }}
                className={cn({ 'bg-accent': currentValue === option.value })}
              >
                <Icon
                  as={Check}
                  className={cn(
                    'me-2 h-4 w-4',
                    currentValue === option.value ? 'opacity-100' : 'opacity-0',
                  )}
                />
                {option.label}
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </SelectContent>
    </Select>
  )
}
