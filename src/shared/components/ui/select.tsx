'use client'

import * as SelectPrimitive from '@radix-ui/react-select'
import { Check, ChevronDown, ChevronUp } from 'lucide-react'
import * as React from 'react'

import { Icon } from '@/shared/components/primitives/icon'
import { cn } from '@/shared/lib/utils'
import { type VariantProps, cva } from 'class-variance-authority'

export const selectVariants = cva(
  'flex w-full items-center justify-between rounded-theme-md border border-input bg-background gap-2 px-3 py-2 text-body5-normal ring-offset-background placeholder:text-muted-foreground data-placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1 aria-invalid:border-destructive aria-invalid:text-destructive aria-invalid:focus-visible:ring-destructive',
  {
    variants: {
      size: {
        md: 'h-12',
        sm: 'h-10',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
)

interface SelectContextValue {
  ariaInvalid?: boolean
}

const SelectContext = React.createContext<SelectContextValue>({})

interface SelectProps<T> extends Omit<SelectPrimitive.SelectProps, 'value' | 'onValueChange'> {
  value?: T | null
  onValueChange?: (value: T) => void
  'aria-invalid'?: boolean | 'true' | 'false'
}

const Select = <T,>({ children, value, 'aria-invalid': ariaInvalid, ...props }: SelectProps<T>) => {
  const contextValue = React.useMemo(
    () => ({
      ariaInvalid: ariaInvalid === true || ariaInvalid === 'true',
    }),
    [ariaInvalid],
  )

  return (
    <SelectContext.Provider value={contextValue}>
      <SelectPrimitive.Root
        value={(value ?? undefined) as any}
        {...(props as SelectPrimitive.SelectProps)}
      >
        {children}
      </SelectPrimitive.Root>
    </SelectContext.Provider>
  )
}

const SelectGroup = ({
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof SelectPrimitive.Group> & {}) => (
  <SelectPrimitive.Group {...props}>{children}</SelectPrimitive.Group>
)

interface SelectValueProps<T> extends Omit<
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Value>,
  'value'
> {
  value?: T
}

const SelectValue = <T,>({ children, ...props }: SelectValueProps<T> & {}) => (
  <SelectPrimitive.Value
    {...(props as React.ComponentPropsWithoutRef<typeof SelectPrimitive.Value>)}
  >
    {children}
  </SelectPrimitive.Value>
)

const SelectTrigger = ({
  ref,
  size,
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> &
  VariantProps<typeof selectVariants> & {
    ref?: React.Ref<React.ComponentRef<typeof SelectPrimitive.Trigger>>
  }) => {
  const { ariaInvalid } = React.useContext(SelectContext)
  const isInvalid =
    ariaInvalid || props['aria-invalid'] === true || props['aria-invalid'] === 'true'

  return (
    <SelectPrimitive.Trigger
      className={cn(selectVariants({ size }), className)}
      aria-invalid={isInvalid}

      {...props}
      ref={ref}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <Icon as={ChevronDown} className="h-4 w-4 text-muted-foreground" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName

const SelectScrollUpButton = ({
  ref,
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton> & {
  ref?: React.RefObject<React.ComponentRef<typeof SelectPrimitive.ScrollUpButton>>
}) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn('flex cursor-default items-center justify-center py-1', className)}

    {...props}
  >
    <Icon as={ChevronUp} className="h-4 w-4" />
  </SelectPrimitive.ScrollUpButton>
)
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName

const SelectScrollDownButton = ({
  ref,
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton> & {
  ref?: React.RefObject<React.ComponentRef<typeof SelectPrimitive.ScrollDownButton>>
}) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn('flex cursor-default items-center justify-center py-1', className)}

    {...props}
  >
    <Icon as={ChevronDown} className="h-4 w-4" />
  </SelectPrimitive.ScrollDownButton>
)
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName

const SelectContent = ({
  ref,
  className,
  children,
  position = 'popper',
  ...props
}: React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content> & {
  ref?: React.RefObject<React.ComponentRef<typeof SelectPrimitive.Content>>
}) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        'relative z-50 max-h-96 min-w-32 overflow-hidden rounded-theme-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=start]:slide-in-from-end-2 data-[side=end]:slide-in-from-start-2 data-[side=top]:slide-in-from-bottom-2',
        position === 'popper' &&
          'data-[side=bottom]:translate-y-2 data-[side=start]:-translate-x-1 data-[side=end]:translate-x-1 data-[side=top]:-translate-y-1',
        className,
      )}
      position={position}

      {...props}
    >
      {/* <SelectScrollUpButton /> */}
      <SelectPrimitive.Viewport
        className={cn(
          'p-1',
          position === 'popper' &&
            'h-(--radix-select-trigger-height) w-full min-w-(--radix-select-trigger-width)',
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      {/* <SelectScrollDownButton /> */}
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
)
SelectContent.displayName = SelectPrimitive.Content.displayName

const SelectLabel = ({
  ref,
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label> & {
  ref?: React.RefObject<React.ComponentRef<typeof SelectPrimitive.Label>>
}) => (
  <SelectPrimitive.Label
    ref={ref}
    className={cn('py-1.5 ps-8 pe-2 text-body5-semibold', className)}

    {...props}
  />
)
SelectLabel.displayName = SelectPrimitive.Label.displayName

interface SelectItemProps<T> extends Omit<
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>,
  'value'
> {
  value?: T
  icon?: React.ReactNode
}

const SelectItem = ({
  ref,
  className,
  children,
  icon,
  ...props
}: SelectItemProps<unknown> & {
  ref?: React.RefObject<React.ComponentRef<typeof SelectPrimitive.Item>>
}) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      'relative flex w-full cursor-pointer select-none items-center rounded-theme-sm py-1.5 ps-8 pe-2 text-body5-normal outline-hidden focus:text-primary data-disabled:pointer-events-none data-disabled:opacity-50 data-[state=checked]:bg-accent data-[state=checked]:text-accent-foreground',
      { 'ps-2': !!icon },
      className,
    )}

    {...(props as React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>)}
  >
    {!icon && (
      <span className="absolute inset-s-2 flex h-3.5 w-3.5 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <Icon as={Check} className="h-4 w-4" />
        </SelectPrimitive.ItemIndicator>
      </span>
    )}
    {icon ? <span className="flex h-4 w-4 me-1.5 items-center justify-center">{icon}</span> : null}
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
)
SelectItem.displayName = SelectPrimitive.Item.displayName

const SelectSeparator = ({
  ref,
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator> & {
  ref?: React.RefObject<React.ComponentRef<typeof SelectPrimitive.Separator>>
}) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={cn('-mx-1 my-1 h-px bg-muted', className)}

    {...props}
  />
)
SelectSeparator.displayName = SelectPrimitive.Separator.displayName

// Re-export with proper types
export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  type SelectProps,
}
