'use client'

import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import { Check } from 'lucide-react'
import * as React from 'react'
import { Label, LabelProps } from './label'

import { Icon } from '@/shared/components/primitives/icon'
import { cn } from '@/shared/lib/utils'

type CheckboxProps = React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
type CheckboxContextType = Pick<
  CheckboxProps,
  'id' | 'checked' | 'defaultChecked' | 'onCheckedChange' | 'disabled'
>

const CheckboxContext = React.createContext<CheckboxContextType | null>(null)

function useCheckboxContext() {
  const ctx = React.useContext(CheckboxContext)
  if (!ctx) throw new Error('useCheckboxContext must be used within <Checkbox> with children')
  return ctx
}

const CheckboxItem = ({
  ref,
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
  className,
  id,
  ...props
}: CheckboxProps & {
  ref?: React.Ref<React.ComponentRef<typeof CheckboxPrimitive.Root> | null>
}) => (
  <CheckboxPrimitive.Root
    ref={ref}
    id={id}
    checked={checked}
    defaultChecked={defaultChecked}
    onCheckedChange={onCheckedChange}
    disabled={disabled}
    className={cn(
      'peer h-4 w-4 shrink-0 rounded-theme-sm border border-primary ring-offset-background focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-80 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground disabled:border-muted-foreground',
      className,
    )}

    {...props}
  >
    <CheckboxPrimitive.Indicator className={cn('flex items-center justify-center text-current')}>
      <Icon as={Check} className="h-4 w-4" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
)
CheckboxItem.displayName = 'CheckboxItem'

/**
 * Control for using inside Checkbox with context
 */
const CheckboxControl = ({
  ref,
  ...props
}: Omit<CheckboxProps, 'checked' | 'onCheckedChange' | 'disabled' | 'id'> & {
  ref?: React.Ref<React.ComponentRef<typeof CheckboxPrimitive.Root> | null>
}) => {
  const { checked, defaultChecked, onCheckedChange, disabled, id } = useCheckboxContext()
  return (
    <CheckboxItem
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      id={id}
      ref={ref}
      {...props}
    />
  )
}
CheckboxControl.displayName = 'CheckboxControl'

/**
 * Checkbox with support for children and context
 */
const Checkbox = ({
  ref,
  className,
  children,
  id,
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
  ...props
}: Omit<CheckboxProps, 'onCheckedChange' | 'defaultChecked' | 'checked'> & {
  ref?: React.Ref<React.ComponentRef<typeof CheckboxPrimitive.Root> | null>
  children?: React.ReactNode
  id?: string
  defaultChecked?: boolean
  checked?: boolean
  onCheckedChange?: (value: boolean) => void
}) => {
  const dynamicId = React.useId()
  const checkboxId = id || dynamicId

  const checkboxUI = (
    <CheckboxItem
      ref={ref}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={(checked) => onCheckedChange?.(checked as boolean)}
      disabled={disabled}
      className={className}
      id={checkboxId}
      {...props}
    />
  )

  if (!children) {
    return checkboxUI
  }

  return (
    <CheckboxContext.Provider
      value={{ id: checkboxId, checked, defaultChecked, onCheckedChange, disabled }}
    >
      <div className={cn('flex flex-row items-center gap-2', className)}>{children}</div>
    </CheckboxContext.Provider>
  )
}
Checkbox.displayName = 'Checkbox'

/**
 * Label for Checkbox, uses context
 */
const CheckboxLabel = ({
  ref,
  children,
  className,
  ...props
}: LabelProps & {
  ref?: React.RefObject<React.ComponentRef<typeof Label>>
}) => {
  const { id, disabled } = useCheckboxContext()
  return (
    <Label htmlFor={id} disabled={disabled} className={className} ref={ref} {...props}>
      {children}
    </Label>
  )
}
CheckboxLabel.displayName = 'CheckboxLabel'

export { Checkbox, CheckboxControl, CheckboxLabel }
