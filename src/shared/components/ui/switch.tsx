'use client'

import * as SwitchPrimitives from '@radix-ui/react-switch'
import * as React from 'react'

import { cn } from '@/shared/lib/utils'
import { Label, LabelProps } from './label'

type SwitchProps = React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
type SwitchContextType = Pick<SwitchProps, 'id' | 'checked' | 'onCheckedChange' | 'disabled'>

const SwitchContext = React.createContext<SwitchContextType | null>(null)

function useSwitchContext() {
  const ctx = React.useContext(SwitchContext)
  if (!ctx) throw new Error('useSwitchContext must be used within <Switch> with children')
  return ctx
}

const SwitchItem = ({
  ref,
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root> & {
  ref?: React.Ref<React.ComponentRef<typeof SwitchPrimitives.Root> | null>
}) => (
  <SwitchPrimitives.Root
    className={cn(
      'peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-muted',
      className,
    )}

    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        'pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:ltr:translate-x-5 data-[state=checked]:rtl:-translate-x-5 data-[state=unchecked]:translate-x-0',
      )}
    />
  </SwitchPrimitives.Root>
)
SwitchItem.displayName = SwitchPrimitives.Root.displayName

/**
 * Control for using inside Switch with context
 */
const SwitchControl = ({
  ref,
  ...props
}: Omit<SwitchProps, 'checked' | 'onCheckedChange' | 'disabled' | 'id'> & {
  ref?: React.Ref<React.ComponentRef<typeof SwitchPrimitives.Root> | null>
}) => {
  const { checked, onCheckedChange, disabled, id } = useSwitchContext()
  return (
    <SwitchItem
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      id={id}
      ref={ref}
      {...props}
    />
  )
}
SwitchControl.displayName = 'SwitchControl'

/**
 * Switch with support for children and context
 */
const Switch = ({
  ref,
  className,
  children,
  checked,
  onCheckedChange,
  disabled,
  id,
  ...props
}: React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root> & {
  children?: React.ReactNode
  id?: string
  ref?: React.Ref<React.ComponentRef<typeof SwitchPrimitives.Root> | null>
}) => {
  const switchId = id

  const switchUI = (
    <SwitchItem
      ref={ref}
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      className={className}
      {...(switchId ? { nativeID: switchId, id: switchId } : {})}
      {...props}
    />
  )

  if (!children) {
    return switchUI
  }

  return (
    <SwitchContext.Provider value={{ checked, onCheckedChange, disabled, id: switchId }}>
      <div className={cn('flex flex-row items-center gap-2', className)}>{children}</div>
    </SwitchContext.Provider>
  )
}
Switch.displayName = 'Switch'

/**
 * Label for Switch, uses context
 */
const SwitchLabel = ({
  ref,
  children,
  className,
  ...props
}: LabelProps & {
  ref?: React.RefObject<React.ComponentRef<typeof Label>>
}) => {
  const { id, disabled } = useSwitchContext()
  return (
    <Label htmlFor={id} disabled={disabled} className={className} ref={ref} {...props}>
      {children}
    </Label>
  )
}
SwitchLabel.displayName = 'SwitchLabel'

export { Switch, SwitchControl, SwitchLabel }
