'use client'

import { SearchIcon, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Icon } from '@/shared/components/primitives/icon'
import { Button } from '@/shared/components/ui/button'
import { Input, type InputProps } from '@/shared/components/ui/input'

export interface SearchInputProps extends Omit<InputProps, 'onChange' | 'defaultValue'> {
  defaultValue?: string
  debounceLength?: number
  onChange: (value: string) => void
}

export const SearchInput = ({
  ref,
  onChange,
  defaultValue = '',
  ...inputProps
}: SearchInputProps & {
  ref?: React.RefObject<unknown>
}) => {
  const [inputValue, setInputValue] = useState(defaultValue)

  useEffect(() => {
    onChange(inputValue)
  }, [inputValue])

  const handleClear = () => {
    setInputValue('')
  }

  return (
    <div className="relative">
      <Input
        ref={ref}
        onChange={(value) => setInputValue(value)}
        value={inputValue}
        startIcon={<Icon as={SearchIcon} className="w-4 h-4 text-muted-foreground" />}
        {...inputProps}
      />
      {inputValue ? (
        <Button
          variant="ghost"
          size="icon"
          className="absolute inset-e-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0"
          onClick={handleClear}
        >
          <X className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors" />
        </Button>
      ) : null}
    </div>
  )
}

SearchInput.displayName = 'SearchInput'
