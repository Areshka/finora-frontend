'use client'

import { useNumberField } from '@react-aria/numberfield'
import { NumberFieldStateOptions, useNumberFieldState } from '@react-stately/numberfield'
import { Minus, Plus } from 'lucide-react'
import { useCallback, useRef } from 'react'

import { useDebouncedCallback } from '@/shared/hooks/use-debounce-callback'
import { cn } from '@/shared/lib/utils'

import { Icon } from '@/shared/components/primitives/icon'
import { Input, InputProps } from './input'

interface NumberInputProps extends Omit<Partial<NumberFieldStateOptions>, 'value'> {
  className?: string
  onChange?: (value: number | null) => void
  value?: number | null
  testID?: string
}

export const NumberInput = ({
  ref,
  locale = 'en-US',
  size = 'md',
  className,
  onChange,
  startIcon,
  endIcon,
  testID,
  'aria-invalid': ariaInvalid,
  ...props
}: NumberInputProps &
  Omit<InputProps, 'value' | 'onChange'> & {
    ref?: React.Ref<HTMLInputElement>
  }) => {
  const inputRef = useRef(null)

  const state = useNumberFieldState({
    locale,
    ...props,
    value: props.value ?? undefined,
    onChange: (val) => {
      if (onChange === undefined) return
      if (Number.isNaN(val)) return onChange(null)
      onChange(val)
    },
  })
  const { inputProps } = useNumberField(
    { ...props, value: props.value === null ? undefined : props.value },
    state,
    inputRef,
  )

  return (
    <Input
      ref={inputRef}

      {...inputProps}
      testID={testID}
      size={size}
      className={className}
      onChangeEvent={inputProps.onChange}
      onChange={undefined}
      startIcon={startIcon}
      endIcon={endIcon}
      aria-invalid={ariaInvalid}
    />
  )
}

NumberInput.displayName = 'NumberInput'

interface NumberInputCounterProps extends Omit<Partial<NumberFieldStateOptions>, 'value'> {
  className?: string
  isCenter?: boolean
  value?: number | null
  testID?: string
  onChange?: (value: number | null) => void
  onDebouncedChange?: (value: number | null) => void
}

export const NumberInputCounter = ({
  ref,
  locale = 'en-US',
  className,
  isCenter,
  size = 'md',
  onDebouncedChange,
  onChange,
  testID,
  'aria-invalid': ariaInvalid,
  ...props
}: NumberInputCounterProps &
  Omit<InputProps, 'value' | 'onChange'> & {
    ref?: React.Ref<HTMLInputElement>
  }) => {
  const inputRef = useRef(null)
  const debouncedChange = useDebouncedCallback(onDebouncedChange ?? (() => undefined), 500)
  const handleChange = useCallback(
    (value: number) => {
      const change = (value: number | null) => {
        if (onChange) onChange(value)
        if (onDebouncedChange) debouncedChange(value)
      }

      if (Number.isNaN(value)) return change(null)
      change(value)
    },
    [onChange, onDebouncedChange, debouncedChange],
  )

  const state = useNumberFieldState({
    locale,
    ...props,
    value: props.value ?? undefined,
    onChange: handleChange,
  })
  const { inputProps, incrementButtonProps, decrementButtonProps } = useNumberField(
    { ...props, value: props.value === null ? undefined : props.value },
    state,
    inputRef,
  )

  const canIncrement = state.canIncrement
  const canDecrement = state.canDecrement

  return (
    <div className={cn('flex flex-row items-center', className)}>
      <button
        type="button"
        aria-label={incrementButtonProps['aria-label']}
        disabled={!canIncrement}
        onClick={() => state.increment()}
        data-testid={testID ? `${testID}-increment` : undefined}
        className={cn(
          'px-3 py-2 h-12 border border-e-0 rounded-s-theme-md hover:bg-outline-hover active:bg-outline-pressed',
          ariaInvalid && 'border-destructive',
          size === 'sm' && 'h-10',
          !canIncrement && 'opacity-50 pointer-events-none',
        )}
      >
        <Icon as={Plus} className="size-4" aria-hidden="true" />
      </button>
      <Input
        ref={inputRef}

        {...inputProps}
        testID={testID}
        size={size}
        onChangeEvent={inputProps.onChange}
        onChange={undefined}
        className={cn('rounded-none', isCenter && 'text-center')}
        aria-invalid={ariaInvalid}
      />
      <button
        type="button"
        aria-label={decrementButtonProps['aria-label']}
        disabled={!canDecrement}
        onClick={() => state.decrement()}
        data-testid={testID ? `${testID}-decrement` : undefined}
        className={cn(
          'px-3 py-2 h-12 border border-s-0 rounded-e-theme-md hover:bg-outline-hover active:bg-outline-pressed',
          size === 'sm' && 'h-10',
          ariaInvalid && 'border-destructive',
          !canDecrement && 'opacity-50 pointer-events-none',
        )}
      >
        <Icon as={Minus} className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}
NumberInputCounter.displayName = 'NumberInputCounter'
