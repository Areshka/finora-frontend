'use client'

import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import { Circle } from 'lucide-react'
import * as React from 'react'

import { Icon } from '@/shared/components/primitives/icon'
import { cn } from '@/shared/lib/utils'
import { Label, LabelProps } from './label'

type RadioGroupProps = React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
type RadioGroupItemProps = React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>
interface RadioGroupContextType {
  value: string | undefined | null
  onValueChange: ((value: string) => void) | undefined
  disabled?: boolean | undefined
}
interface RadioGroupItemContextType {
  value: string
  disabled?: boolean | undefined
  id: string
}

const RadioGroupContext = React.createContext<RadioGroupContextType | null>(null)
const RadioGroupItemContext = React.createContext<RadioGroupItemContextType | null>(null)

function useRadioGroupContext() {
  const ctx = React.useContext(RadioGroupContext)
  if (!ctx) throw new Error('useRadioGroupContext must be used within <RadioGroup> with children')
  return ctx
}

function useRadioGroupItemContext() {
  const ctx = React.useContext(RadioGroupItemContext)
  if (!ctx)
    throw new Error('useRadioGroupItemContext must be used within <RadioGroupItem> with children')
  return ctx
}

const RadioGroupItemControl = ({
  ref,
  className,
  ...props
}: Omit<RadioGroupItemProps, 'value' | 'disabled' | 'id'> & {
  ref?: React.RefObject<React.ComponentRef<typeof RadioGroupPrimitive.Item>>
}) => {
  const { value, disabled, id } = useRadioGroupItemContext()
  return (
    <RadioGroupPrimitive.Item
      value={value}
      disabled={disabled}
      {...(id ? { id } : {})}
      className={cn(
        'aspect-square h-4 w-4 rounded-full border border-primary text-primary ring-offset-background focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      ref={ref}

      {...props}
    >
      <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
        <Circle className="h-2.5 w-2.5 fill-current text-current" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}
RadioGroupItemControl.displayName = 'RadioGroupItemControl'

/**
 * RadioGroupItem with support for children and context
 */
const RadioGroupItem = ({
  ref,
  className,
  children,
  value,
  disabled,
  id,
  ...props
}: RadioGroupItemProps & {
  children?: React.ReactNode
  id: string
  ref?: React.RefObject<React.ComponentRef<typeof RadioGroupPrimitive.Item>>
}) => {
  const radioId = id

  const radioUI = (
    <RadioGroupPrimitive.Item
      ref={ref}
      value={value}
      disabled={disabled}
      {...(radioId ? { id: radioId } : {})}
      className={cn(
        'aspect-square h-4 w-4 rounded-full border border-primary text-primary ring-offset-background focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}

      {...props}
    >
      <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
        <Icon as={Circle} className="h-2.5 w-2.5 fill-current text-current" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )

  if (!children) {
    return radioUI
  }

  return (
    <RadioGroupItemContext.Provider value={{ value, disabled, id: radioId }}>
      <div className={cn('flex flex-row items-center gap-2', className)}>{children}</div>
    </RadioGroupItemContext.Provider>
  )
}
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName

/**
 * Label for RadioGroupItem, uses both contexts
 */
const RadioGroupItemLabel = ({
  ref,
  children,
  className,
  ...props
}: LabelProps & {
  ref?: React.RefObject<React.ComponentRef<typeof Label>>
}) => {
  const { id, disabled } = useRadioGroupItemContext()
  return (
    <Label
      htmlFor={id}
      disabled={disabled ?? false}
      className={className}

      ref={ref}
      {...props}
    >
      {children}
    </Label>
  )
}
RadioGroupItemLabel.displayName = 'RadioGroupItemLabel'

const RadioGroup = ({
  ref,
  className,
  value,
  onValueChange,
  ...props
}: RadioGroupProps & {
  ref?: React.Ref<React.ComponentRef<typeof RadioGroupPrimitive.Root> | null>
}) => {
  return (
    <RadioGroupContext.Provider
      value={{ value, onValueChange, disabled: props.disabled ?? undefined }}
    >
      <RadioGroupPrimitive.Root
        value={value}
        onValueChange={onValueChange}
        className={cn('grid gap-2', className)}

        {...props}
        ref={ref}
      />
    </RadioGroupContext.Provider>
  )
}
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName

export { RadioGroup, RadioGroupItem, RadioGroupItemControl, RadioGroupItemLabel }
